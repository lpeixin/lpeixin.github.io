(() => {
  const { t, number } = window.AIInfra;
  const workers = document.querySelector('#workers');
  const io = document.querySelector('#io');
  const demand = 12;
  const status = document.querySelector('#storage-status');
  const pipeline = document.querySelector('#pipeline');
  const meter = document.querySelector('#gpu-meter');
  const units = value => number(value) + ' GB/s';

  function render() {
    const workerCount = Number(workers.value);
    const bandwidth = Number(io.value);
    const preprocessing = workerCount * 1.5;
    const throughput = Math.min(bandwidth, preprocessing, demand);
    const utilization = Math.round(100 * throughput / demand);
    const starved = utilization < 100;
    const bottleneck = bandwidth === preprocessing ? 'both' : bandwidth < preprocessing ? 'io' : 'workers';
    document.querySelector('#workers-value').textContent = t('storage.workerCount', { count: workerCount });
    document.querySelector('#io-value').textContent = units(bandwidth);
    document.querySelector('#effective-io').textContent = units(throughput);
    document.querySelector('#prep-rate').textContent = units(preprocessing);
    document.querySelector('#gpu-demand').textContent = units(demand);
    document.querySelector('#gpu-usage').textContent = number(utilization, 0) + '%';
    meter.setAttribute('aria-valuenow', utilization);
    const fill = meter.querySelector('.meter-fill');
    fill.style.setProperty('--value', utilization + '%');
    fill.dataset.tone = starved ? 'warn' : 'good';
    status.dataset.tone = starved ? 'warn' : 'good';
    status.textContent = starved
      ? t('storage.starved.' + bottleneck, { idle: 100 - utilization })
      : t('storage.saturated');

    const upstream = Math.min(bandwidth, preprocessing);
    pipeline.innerHTML = `
      <path class="wire" d="M164 72H229m142 0h65"/>
      <path class="pulse-wire" d="M164 72H229" style="animation-duration:${(7 / upstream).toFixed(2)}s"/>
      <path class="pulse-wire" d="M371 72H436" style="animation-duration:${(7 / throughput).toFixed(2)}s"/>
      <rect class="diagram-node ${starved && bandwidth <= preprocessing ? 'diagram-active' : ''}" x="24" y="44" width="140" height="57" rx="10"/>
      <rect class="diagram-node ${starved && preprocessing <= bandwidth ? 'diagram-active' : ''}" x="230" y="44" width="140" height="57" rx="10"/>
      <rect class="diagram-node ${starved ? '' : 'diagram-active'}" x="436" y="44" width="140" height="57" rx="10"/>
      <text x="94" y="69" text-anchor="middle">${t('storage.sourceStage')}</text>
      <text class="small" x="94" y="88" text-anchor="middle">${units(bandwidth)}</text>
      <text x="300" y="69" text-anchor="middle">${t('storage.prepStage')}</text>
      <text class="small" x="300" y="88" text-anchor="middle">${t('storage.workerCount', { count: workerCount })}</text>
      <text x="506" y="69" text-anchor="middle">${t('storage.gpuStage')}</text>
      <text class="small" x="506" y="88" text-anchor="middle">${utilization}%</text>
    `;
  }

  workers.addEventListener('input', render);
  io.addEventListener('input', render);
  document.addEventListener('languagechange', render);
  render();
})();
