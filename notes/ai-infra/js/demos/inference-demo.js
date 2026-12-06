(() => {
  const { t, number } = window.AIInfra;
  const diagram = document.querySelector('#serving-diagram');
  const promptLength = document.querySelector('#prompt-length');
  const send = document.querySelector('#send-prompt');
  const grow = document.querySelector('#grow-cache');
  const status = document.querySelector('#serving-status');
  const stream = document.querySelector('#stream');
  const modeButtons = [...document.querySelectorAll('#serving-mode button')];
  const slowMotion = 6;
  const tokenCount = 6;
  const contiguous = ['C', 'C', 'reserve', 'A', 'A', 'A', 'reserve', '', '', 'B', 'B', 'B', 'reserve', '', '', '', '', ''];
  const pages = ['A', 'B', 'C', 'A', '', 'B', 'A', '', 'B', 'C', '', '', '', '', '', '', '', ''];
  let mode = 'split';
  let phase = 'idle';
  let emitted = 0;
  let largerCache = false;
  let timer;

  function costs() {
    const prompt = Number(promptLength.value);
    const split = mode === 'split';
    return {
      prefill: Math.round(35 + prompt / (split ? 8 : 6)),
      transfer: split ? Math.round(12 + prompt / 32) : 0,
      decode: split ? 26 : 42,
    };
  }

  function renderMemory() {
    const wanted = largerCache ? 7 : 2;
    let remaining = wanted - 2;
    const paged = pages.map(owner => {
      if (owner || remaining <= 0) return owner;
      remaining--;
      return 'C';
    });
    for (const [id, cells] of [['contiguous-grid', contiguous], ['paged-grid', paged]]) {
      document.querySelector('#' + id).innerHTML = cells.map(owner => {
        const label = owner === 'reserve' ? '·' : owner;
        return '<span class="memory-cell" data-owner="' + owner + '">' + label + '</span>';
      }).join('');
    }
    const free = contiguous.filter(owner => !owner).length;
    let longest = 0;
    let consecutive = 0;
    for (const owner of contiguous) {
      consecutive = owner ? 0 : consecutive + 1;
      longest = Math.max(longest, consecutive);
    }
    document.querySelector('#contiguous-summary').textContent = t(
      largerCache ? 'inference.contiguousBlocked' : 'inference.contiguousOpen',
      { free, longest, wanted },
    );
    document.querySelector('#paged-summary').textContent = t('inference.pagedFit', {
      wanted,
      free: paged.filter(owner => !owner).length,
    });
    grow.textContent = t(largerCache ? 'inference.shrink' : 'inference.grow');
    grow.setAttribute('aria-pressed', String(largerCache));
  }

  function drawPipeline() {
    const split = mode === 'split';
    const active = key => phase === key ? 'diagram-active' : '';
    const wire = (d, on) => `<path class="wire" d="${d}"/>${on ? `<path class="pulse-wire" d="${d}"/>` : ''}`;
    diagram.innerHTML = `
      ${wire('M122 67H174', phase === 'prefill')}
      ${wire('M308 67H367', phase === 'transfer')}
      ${wire('M500 67H556', phase === 'decode')}
      ${split ? '' : '<rect class="wire" x="161" y="23" width="350" height="88" rx="13"/>'}
      <rect class="diagram-node" x="25" y="44" width="97" height="46" rx="8"/>
      <rect class="diagram-node ${active('prefill')}" x="175" y="44" width="133" height="46" rx="8"/>
      <rect class="diagram-node ${active('decode')}" x="367" y="44" width="133" height="46" rx="8"/>
      <circle cx="565" cy="67" r="6" fill="var(--accent)"/>
      <text x="73" y="73" text-anchor="middle">${t('inference.promptNode')}</text>
      <text x="242" y="73" text-anchor="middle">${t('inference.prefillNode')}</text>
      <text x="434" y="73" text-anchor="middle">${t('inference.decodeNode')}</text>
      <text class="small" x="338" y="${split ? 115 : 130}" text-anchor="middle">${t(split ? 'inference.transferNode' : 'inference.sharedNode')}</text>`;
  }

  function render() {
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    document.querySelector('#prompt-length-value').textContent = t('inference.tokenCount', { count: number(Number(promptLength.value), 0) });
    const { prefill, transfer, decode } = costs();
    document.querySelector('#ttft').textContent = emitted > 0 ? number(prefill, 0) + ' ms' : '—';
    document.querySelector('#tpot').textContent = phase === 'done' ? number(decode + transfer / (tokenCount - 1), 1) + ' ms' : '—';
    document.querySelector('#kv-transfer').textContent = ['transfer', 'decode', 'done'].includes(phase) ? number(transfer, 0) + ' ms' : '—';
    status.textContent = t('inference.phases.' + phase, { emitted, total: tokenCount });
    const tokens = t('inference.exampleTokens');
    if (!emitted) {
      stream.replaceChildren();
    } else {
      // Keep existing tokens mounted as each new token arrives.
      while (stream.childElementCount < emitted) {
        const item = document.createElement('span');
        item.className = 'token';
        item.setAttribute('role', 'listitem');
        stream.append(item);
      }
      for (const [index, item] of [...stream.children].entries()) item.textContent = tokens[index];
    }
    send.textContent = t(phase === 'idle' ? 'inference.send' : 'common.replay');
    drawPipeline();
    renderMemory();
  }

  function decodeNext() {
    phase = 'decode';
    const { decode } = costs();
    render();
    timer = setTimeout(() => {
      emitted++;
      if (emitted < tokenCount) decodeNext();
      else {
        phase = 'done';
        render();
      }
    }, decode * slowMotion);
  }

  function resetPrompt() {
    clearTimeout(timer);
    phase = 'idle';
    emitted = 0;
    render();
  }

  function run() {
    resetPrompt();
    const { prefill, transfer } = costs();
    phase = 'prefill';
    render();
    timer = setTimeout(() => {
      emitted = 1;
      if (transfer) {
        phase = 'transfer';
        render();
        timer = setTimeout(decodeNext, transfer * slowMotion);
      } else {
        decodeNext();
      }
    }, prefill * slowMotion);
  }

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      resetPrompt();
    });
  }
  promptLength.addEventListener('input', resetPrompt);
  send.addEventListener('click', run);
  grow.addEventListener('click', () => {
    largerCache = !largerCache;
    renderMemory();
  });
  document.querySelector('#reset-inference').addEventListener('click', () => {
    largerCache = false;
    promptLength.value = 512;
    mode = 'split';
    resetPrompt();
  });
  document.addEventListener('languagechange', render);
  render();
})();
