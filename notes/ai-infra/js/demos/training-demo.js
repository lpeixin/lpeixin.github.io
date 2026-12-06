(() => {
  const { t, number } = window.AIInfra;
  const gpus = document.querySelector('#training-gpus');
  const visual = document.querySelector('#training-visual');
  const countControl = document.querySelector('#microbatches');
  const play = document.querySelector('#training-play');
  const modes = [...document.querySelectorAll('#parallelism button')];
  const ranks = [0, 1, 2, 3];
  const routing = [0, 1, 0, 3, 1, 2, 0, 0];
  let mode = 'DP';
  let step = 0;
  let timer;

  function drawPipeline(microbatches) {
    const slots = microbatches + ranks.length - 1;
    const columns = Array.from({ length: slots }, (_, tick) =>
      '<th scope="col" ' + (tick === step - 1 ? 'aria-current="step"' : '') + '>' + (tick + 1) + '</th>',
    ).join('');
    const rows = ranks.map(rank => {
      const cells = Array.from({ length: slots }, (_, tick) => {
        const batch = tick - rank + 1;
        const working = batch > 0 && batch <= microbatches;
        const accessible = working ? t('training.batch', { batch }) : t('training.bubble');
        return '<td ' + (working ? 'data-work ' : '') + (tick === step - 1 ? 'data-current ' : '')
          + 'aria-label="' + accessible + '">' + (working ? 'µ' + batch : '·') + '</td>';
      }).join('');
      return '<tr><th scope="row">GPU ' + (rank + 1) + '</th>' + cells + '</tr>';
    }).join('');
    visual.innerHTML = '<table class="timeline"><caption class="visually-hidden">' + t('training.timeline')
      + '</caption><thead><tr><th scope="col">' + t('training.tick') + '</th>' + columns
      + '</tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function drawFlow() {
    const x = rank => 90 + rank * 140;
    const tiles = ranks.map(rank => `
      <rect x="${x(rank) - 49}" y="19" width="98" height="39" rx="8" class="diagram-node"/>
      <text class="small" x="${x(rank)}" y="43" text-anchor="middle">${t('training.inputs.' + mode, { rank: rank + 1 })}</text>
      <rect x="${x(rank) - 49}" y="130" width="98" height="39" rx="8" class="diagram-node ${step === 2 ? 'diagram-active' : ''}"/>
      <text class="small" x="${x(rank)}" y="155" text-anchor="middle">GPU ${rank + 1}</text>`,
    ).join('');
    const transfers = mode === 'MoE-EP'
      ? routing.map((to, token) => ({ from: Math.floor(token / 2), to, offset: token % 2 ? -11 : 11 }))
      : ranks.map(rank => ({ from: rank, to: rank, offset: 0 }));
    const wires = transfers.map(({ from, to, offset }) => {
      const path = step === 3 && mode === 'MoE-EP'
        ? `M${x(to) + offset} 128L${x(from) + offset} 61`
        : `M${x(from) + offset} 61L${x(to) + offset} 128`;
      const moving = step === 1 || (step === 3 && mode === 'MoE-EP');
      return `<path class="${moving ? 'pulse-wire' : 'wire'}" d="${path}"/>`;
    }).join('');
    const synchronization = step === 3 && mode !== 'MoE-EP';
    const collective = synchronization ? '<path class="pulse-wire" d="M90 173v13h420v-13"/>' : '';
    visual.innerHTML = `<svg class="diagram" viewBox="0 0 600 205" role="img" aria-label="${t('training.chartLabel')}">${wires}${tiles}${collective}</svg>`;
  }

  function render() {
    const microbatches = Number(countControl.value);
    const pipeline = mode === 'PP';
    document.querySelector('#microbatch-control').hidden = !pipeline;
    document.querySelector('#microbatches-value').textContent = number(microbatches, 0);
    for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    const loads = ranks.map(rank => routing.filter(expert => expert === rank).length);
    gpus.innerHTML = ranks.map(rank => `
      <div class="training-gpu">
        <strong>GPU ${rank + 1}</strong>
        <span>${t('training.weights.' + mode, { rank: rank + 1 })}</span>
        <span>${t('training.data.' + mode, { rank: rank + 1, count: loads[rank] })}</span>
      </div>`).join('');
    if (pipeline) drawPipeline(microbatches);
    else drawFlow();
    document.querySelector('#training-status').textContent = pipeline
      ? t(step ? 'training.pipelineStep' : 'training.pipelineReady', { step, total: microbatches + 3 })
      : t('training.states.' + mode + '.' + step);
    document.querySelector('#training-note').textContent = t('training.notes.' + mode, {
      bubble: number(100 * (ranks.length - 1) / (microbatches + ranks.length - 1), 1),
    });
    play.textContent = t(step ? 'common.replay' : 'common.run');
  }

  function reset() {
    clearTimeout(timer);
    step = 0;
    render();
  }

  function advance() {
    step++;
    render();
    const total = mode === 'PP' ? Number(countControl.value) + ranks.length - 1 : 4;
    if (step < total) timer = setTimeout(advance, mode === 'PP' ? 510 : 1150);
  }

  for (const button of modes) {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      reset();
    });
  }
  countControl.addEventListener('input', reset);
  play.addEventListener('click', () => {
    reset();
    advance();
  });
  document.addEventListener('languagechange', render);
  render();
})();
