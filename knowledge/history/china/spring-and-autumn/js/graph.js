/**
 * 春秋核心人物关系交互图谱（D3 v7 Force-Directed Graph）
 * 支持专题切换、国家/身份筛选、拖拽、缩放、悬停关系标签高亮与点击滑出详情抽屉。
 */
(function () {
  'use strict';

  window.SpringAutumnGraph = {
    activeTheme: 'jin_exile',
    activeState: 'all',
    activeCategory: 'all',
    selectedCharId: null,
    simulation: null,
    zoomBehavior: null,
    callbacks: {},

    init: function (callbacks) {
      this.callbacks = callbacks || {};
      this.buildFilters();
      this.buildLegend();
      this.bindControls();
      this.render();
    },

    getThemeToken: function (name, fallback) {
      var styles = getComputedStyle(document.documentElement);
      return (styles.getPropertyValue(name) || fallback).trim();
    },

    isDark: function () {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    },

    getCategoryColor: function (catId) {
      var cfg = window.SPRING_AUTUMN_DATA.CHARACTER_CATEGORIES[catId];
      if (!cfg) return '#B83B2A';
      return this.isDark() ? cfg.colorDark : cfg.colorLight;
    },

    getRelationColor: function (relType) {
      var cfg = window.SPRING_AUTUMN_DATA.RELATION_TYPES[relType];
      if (!cfg) return '#847A71';
      return this.isDark() ? cfg.colorDark : cfg.colorLight;
    },

    buildFilters: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;

      // 专题视角
      var themeBox = document.getElementById('graph-theme-pills');
      if (themeBox) {
        themeBox.innerHTML = data.GRAPH_THEMES.map(function (t) {
          var cls = t.id === self.activeTheme ? 'filter-pill active' : 'filter-pill';
          return '<button type="button" class="' + cls + '" data-gtheme="' + t.id + '" title="' + t.desc + '">' + t.name + '</button>';
        }).join('');

        themeBox.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-gtheme]');
          if (!btn) return;
          self.activeTheme = btn.getAttribute('data-gtheme');
          if (self.activeTheme !== 'all') {
            self.activeState = 'all';
            self.syncStatePills();
          }
          self.syncThemePills();
          self.render();
        });
      }

      // 国家过滤
      var stateBox = document.getElementById('graph-state-pills');
      if (stateBox) {
        var html = '<button type="button" class="filter-pill active" data-gstate="all">全部国家</button>';
        data.STATES.forEach(function (st) {
          html += '<button type="button" class="filter-pill" data-gstate="' + st.id + '">' + st.shortName + '</button>';
        });
        stateBox.innerHTML = html;

        stateBox.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-gstate]');
          if (!btn) return;
          self.activeState = btn.getAttribute('data-gstate');
          if (self.activeState !== 'all') {
            self.activeTheme = 'all';
            self.syncThemePills();
          }
          self.syncStatePills();
          self.render();
        });
      }

      // 人物身份过滤
      var catBox = document.getElementById('graph-category-pills');
      if (catBox) {
        var catHtml = '<button type="button" class="filter-pill active" data-gcat="all">全部身份</button>';
        Object.keys(data.CHARACTER_CATEGORIES).forEach(function (k) {
          var c = data.CHARACTER_CATEGORIES[k];
          catHtml += '<button type="button" class="filter-pill" data-gcat="' + k + '">' + c.label + '</button>';
        });
        catBox.innerHTML = catHtml;

        catBox.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-gcat]');
          if (!btn) return;
          self.activeCategory = btn.getAttribute('data-gcat');
          catBox.querySelectorAll('.filter-pill').forEach(function (el) {
            el.classList.toggle('active', el.getAttribute('data-gcat') === self.activeCategory);
          });
          self.render();
        });
      }
    },

    buildLegend: function () {
      var legendEl = document.getElementById('graph-legend');
      if (!legendEl || !window.SPRING_AUTUMN_DATA) return;
      var data = window.SPRING_AUTUMN_DATA;
      var html = '';
      Object.keys(data.CHARACTER_CATEGORIES).forEach(function (k) {
        var c = data.CHARACTER_CATEGORIES[k];
        var col = this.isDark() ? c.colorDark : c.colorLight;
        html += '<span class="legend-item"><i class="node-shape-dot" style="background:' + col + '"></i>' + c.label + '</span>';
      }, this);
      Object.keys(data.RELATION_TYPES).forEach(function (k) {
        var r = data.RELATION_TYPES[k];
        var col = this.isDark() ? r.colorDark : r.colorLight;
        html += '<span class="legend-item"><i class="edge-line-swatch" style="background:' + col + '"></i>' + r.label + '</span>';
      }, this);
      legendEl.innerHTML = html;
    },

    syncThemePills: function () {
      var self = this;
      var box = document.getElementById('graph-theme-pills');
      if (!box) return;
      box.querySelectorAll('.filter-pill').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-gtheme') === self.activeTheme);
      });
    },

    syncStatePills: function () {
      var self = this;
      var box = document.getElementById('graph-state-pills');
      if (!box) return;
      box.querySelectorAll('.filter-pill').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-gstate') === self.activeState);
      });
    },

    bindControls: function () {
      var self = this;
      var searchInput = document.getElementById('graph-node-search');
      if (searchInput) {
        searchInput.addEventListener('input', function () {
          var q = searchInput.value.trim();
          if (!q) return;
          var match = window.SPRING_AUTUMN_DATA.CHARACTERS.find(function (c) {
            return c.name.indexOf(q) !== -1 || (c.courtesyName && c.courtesyName.indexOf(q) !== -1);
          });
          if (match) {
            self.focusCharacter(match.id, false);
          }
        });
      }

      var resetBtn = document.getElementById('graph-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          self.activeTheme = 'jin_exile';
          self.activeState = 'all';
          self.activeCategory = 'all';
          self.selectedCharId = null;
          if (searchInput) searchInput.value = '';
          self.syncThemePills();
          self.syncStatePills();
          var catBox = document.getElementById('graph-category-pills');
          if (catBox) {
            catBox.querySelectorAll('.filter-pill').forEach(function (el) {
              el.classList.toggle('active', el.getAttribute('data-gcat') === 'all');
            });
          }
          self.render();
        });
      }

      var zoomIn = document.getElementById('graph-zoom-in');
      var zoomOut = document.getElementById('graph-zoom-out');
      var fitBtn = document.getElementById('graph-fit-btn');

      if (zoomIn) {
        zoomIn.addEventListener('click', function () {
          if (self._svg && self.zoomBehavior) {
            self._svg.transition().duration(250).call(self.zoomBehavior.scaleBy, 1.3);
          }
        });
      }
      if (zoomOut) {
        zoomOut.addEventListener('click', function () {
          if (self._svg && self.zoomBehavior) {
            self._svg.transition().duration(250).call(self.zoomBehavior.scaleBy, 0.77);
          }
        });
      }
      if (fitBtn) {
        fitBtn.addEventListener('click', function () {
          if (self._svg && self.zoomBehavior) {
            self._svg.transition().duration(320).call(self.zoomBehavior.transform, window.d3.zoomIdentity);
          }
        });
      }

      window.addEventListener('resize', function () {
        clearTimeout(self._resizeTimer);
        self._resizeTimer = setTimeout(function () {
          self.render();
        }, 220);
      });
    },

    filterByState: function (stateId) {
      this.activeState = stateId;
      this.activeTheme = 'all';
      this.syncStatePills();
      this.syncThemePills();
      this.render();
    },

    focusCharacter: function (charId, openDrawer) {
      var data = window.SPRING_AUTUMN_DATA;
      var ch = data.CHARACTERS.find(function (c) {
        return c.id === charId;
      });
      if (!ch) return;

      this.selectedCharId = charId;

      // 如果当前图谱筛选未包含该人物，则切回适合视角或全部视角
      var inCurrent = this._currentNodeIds && this._currentNodeIds.has(charId);
      if (!inCurrent) {
        if (ch.themes && ch.themes.length) {
          this.activeTheme = ch.themes[0];
          this.activeState = 'all';
        } else {
          this.activeTheme = 'all';
          this.activeState = ch.stateId;
        }
        this.activeCategory = 'all';
        this.syncThemePills();
        this.syncStatePills();
        var catBox = document.getElementById('graph-category-pills');
        if (catBox) {
          catBox.querySelectorAll('.filter-pill').forEach(function (el) {
            el.classList.toggle('active', el.getAttribute('data-gcat') === 'all');
          });
        }
        this.render();
      } else if (this._applyHighlight) {
        this._applyHighlight(charId);
      }

      if (openDrawer && this.callbacks.onCharacterSelect) {
        this.callbacks.onCharacterSelect(charId);
      }
    },

    getFilteredData: function () {
      var data = window.SPRING_AUTUMN_DATA;
      var self = this;

      // 根据主题/国家/身份过滤人物集合
      var nodes = data.CHARACTERS.filter(function (c) {
        var themeOk = self.activeTheme === 'all' || (c.themes && c.themes.indexOf(self.activeTheme) !== -1);
        var stateOk = self.activeState === 'all' || c.stateId === self.activeState;
        var catOk = self.activeCategory === 'all' || c.category === self.activeCategory;
        return themeOk && stateOk && catOk;
      });

      var nodeIdSet = new Set(nodes.map(function (n) { return n.id; }));

      // 如果按国家单独筛选，保留与该国人物直接相连的跨国核心关联人物以防图谱成孤立点
      if (self.activeState !== 'all' && self.activeCategory === 'all') {
        var extraIds = new Set();
        data.RELATIONS.forEach(function (r) {
          if (nodeIdSet.has(r.source) && !nodeIdSet.has(r.target)) extraIds.add(r.target);
          if (nodeIdSet.has(r.target) && !nodeIdSet.has(r.source)) extraIds.add(r.source);
        });
        data.CHARACTERS.forEach(function (c) {
          if (extraIds.has(c.id)) {
            nodes.push(c);
            nodeIdSet.add(c.id);
          }
        });
      }

      var links = data.RELATIONS.filter(function (r) {
        return nodeIdSet.has(r.source) && nodeIdSet.has(r.target);
      });

      return {
        nodes: nodes.map(function (n) { return Object.assign({}, n); }),
        links: links.map(function (l) { return Object.assign({}, l); })
      };
    },

    render: function () {
      if (typeof window.d3 === 'undefined' || !window.SPRING_AUTUMN_DATA) return;
      var d3 = window.d3;
      var self = this;
      this.buildLegend();

      var stage = document.getElementById('graph-stage');
      var svgEl = document.getElementById('sa-force-svg');
      var statsEl = document.getElementById('graph-stats-badge');
      var tooltip = document.getElementById('graph-tooltip');
      if (!stage || !svgEl) return;

      if (this.simulation) {
        this.simulation.stop();
      }

      var width = Math.max(320, stage.clientWidth);
      var height = Math.max(440, stage.clientHeight);

      var dataset = this.getFilteredData();
      var nodes = dataset.nodes;
      var links = dataset.links;

      this._currentNodeIds = new Set(nodes.map(function (n) { return n.id; }));

      if (statsEl) {
        var themeObj = window.SPRING_AUTUMN_DATA.GRAPH_THEMES.find(function (t) { return t.id === self.activeTheme; });
        var scopeLabel = self.activeState !== 'all'
          ? (window.SPRING_AUTUMN_DATA.STATES.find(function (s) { return s.id === self.activeState; }) || {}).name
          : (themeObj ? themeObj.name : '全景');
        statsEl.textContent = scopeLabel + ' · 节点 ' + nodes.length + ' · 关系 ' + links.length;
      }

      var svg = d3.select(svgEl);
      svg.selectAll('*').remove();
      svg.attr('viewBox', [0, 0, width, height]);
      this._svg = svg;

      var textPrimary = this.getThemeToken('--text-primary', '#2B2623');
      var textMuted = this.getThemeToken('--text-muted', '#847A71');
      var cardBg = this.getThemeToken('--bg-card', '#FBF8F1');
      var cinnabar = this.getThemeToken('--accent-cinnabar', '#B83B2A');

      // 箭头定义
      var defs = svg.append('defs');
      Object.keys(window.SPRING_AUTUMN_DATA.RELATION_TYPES).forEach(function (rtype) {
        var col = self.getRelationColor(rtype);
        defs
          .append('marker')
          .attr('id', 'arrow-' + rtype)
          .attr('viewBox', '0 -4 8 8')
          .attr('refX', 22)
          .attr('refY', 0)
          .attr('markerWidth', 5.5)
          .attr('markerHeight', 5.5)
          .attr('orient', 'auto')
          .append('path')
          .attr('d', 'M0,-4L8,0L0,4')
          .attr('fill', col)
          .attr('opacity', 0.72);
      });

      var zoomLayer = svg.append('g').attr('class', 'graph-zoom-layer');

      var zoomBehavior = d3
        .zoom()
        .scaleExtent([0.35, 3])
        .on('zoom', function (event) {
          zoomLayer.attr('transform', event.transform);
        });
      this.zoomBehavior = zoomBehavior;
      svg.call(zoomBehavior);

      // 计算度数以调整节点半径
      var degreeMap = {};
      links.forEach(function (l) {
        degreeMap[l.source] = (degreeMap[l.source] || 0) + 1;
        degreeMap[l.target] = (degreeMap[l.target] || 0) + 1;
      });

      var simulation = d3
        .forceSimulation(nodes)
        .force(
          'link',
          d3
            .forceLink(links)
            .id(function (d) { return d.id; })
            .distance(nodes.length > 45 ? 105 : 132)
            .strength(0.65)
        )
        .force('charge', d3.forceManyBody().strength(nodes.length > 45 ? -270 : -390))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(function (d) {
          return 22 + Math.min(10, (degreeMap[d.id] || 0) * 1.4);
        }));

      this.simulation = simulation;

      // 连线组
      var linkGroup = zoomLayer.append('g').attr('class', 'graph-links');
      var linkSel = linkGroup
        .selectAll('line')
        .data(links)
        .join('line')
        .attr('stroke', function (d) { return self.getRelationColor(d.type); })
        .attr('stroke-width', 1.7)
        .attr('stroke-opacity', 0.62)
        .attr('stroke-dasharray', function (d) {
          return d.type === 'rivalry' ? '5,3' : null;
        })
        .attr('marker-end', function (d) { return 'url(#arrow-' + d.type + ')'; })
        .style('cursor', 'pointer');

      // 关系标签组（默认半透明或悬停时高清突出）
      var linkLabelGroup = zoomLayer.append('g').attr('class', 'graph-link-labels');
      var linkLabelSel = linkLabelGroup
        .selectAll('text')
        .data(links)
        .join('text')
        .attr('font-size', 9.5)
        .attr('font-weight', 600)
        .attr('text-anchor', 'middle')
        .attr('fill', function (d) { return self.getRelationColor(d.type); })
        .attr('opacity', nodes.length > 35 ? 0 : 0.8)
        .style('pointer-events', 'none')
        .text(function (d) { return d.label; });

      // 连线悬停与点击
      linkSel
        .on('mousemove', function (event, d) {
          d3.select(this).attr('stroke-width', 3.4).attr('stroke-opacity', 1);
          linkLabelSel.attr('opacity', function (ld) {
            return ld.id === d.id ? 1 : (nodes.length > 35 ? 0 : 0.25);
          });
          if (tooltip) {
            var stageRect = stage.getBoundingClientRect();
            tooltip.innerHTML =
              '<strong>' + d.source.name + ' ↔ ' + d.target.name + '</strong>' +
              '<div style="color:' + self.getRelationColor(d.type) + ';font-weight:700;margin-bottom:2px;">' + d.label + '</div>' +
              '<div>' + d.description + '</div>';
            tooltip.hidden = false;
            tooltip.style.left = Math.min(stageRect.width - 260, event.clientX - stageRect.left + 12) + 'px';
            tooltip.style.top = Math.max(10, event.clientY - stageRect.top - 16) + 'px';
          }
        })
        .on('mouseleave', function () {
          d3.select(this).attr('stroke-width', 1.7).attr('stroke-opacity', 0.62);
          if (self.selectedCharId) {
            applyHighlight(self.selectedCharId);
          } else {
            linkLabelSel.attr('opacity', nodes.length > 35 ? 0 : 0.8);
          }
          if (tooltip) tooltip.hidden = true;
        });

      // 节点组
      var nodeGroup = zoomLayer.append('g').attr('class', 'graph-nodes');
      var nodeSel = nodeGroup
        .selectAll('g')
        .data(nodes)
        .join('g')
        .style('cursor', 'pointer')
        .call(
          d3
            .drag()
            .on('start', function (event, d) {
              if (!event.active) simulation.alphaTarget(0.28).restart();
              d.fx = d.x;
              d.fy = d.y;
            })
            .on('drag', function (event, d) {
              d.fx = event.x;
              d.fy = event.y;
            })
            .on('end', function (event, d) {
              if (!event.active) simulation.alphaTarget(0);
              d.fx = null;
              d.fy = null;
            })
        );

      // 节点外圈光环（选中高亮用）
      nodeSel
        .append('circle')
        .attr('class', 'node-halo')
        .attr('r', function (d) { return 16 + Math.min(8, (degreeMap[d.id] || 0) * 1.2); })
        .attr('fill', 'none')
        .attr('stroke', cinnabar)
        .attr('stroke-width', 2.4)
        .attr('opacity', 0);

      // 主圆点
      nodeSel
        .append('circle')
        .attr('class', 'node-core')
        .attr('r', function (d) { return 11 + Math.min(7, (degreeMap[d.id] || 0) * 1.1); })
        .attr('fill', function (d) { return self.getCategoryColor(d.category); })
        .attr('stroke', cardBg)
        .attr('stroke-width', 2.2);

      // 节点内国家简字徽章
      nodeSel
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('font-family', 'var(--font-serif)')
        .attr('font-size', 9.5)
        .attr('font-weight', 700)
        .attr('fill', '#FAF7F0')
        .style('pointer-events', 'none')
        .text(function (d) {
          var st = window.SPRING_AUTUMN_DATA.STATES.find(function (s) { return s.id === d.stateId; });
          return st ? st.shortName : '';
        });

      // 节点底部人物名字
      nodeSel
        .append('text')
        .attr('class', 'node-label')
        .attr('text-anchor', 'middle')
        .attr('dy', function (d) { return 23 + Math.min(7, (degreeMap[d.id] || 0) * 1.1); })
        .attr('font-family', 'var(--font-serif)')
        .attr('font-size', 11.5)
        .attr('font-weight', 700)
        .attr('fill', textPrimary)
        .style('pointer-events', 'none')
        .text(function (d) { return d.name; });

      function applyHighlight(targetId) {
        if (!targetId) {
          nodeSel.style('opacity', 1);
          nodeSel.select('.node-halo').attr('opacity', 0);
          linkSel.attr('stroke-opacity', 0.62).attr('stroke-width', 1.7);
          linkLabelSel.attr('opacity', nodes.length > 35 ? 0 : 0.8);
          return;
        }
        var neighborSet = new Set([targetId]);
        links.forEach(function (l) {
          var sid = typeof l.source === 'object' ? l.source.id : l.source;
          var tid = typeof l.target === 'object' ? l.target.id : l.target;
          if (sid === targetId) neighborSet.add(tid);
          if (tid === targetId) neighborSet.add(sid);
        });

        nodeSel.style('opacity', function (d) {
          return neighborSet.has(d.id) ? 1 : 0.22;
        });
        nodeSel.select('.node-halo').attr('opacity', function (d) {
          return d.id === targetId ? 0.95 : 0;
        });
        linkSel
          .attr('stroke-opacity', function (l) {
            var sid = typeof l.source === 'object' ? l.source.id : l.source;
            var tid = typeof l.target === 'object' ? l.target.id : l.target;
            return sid === targetId || tid === targetId ? 0.95 : 0.1;
          })
          .attr('stroke-width', function (l) {
            var sid = typeof l.source === 'object' ? l.source.id : l.source;
            var tid = typeof l.target === 'object' ? l.target.id : l.target;
            return sid === targetId || tid === targetId ? 2.5 : 1.2;
          });
        linkLabelSel.attr('opacity', function (l) {
          var sid = typeof l.source === 'object' ? l.source.id : l.source;
          var tid = typeof l.target === 'object' ? l.target.id : l.target;
          return sid === targetId || tid === targetId ? 1 : 0;
        });
      }
      this._applyHighlight = applyHighlight;

      nodeSel
        .on('mouseenter', function (event, d) {
          applyHighlight(d.id);
          if (tooltip) {
            var stageRect = stage.getBoundingClientRect();
            var st = window.SPRING_AUTUMN_DATA.STATES.find(function (s) { return s.id === d.stateId; });
            var cat = window.SPRING_AUTUMN_DATA.CHARACTER_CATEGORIES[d.category];
            tooltip.innerHTML =
              '<strong>' + d.name + '（' + (d.courtesyName || '') + '）</strong>' +
              '<div style="opacity:0.85;margin-bottom:3px;">' + (st ? st.name : '') + ' · ' + (cat ? cat.label : '') + ' · ' + d.roleLabel + '</div>' +
              '<div>' + d.biography.slice(0, 74) + '…</div>' +
              '<div style="margin-top:3px;font-style:italic;opacity:0.8;">点击节点打开详档抽屉</div>';
            tooltip.hidden = false;
            tooltip.style.left = Math.min(stageRect.width - 260, event.clientX - stageRect.left + 14) + 'px';
            tooltip.style.top = Math.max(10, event.clientY - stageRect.top - 18) + 'px';
          }
        })
        .on('mouseleave', function () {
          applyHighlight(self.selectedCharId);
          if (tooltip) tooltip.hidden = true;
        })
        .on('click', function (event, d) {
          event.stopPropagation();
          self.selectedCharId = d.id;
          applyHighlight(d.id);
          if (self.callbacks.onCharacterSelect) {
            self.callbacks.onCharacterSelect(d.id);
          }
        });

      svg.on('click', function () {
        self.selectedCharId = null;
        applyHighlight(null);
      });

      simulation.on('tick', function () {
        linkSel
          .attr('x1', function (d) { return d.source.x; })
          .attr('y1', function (d) { return d.source.y; })
          .attr('x2', function (d) { return d.target.x; })
          .attr('y2', function (d) { return d.target.y; });

        linkLabelSel
          .attr('x', function (d) { return (d.source.x + d.target.x) / 2; })
          .attr('y', function (d) { return (d.source.y + d.target.y) / 2 - 4; });

        nodeSel.attr('transform', function (d) {
          return 'translate(' + d.x + ',' + d.y + ')';
        });
      });

      if (this.selectedCharId && this._currentNodeIds.has(this.selectedCharId)) {
        applyHighlight(this.selectedCharId);
      }
    }
  };
})();
