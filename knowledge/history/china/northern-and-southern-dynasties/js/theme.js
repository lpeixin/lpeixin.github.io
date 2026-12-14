/**
 * 主题系统与共享工具模块
 * 管理宣纸浅色模式（默认）与墨黑夜览模式的平滑切换、localStorage 持久化及全局调色板映射
 */
window.NSD = window.NSD || {};

(function () {
  const THEME_STORAGE_KEY = 'nsd-dynasty-theme';
  const listeners = [];

  function getTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (e) {
      // 忽略无痕模式或受限存储异常
    }
    const labelEl = document.getElementById('theme-toggle-label');
    if (labelEl) {
      labelEl.textContent = normalized === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
    listeners.forEach((fn) => {
      try {
        fn(normalized);
      } catch (err) {
        console.error('Theme listener error:', err);
      }
    });
  }

  function toggleTheme() {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function onThemeChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function getDynastyColor(dynastyOrId) {
    const dynasties = (window.NSDData && window.NSDData.dynasties) || [];
    const d =
      typeof dynastyOrId === 'string'
        ? dynasties.find((item) => item.id === dynastyOrId)
        : dynastyOrId;
    if (!d) return getTheme() === 'dark' ? '#D4AF37' : '#9E7A45';
    return getTheme() === 'dark' ? d.colorDark : d.colorLight;
  }

  function getDynastyById(id) {
    const dynasties = (window.NSDData && window.NSDData.dynasties) || [];
    return dynasties.find((d) => d.id === id) || null;
  }

  function getPalette() {
    const isDark = getTheme() === 'dark';
    return {
      isDark,
      textPrimary: isDark ? '#E8E2D5' : '#2B2623',
      textSecondary: isDark ? '#A9A093' : '#5E554D',
      textMuted: isDark ? '#7F776B' : '#847A70',
      canvasBg: isDark ? '#181715' : '#FAF6EC',
      surfaceBg: isDark ? '#1C1B19' : '#EFE9DC',
      gridLine: isDark ? 'rgba(232,226,213,0.10)' : 'rgba(43,38,35,0.10)',
      sealRed: isDark ? '#D4574A' : '#A63429',
      gold: isDark ? '#D4AF37' : '#9E7A45',
      indigo: isDark ? '#5499B5' : '#2F5C6E',
      jade: isDark ? '#4DA48F' : '#2D6A5B',
      ochre: isDark ? '#C98A52' : '#9E6334'
    };
  }

  /* 通用悬浮提示框 */
  function showTooltip(html, clientX, clientY) {
    const tip = document.getElementById('nsd-tooltip');
    if (!tip) return;
    tip.innerHTML = html;
    tip.hidden = false;
    const pad = 14;
    const rect = tip.getBoundingClientRect();
    let left = clientX + pad;
    let top = clientY + pad;
    if (left + rect.width > window.innerWidth - 10) {
      left = Math.max(10, clientX - rect.width - pad);
    }
    if (top + rect.height > window.innerHeight - 10) {
      top = Math.max(10, clientY - rect.height - pad);
    }
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hideTooltip() {
    const tip = document.getElementById('nsd-tooltip');
    if (tip) tip.hidden = true;
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
    }
    applyTheme(getTheme());
  }

  window.NSD.Theme = {
    init: initTheme,
    getTheme,
    applyTheme,
    toggleTheme,
    onThemeChange,
    getDynastyColor,
    getDynastyById,
    getPalette,
    showTooltip,
    hideTooltip
  };
})();
