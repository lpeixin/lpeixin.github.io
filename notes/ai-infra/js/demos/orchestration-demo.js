(() => {
  const { t, number } = window.AIInfra;
  const nodes = document.querySelector('#nodes');
  const steps = [...document.querySelectorAll('#recovery-steps li')];
  const interval = document.querySelector('#checkpoint-interval');
  const status = document.querySelector('#recovery-status');
  const buttons = Array.from({ length: 8 }, (_, index) => {
    const button = document.createElement('button');
    button.className = 'node';
    button.type = 'button';
    button.innerHTML = '<strong>GPU ' + (index + 1) + '</strong><span></span>';
    button.addEventListener('click', () => fail(index));
    nodes.append(button);
    return button;
  });
  let active;
  let spare;
  let failed;
  let phase;
  let timer;
  let checkpoint;
  let step;
  let lost;

  function render() {
    interval.disabled = phase !== -1;
    const recovering = phase >= 0 && phase < 3;
    const recoveringWithoutSpare = phase === 4;
    for (const [index, button] of buttons.entries()) {
      let state = active.includes(index) ? 'run' : 'spare';
      if (state === 'run' && (recovering || recoveringWithoutSpare)) state = 'paused';
      if (recovering && phase >= 1 && index === spare) state = 'restore';
      if (failed.has(index)) state = 'failed';
      button.dataset.state = state;
      button.setAttribute('aria-disabled', String(state !== 'run'));
      button.querySelector('span').textContent = t('orchestration.states.' + state);
      button.setAttribute('aria-label', t('orchestration.nodeLabel', {
        node: index + 1,
        state: t('orchestration.states.' + state),
      }));
    }
    for (const [index, item] of steps.entries()) {
      item.toggleAttribute('data-done', index < phase);
      if (index === phase) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    }

    const count = recovering || recoveringWithoutSpare ? 0 : active.length;
    document.querySelector('#training-step').textContent = number(step, 0);
    document.querySelector('#lost-steps').textContent = number(lost, 0);
    document.querySelector('#active-workers').textContent = count + ' / 7';
    document.querySelector('#checkpoint-interval-value').textContent = t('orchestration.stepCount', { count: interval.value });
    status.dataset.tone = recovering || recoveringWithoutSpare ? 'warn' : 'good';
    status.textContent = t('orchestration.messages.' + (phase + 1), {
      node: [...failed].at(-1) + 1,
      spare: spare + 1,
      checkpoint: number(checkpoint, 0),
      lost: number(lost, 0),
    });
  }

  function reset() {
    clearTimeout(timer);
    active = [0, 1, 2, 3, 4, 5, 6];
    spare = 7;
    failed = new Set();
    phase = -1;
    step = 137;
    checkpoint = Math.floor(step / Number(interval.value)) * Number(interval.value);
    lost = 0;
    render();
  }

  function advance() {
    phase++;
    if (phase === 2) {
      lost = step - checkpoint;
      step = checkpoint;
    }
    if (phase === 3) {
      active.push(spare);
      step += lost;
      spare = null;
    }
    render();
    if (phase < 3) timer = setTimeout(advance, phase === 2 ? 1300 : 850);
  }

  function fail(index) {
    if (!active.includes(index) || (phase >= 0 && phase < 3) || phase === 4) return;
    failed.add(index);
    active = active.filter(node => node !== index);
    phase = spare === null ? 4 : 0;
    render();
    if (phase === 0) timer = setTimeout(advance, 850);
  }

  interval.addEventListener('input', () => {
    if (phase === -1) checkpoint = Math.floor(step / Number(interval.value)) * Number(interval.value);
    render();
  });
  document.querySelector('#reset-cluster').addEventListener('click', reset);
  document.addEventListener('languagechange', render);
  reset();
})();
