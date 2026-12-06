(() => {
  const { t, number } = window.AIInfra;
  const chips = {
    hopper: { bandwidth: 3.35, peak: { FP32: .067, BF16: .99, FP8: 1.98 } },
    // Hopper SXM and PCIe variants have different bandwidth and compute limits.
    // For these two profiles, halve the published sparse tensor peaks for dense math.
    h200: {
      bandwidth: 4.8, capacity: 141, memory: 'HBM3e',
      peak: { FP32: .067, BF16: 1.979 / 2, FP8: 3.958 / 2 }, source: 'h200',
    },
    h800: {
      bandwidth: 2, capacity: 80, memory: 'HBM2e',
      peak: { FP32: .051, BF16: 1.513 / 2, FP8: 3.026 / 2 }, source: 'h800',
    },
    blackwell: { bandwidth: 7.7, peak: { FP32: .08, BF16: 2.25, FP8: 4.5, FP4: 9 } },
    rubin: { bandwidth: 19.2, peak: { FP32: .12, BF16: 4.4, FP8: 8.8, FP4: 17.6 } },
    mi300x: { bandwidth: 5.3, peak: { FP32: .16, BF16: 1.31, FP8: 2.61 } },
    mi350x: { bandwidth: 8, peak: { FP32: .15, BF16: 2.3, FP8: 4.6, FP4: 9.2 } },
    ascend910c: {
      bandwidth: 3.2, capacity: 128, memory: 'HBM',
      peak: { BF16: .752 }, source: 'ascend910c',
    },
    // Ascend 950 white paper, Table 3-1: largest listed bin for each chip.
    // FP32 uses the Vector row; BF16, FP8 and MXFP4 use the Cube-only rows.
    ascend950pr: {
      bandwidth: 1.6, capacity: 128, memory: 'HiBL 1.0', fp4Format: 'MXFP4',
      peak: { FP32: .027, BF16: .432, FP8: .865, FP4: 1.730 }, source: 'ascend950',
    },
    ascend950dt: {
      bandwidth: 4, capacity: 144, memory: 'HiZQ 2.0', fp4Format: 'MXFP4',
      peak: { FP32: .030, BF16: .486, FP8: .973, FP4: 1.946 }, source: 'ascend950',
    },
  };
  const chip = document.querySelector('#chip');
  const intensity = document.querySelector('#intensity');
  const chart = document.querySelector('#roofline');
  const status = document.querySelector('#compute-status');
  const profile = document.querySelector('#chip-profile');
  const profileSource = document.querySelector('#chip-profile-source');
  const modes = [...document.querySelectorAll('#precision button')];
  let precision = 'BF16';

  const x = value => 66 + 505 * Math.log10(value) / 3;
  const y = value => 180 - 146 * (Math.log10(value) + 3) / 4.4;
  const performance = value => value < 1 ? number(value * 1000, 1) + ' TFLOP/s' : number(value, 3) + ' PFLOP/s';

  function render() {
    const { bandwidth, capacity, memory: memoryType, peak, fp4Format, source } = chips[chip.value];
    if (!Object.hasOwn(peak, precision)) precision = Object.hasOwn(peak, 'FP8') ? 'FP8' : Object.keys(peak)[0];
    for (const button of modes) {
      const mode = button.dataset.mode;
      button.disabled = !Object.hasOwn(peak, mode);
      button.setAttribute('aria-pressed', String(precision === mode));
      if (mode === 'FP4') button.textContent = fp4Format ?? mode;
    }

    if (profile) profile.hidden = !source;
    if (profile && source) {
      const reference = document.querySelector('#ref-' + source);
      const formattedBandwidth = number(bandwidth, 2);
      document.querySelector('#chip-memory').textContent = t('compute.memorySpec', {
        capacity, memory: memoryType, bandwidth: formattedBandwidth,
      }) ?? capacity + ' GB ' + memoryType + ' · ' + formattedBandwidth + ' TB/s';
      document.querySelector('#chip-method').textContent = t('compute.profileNotes.' + chip.value) ?? '';
      profileSource.href = reference.href;
      profileSource.textContent = reference.textContent;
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
