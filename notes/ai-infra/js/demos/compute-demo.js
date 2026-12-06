(() => {
  const { t, number } = window.AIInfra;
  const chips = {
    hopper: { bandwidth: 3.35, peak: { FP32: .067, BF16: .99, FP8: 1.98 } },
    blackwell: { bandwidth: 7.7, peak: { FP32: .08, BF16: 2.25, FP8: 4.5, FP4: 9 } },
    rubin: { bandwidth: 19.2, peak: { FP32: .12, BF16: 4.4, FP8: 8.8, FP4: 17.6 } },
    mi300x: { bandwidth: 5.3, peak: { FP32: .16, BF16: 1.31, FP8: 2.61 } },
    mi350x: { bandwidth: 8, peak: { FP32: .15, BF16: 2.3, FP8: 4.6, FP4: 9.2 } },
  };
  const chip = document.querySelector('#chip');
  const intensity = document.querySelector('#intensity');
  const chart = document.querySelector('#roofline');
  const status = document.querySelector('#compute-status');
  const modes = [...document.querySelectorAll('#precision button')];
  let precision = 'BF16';

  const x = value => 66 + 505 * Math.log10(value) / 3;
  const y = value => 180 - 146 * (Math.log10(value) + 3) / 4.4;
  const performance = value => value < 1 ? number(value * 1000, 1) + ' TFLOP/s' : number(value, 2) + ' PFLOP/s';

  function render() {
    const { bandwidth, peak } = chips[chip.value];
    if (!Object.hasOwn(peak, precision)) precision = 'FP8';
    for (const button of modes) {
      button.disabled = !Object.hasOwn(peak, button.dataset.mode);
      button.setAttribute('aria-pressed', String(precision === button.dataset.mode));
    }

    const intensityValue = Number(intensity.value);
    const compute = peak[precision];
    const memory = bandwidth * intensityValue / 1000;
    const bound = Math.min(compute, memory);
    const memoryBound = memory < compute;
    const knee = compute * 1000 / bandwidth;
    const kneeX = x(Math.min(1000, Math.max(1, knee)));
    document.querySelector('#intensity-value').textContent = number(intensityValue, 0) + ' FLOP/B';
    document.querySelector('#compute-peak').textContent = performance(compute);
    document.querySelector('#memory-peak').textContent = performance(memory);
    document.querySelector('#achievable').textContent = performance(bound);
    status.dataset.tone = memoryBound ? 'warn' : 'good';
    status.textContent = t(memoryBound ? 'compute.memoryBound' : 'compute.computeBound', {
      bandwidth: number(bandwidth, 2),
      knee: number(knee, 0),
    });

    const horizontal = [.001, .01, .1, 1, 10].map(value =>
      '<path class="axis" d="M66 ' + y(value) + 'H571"/><text class="small" x="57" y="' + (y(value) + 4) + '" text-anchor="end">' + number(value, 3) + '</text>',
    ).join('');
    const vertical = [1, 10, 100, 1000].map(value =>
      '<path class="axis" d="M' + x(value) + ' 34V180"/><text class="small" x="' + x(value) + '" y="198" text-anchor="middle">' + number(value, 0) + '</text>',
    ).join('');
    const utilization = bound / compute;
    const tiles = Array.from({ length: 10 }, (_, index) =>
      '<rect x="' + (index * 12 + 449) + '" y="230" width="10" height="11" rx="2" fill="var(--' + (index < Math.ceil(utilization * 10) ? 'accent' : 'line') + ')"/>',
    ).join('');
    chart.innerHTML = `
      ${horizontal}${vertical}
      <text class="small" x="66" y="23">PFLOP/s</text>
      <text class="small" x="320" y="216" text-anchor="middle">${t('compute.intensityAxis')}</text>
      <path class="chart-line" d="M66 ${y(Math.min(compute, bandwidth / 1000))} L${kneeX} ${y(Math.min(compute, bandwidth))} H571"
            fill="none" stroke="var(--accent)" stroke-width="3.4"/>
      <path d="M${x(intensityValue)} ${y(bound)}V180" stroke="var(--blue)" stroke-dasharray="4 4"/>
      <circle class="chart-point" cx="${x(intensityValue)}" cy="${y(bound)}" r="6" fill="var(--blue)" stroke="var(--surface)" stroke-width="2"/>
      <text x="48" y="240">${t('compute.memoryNode')}</text>
      <path class="wire" d="M113 235H306"/>
      <path class="pulse-wire" d="M113 235H306" style="animation-duration:${(2.1 - utilization * 1.4).toFixed(2)}s"/>
      <text x="319" y="240">${t('compute.coreNode')}</text>
      ${tiles}
    `;
  }

  for (const button of modes) {
    button.addEventListener('click', () => {
      precision = button.dataset.mode;
      render();
    });
  }
  chip.addEventListener('change', render);
  intensity.addEventListener('input', render);
  document.addEventListener('languagechange', render);
  render();
})();
