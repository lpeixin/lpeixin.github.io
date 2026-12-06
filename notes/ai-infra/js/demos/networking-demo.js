(() => {
  const { t } = window.AIInfra;
  const diagram = document.querySelector('#network-diagram');
  const values = document.querySelector('#collective-values');
  const status = document.querySelector('#network-status');
  const note = document.querySelector('#network-note');
  const play = document.querySelector('#network-play');
  const modes = [...document.querySelectorAll('#collective button')];
  const ranks = [0, 1, 2, 3];
  const origins = [[115, 57], [485, 57], [485, 167], [115, 167]];
  const colors = ['accent', 'blue', 'violet', 'amber'];
  const mod = value => (value + ranks.length) % ranks.length;
  let mode = 'All-Reduce';
  let phase = 0;
  let inFlight = false;
  let timer;
  let frames;

  function makeFrames() {
    const buffers = ranks.map(rank => ranks.map(shard => {
      if (mode === 'All-Reduce') return rank + shard + 1;
      if (rank !== shard) return null;
      return mode === 'All-Gather' ? String.fromCharCode(65 + rank) : String.fromCharCode(65 + rank) + rank;
    }));
    const result = [];
    const snapshot = transfers => result.push({ transfers, buffers: buffers.map(row => [...row]) });
    snapshot([]);

    const count = ranks.length - 1;
    if (mode === 'All-Reduce') {
      for (let round = 0; round < count; round++) {
        const transfers = ranks.map(from => {
          const shard = mod(from - round);
          return { from, to: mod(from + 1), shard, value: buffers[from][shard] };
        });
        for (const { to, shard, value } of transfers) buffers[to][shard] += value;
        snapshot(transfers);
      }
      for (const rank of ranks) {
        for (const shard of ranks) {
          if (shard !== mod(rank + 1)) buffers[rank][shard] = null;
        }
      }
    }

    for (let round = 0; round < count; round++) {
      const transfers = ranks.map(from => {
        if (mode === 'All-to-All') {
          const to = mod(from + round + 1);
          return { from, to, shard: from, value: String.fromCharCode(65 + from) + to };
        }
        const shard = mod(from + (mode === 'All-Reduce' ? 1 : 0) - round);
        return { from, to: mod(from + 1), shard, value: buffers[from][shard] };
      });
      for (const { to, shard, value } of transfers) buffers[to][shard] = value;
      snapshot(transfers);
    }
    return result;
  }

  function render() {
    const transfers = inFlight ? frames[phase].transfers : [];
    const { buffers } = frames[inFlight ? phase - 1 : phase];
    const ring = origins.concat([origins[0]]).map(pair => pair.join(',')).join(' ');
    const lines = transfers.map(({ from, to, shard }) => {
      const [x1, y1] = origins[from];
      const [x2, y2] = origins[to];
      const length = Math.hypot(x2 - x1, y2 - y1);
      const dx = (x2 - x1) / length;
      const dy = (y2 - y1) / length;
      const path = 'M' + (x1 + dx * 39 - dy * 6) + ' ' + (y1 + dy * 29 + dx * 6)
        + 'L' + (x2 - dx * 39 - dy * 6) + ' ' + (y2 - dy * 29 + dx * 6);
      return `<path d="${path}" stroke="var(--${colors[shard]})" fill="none" stroke-width="2" opacity=".6"/>
        <circle class="particle motion-particles" r="6" fill="var(--${colors[shard]})">
          <animateMotion begin="indefinite" dur=".76s" path="${path}" repeatCount="1" fill="freeze"/>
        </circle>`;
    }).join('');
    const nodes = origins.map(([x, y], rank) => `
      <rect class="diagram-node ${transfers.length ? 'diagram-active' : ''}" x="${x - 37}" y="${y - 22}" width="74" height="44" rx="9"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle">GPU ${rank}</text>`).join('');
    diagram.innerHTML = `<polyline class="wire" points="${ring}"/>${lines}${nodes}
      <text x="300" y="117" text-anchor="middle">${mode}</text>`;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const animation of diagram.querySelectorAll('animateMotion')) animation.beginElement();
    }
    values.innerHTML = buffers.map((row, rank) => {
      const visible = mode === 'All-to-All' && (phase === 0 || (phase === 1 && inFlight))
        ? ranks.map(to => String.fromCharCode(65 + rank) + to)
        : row.map(value => value ?? '·');
      return `<div class="metric"><span>GPU ${rank}</span><strong>[${visible.join(' ')}]</strong></div>`;
    }).join('');
    const finished = phase === frames.length - 1 && !inFlight;
    const reducing = mode === 'All-Reduce' && phase <= 3;
    const stage = reducing ? t('networking.reduceScatter') : mode === 'All-to-All'
      ? t('networking.exchange') : t('networking.gather');
    status.textContent = phase === 0 ? t('networking.initial') : finished
      ? t('networking.finished.' + mode)
      : t('networking.round', { step: phase, total: frames.length - 1, stage });
    note.textContent = t('networking.notes.' + mode);
    play.textContent = t(phase ? 'common.replay' : 'common.run');
    for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }

  function reset() {
    clearTimeout(timer);
    phase = 0;
    inFlight = false;
    frames = makeFrames();
    render();
  }

  function advance() {
    phase++;
    inFlight = true;
    render();
    timer = setTimeout(() => {
      inFlight = false;
      render();
      if (phase < frames.length - 1) timer = setTimeout(advance, 230);
    }, 780);
  }

  play.addEventListener('click', () => {
    reset();
    advance();
  });
  for (const button of modes) {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      reset();
    });
  }
  document.addEventListener('languagechange', render);
  reset();
})();
