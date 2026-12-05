(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.NetworkView = (function () {
    var ROLE_COLORS = {
      emperor: '#C5A059',
      empress: '#C85A68',
      civil: '#6E8B85',
      general: '#3D5A58',
      villain: '#4E5458'
    };

    var ROLE_LABELS = {
      emperor: '皇帝',
      empress: '后妃/太后',
      civil: '名臣/文臣',
      general: '武将',
      villain: '权臣/奸臣'
    };

    var state = {
      mode: 'tree', // 'tree' | 'force'
      emperorFilter: 'all', // 'all' or emperorId
      roleFilter: 'all',
      selectedPersonId: null,
      selectedTreeNodeId: 'xiaozong',
      focusedEmperorId: 'taizu'
    };

    var svgContainerEl, toolbarEl, inspectorEl, legendEl;
    var callbacks = {};
    var currentZoom = null;
    var currentSvg = null;
    var currentSimulation = null;

    function init(options) {
      callbacks = options || {};
      svgContainerEl = document.getElementById('network-svg-container');
      toolbarEl = document.getElementById('network-toolbar');
      inspectorEl = document.getElementById('network-inspector');
      legendEl = document.getElementById('network-legend');

      bindModeSwitch();
      bindZoomButtons();
      renderAll();

      global.addEventListener('resize', debounce(function () {
        renderCanvas();
      }, 220));
    }

    function bindModeSwitch() {
      var switchGroup = document.getElementById('network-mode-switch');
      if (!switchGroup) return;
      switchGroup.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-mode]');
        if (!btn) return;
        switchGroup.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.mode = btn.getAttribute('data-mode');
        renderAll();
      });
    }

    function bindZoomButtons() {
      var zin = document.getElementById('net-zoom-in');
      var zout = document.getElementById('net-zoom-out');
      var zreset = document.getElementById('net-zoom-reset');

      if (zin) {
        zin.addEventListener('click', function () {
          if (currentSvg && currentZoom && global.d3) {
            currentSvg.transition().duration(220).call(currentZoom.scaleBy, 1.25);
          }
        });
      }
      if (zout) {
        zout.addEventListener('click', function () {
          if (currentSvg && currentZoom && global.d3) {
            currentSvg.transition().duration(220).call(currentZoom.scaleBy, 0.8);
          }
        });
      }
      if (zreset) {
        zreset.addEventListener('click', function () {
          if (currentSvg && currentZoom && global.d3) {
            currentSvg.transition().duration(280).call(currentZoom.transform, global.d3.zoomIdentity);
          }
        });
      }
    }

    function focusEmperorInForce(emperorId) {
      state.mode = 'force';
      state.emperorFilter = emperorId;
      state.roleFilter = 'all';
      state.selectedPersonId = null;
      syncModeButtons();
      renderAll();
    }

    function focusEmperorInTree(emperorId) {
      state.mode = 'tree';
      state.selectedTreeNodeId = emperorId;
      state.focusedEmperorId = emperorId;
      syncModeButtons();
      renderAll();
    }

    function syncModeButtons() {
      var switchGroup = document.getElementById('network-mode-switch');
      if (!switchGroup) return;
      switchGroup.querySelectorAll('button[data-mode]').forEach(function (b) {
        if (b.getAttribute('data-mode') === state.mode) b.classList.add('active');
        else b.classList.remove('active');
      });
    }

    function renderAll() {
      renderToolbar();
      renderLegend();
      renderCanvas();
      renderInspector();
    }

    function renderToolbar() {
      if (!toolbarEl) return;
      if (state.mode === 'tree') {
        toolbarEl.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
            '<span class="song-seal-outline">双系传承脉络</span>' +
            '<span style="font-size:13px;color:#5C6468;">清晰展示「太祖系（左）」与「太宗系（右）」皇位传承，重点标注 <strong>976 金匮之盟/烛影斧声</strong> 与 <strong>1162 高宗禅位归太祖系</strong>。</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn-outline-song" data-tree-jump="taizu">聚焦太祖传弟</button>' +
            '<button type="button" class="btn-outline-song" data-tree-jump="xiaozong">聚焦1162归宗</button>' +
            '<button type="button" class="btn-outline-song" data-tree-jump="modi">定位崖山末帝</button>' +
          '</div>';

        toolbarEl.querySelectorAll('[data-tree-jump]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.selectedTreeNodeId = btn.getAttribute('data-tree-jump');
            renderCanvas();
            renderInspector();
          });
        });
        return;
      }

      // 力导向图工具栏
      var allEmps = global.SongData.NORTHERN_EMPERORS.concat(global.SongData.SOUTHERN_EMPERORS);
      var optionsHtml = '<option value="all">全局人物关系网（北宋 + 南宋）</option>';
      allEmps.forEach(function (emp) {
        var sel = state.emperorFilter === emp.id ? ' selected' : '';
        optionsHtml += '<option value="' + emp.id + '"' + sel + '>' + emp.dynastyLabel + ' · ' + emp.templeName + '（' + emp.personalName + '）时期</option>';
      });

      var roleButtons = [
        { key: 'all', label: '全部角色' },
        { key: 'emperor', label: '皇帝' },
        { key: 'empress', label: '后妃/太后' },
        { key: 'civil', label: '名臣/文臣' },
        { key: 'general', label: '武将' },
        { key: 'villain', label: '权臣/奸臣' }
      ].map(function (r) {
        var active = state.roleFilter === r.key ? ' active' : '';
        return '<button type="button" class="seg-btn' + active + '" data-role-filter="' + r.key + '">' + r.label + '</button>';
      }).join('');

      toolbarEl.innerHTML =
        '<div class="filter-group">' +
          '<label for="network-emperor-select" class="filter-label">朝代筛选</label>' +
          '<select id="network-emperor-select" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(61,90,88,0.22);background:#F7F4ED;font-size:13px;color:#26292B;">' +
            optionsHtml +
          '</select>' +
        '</div>' +
        '<div class="segmented-group" id="network-role-filter">' + roleButtons + '</div>';

      var selEl = document.getElementById('network-emperor-select');
      if (selEl) {
        selEl.addEventListener('change', function () {
          state.emperorFilter = selEl.value;
          state.selectedPersonId = null;
          renderCanvas();
          renderInspector();
        });
      }

      var roleGroup = document.getElementById('network-role-filter');
      if (roleGroup) {
        roleGroup.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-role-filter]');
          if (!btn) return;
          state.roleFilter = btn.getAttribute('data-role-filter');
          state.selectedPersonId = null;
          renderAll();
        });
      }
    }

    function renderLegend() {
      if (!legendEl) return;
      if (state.mode === 'tree') {
        legendEl.innerHTML =
          '<span class="legend-chip"><i class="legend-dot" style="background:#C5A059;"></i>太祖系皇帝（1、11–18帝）</span>' +
          '<span class="legend-chip"><i class="legend-dot" style="background:#6E8B85;"></i>太宗系皇帝（2–10帝）</span>' +
          '<span class="legend-chip"><i class="legend-dot" style="background:#D8D2C5;border:1px solid #5C6468;"></i>宗室世系桥梁</span>' +
          '<span class="legend-chip"><i class="legend-dot" style="background:#B83B3B;"></i>重大皇位转折（976 / 1162）</span>';
      } else {
        legendEl.innerHTML =
          Object.keys(ROLE_COLORS).map(function (key) {
            return '<span class="legend-chip"><i class="legend-dot" style="background:' + ROLE_COLORS[key] + ';"></i>' + ROLE_LABELS[key] + '</span>';
          }).join('') +
          '<span style="margin-left:auto;color:#5C6468;">拖拽节点 · 滚轮缩放 · 点击节点高亮关联</span>';
      }
    }

    function renderCanvas() {
      if (!svgContainerEl) return;
      if (!global.d3) {
        svgContainerEl.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#5C6468;font-size:13.5px;padding:20px;text-align:center;">未能加载 D3 图谱脚本，请检查网络连通性；右侧节点与人物索引仍可交互查阅。</div>';
        return;
      }
      if (currentSimulation) {
        currentSimulation.stop();
        currentSimulation = null;
      }
      svgContainerEl.innerHTML = '';

      if (state.mode === 'tree') {
        renderSuccessionTree();
      } else {
        renderForceGraph();
      }
    }

    /* --------------------------------------------------------------------
       模式一：皇室世系树
       -------------------------------------------------------------------- */
    function renderSuccessionTree() {
      var d3 = global.d3;
      var tree = global.SongData.SUCCESSION_TREE;
      var width = svgContainerEl.clientWidth || 820;
      var height = 540;

      var svg = d3.select(svgContainerEl)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height)
        .attr('viewBox', '0 0 1120 1160')
        .style('cursor', 'grab');

      var g = svg.append('g');
      var zoom = d3.zoom()
        .scaleExtent([0.45, 2.4])
        .on('zoom', function (event) {
          g.attr('transform', event.transform);
        });

      svg.call(zoom);
      currentSvg = svg;
      currentZoom = zoom;

      // 默认居中适配
      var initialScale = Math.min(width / 1120, height / 760) * 1.05;
      svg.call(zoom.transform, d3.zoomIdentity.translate(Math.max(0, (width - 1120 * initialScale) / 2), 14).scale(Math.max(0.52, Math.min(initialScale, 0.95))));

      // 双系分区标签
      g.append('rect')
        .attr('x', 24).attr('y', 108)
        .attr('width', 450).attr('height', 1020)
        .attr('rx', 16)
        .attr('fill', 'rgba(197, 160, 89, 0.05)')
        .attr('stroke', 'rgba(197, 160, 89, 0.25)')
        .attr('stroke-dasharray', '6,5');

      g.append('text')
        .attr('x', 44).attr('y', 136)
        .attr('fill', '#8E6D2B').attr('font-family', 'Noto Serif SC, serif').attr('font-size', '18px').attr('font-weight', '700')
        .text('太祖系（赵匡胤一脉 · 1162年重归大统）');

      g.append('rect')
        .attr('x', 610).attr('y', 108)
        .attr('width', 485).attr('height', 660)
        .attr('rx', 16)
        .attr('fill', 'rgba(110, 139, 133, 0.055)')
        .attr('stroke', 'rgba(110, 139, 133, 0.28)')
        .attr('stroke-dasharray', '6,5');

      g.append('text')
        .attr('x', 630).attr('y', 136)
        .attr('fill', '#3D5A58').attr('font-family', 'Noto Serif SC, serif').attr('font-size', '18px').attr('font-weight', '700')
        .text('太宗系（赵光义一脉 · 第2至10帝）');

      var nodeMap = {};
      tree.nodes.forEach(function (n) { nodeMap[n.id] = n; });

      // 绘制连接线
      tree.links.forEach(function (lk) {
        var s = nodeMap[lk.source];
        var t = nodeMap[lk.target];
        if (!s || !t) return;

        var isSpecial = lk.type === 'special' || lk.type === 'special-return';
        var pathData;
        if (lk.type === 'special' || lk.type === 'special-return') {
          var midX = (s.x + t.x) / 2;
          var curveOffset = lk.type === 'special' ? -46 : 46;
          pathData = 'M' + s.x + ',' + s.y + ' Q' + midX + ',' + ((s.y + t.y) / 2 + curveOffset) + ' ' + t.x + ',' + t.y;
        } else {
          var my = (s.y + t.y) / 2;
          pathData = 'M' + s.x + ',' + s.y + ' C' + s.x + ',' + my + ' ' + t.x + ',' + my + ' ' + t.x + ',' + t.y;
        }

        g.append('path')
          .attr('d', pathData)
          .attr('fill', 'none')
          .attr('stroke', isSpecial ? '#B83B3B' : (lk.type === 'adopt' ? '#C5A059' : 'rgba(61, 90, 88, 0.42)'))
          .attr('stroke-width', isSpecial ? 3 : 1.8)
          .attr('stroke-dasharray', lk.type === 'lineage' || lk.type === 'adopt' || lk.type === 'brother' ? '5,4' : null);

        if (isSpecial) {
          var lx = (s.x + t.x) / 2;
          var ly = (s.y + t.y) / 2 + (lk.type === 'special' ? -28 : 34);
          g.append('rect')
            .attr('x', lx - 115).attr('y', ly - 13)
            .attr('width', 230).attr('height', 24)
            .attr('rx', 12)
            .attr('fill', '#B83B3B');
          g.append('text')
            .attr('x', lx).attr('y', ly + 3)
            .attr('text-anchor', 'middle')
            .attr('fill', '#F7F4ED')
            .attr('font-size', '11.5px')
            .attr('font-weight', '700')
            .text(lk.label);
        }
      });

      // 绘制节点
      var nodesG = g.selectAll('.tree-node')
        .data(tree.nodes)
        .enter()
        .append('g')
        .attr('transform', function (d) { return 'translate(' + d.x + ',' + d.y + ')'; })
        .style('cursor', 'pointer')
        .on('click', function (event, d) {
          state.selectedTreeNodeId = d.id;
          renderCanvas();
          renderInspector();
        })
        .on('mouseenter', function (event, d) {
          global.SongApp.showTooltip(event, '<strong>' + d.name + '</strong>（' + d.label + '）<br/>' + d.desc);
        })
        .on('mousemove', function (event) { global.SongApp.moveTooltip(event); })
        .on('mouseleave', function () { global.SongApp.hideTooltip(); });

      nodesG.each(function (d) {
        var el = d3.select(this);
        var isSelected = d.id === state.selectedTreeNodeId;
        var w = d.isEmperor ? 136 : 124;
        var h = d.isEmperor ? 48 : 40;
        var fill = '#EFECE3';
        var textColor = '#26292B';
        var subColor = '#5C6468';

        if (d.branch === 'taizu' && d.isEmperor) {
          fill = isSelected ? '#B83B3B' : '#C5A059';
          textColor = '#FAF8F2';
          subColor = 'rgba(250,248,242,0.9)';
        } else if (d.branch === 'taizong' && d.isEmperor) {
          fill = isSelected ? '#B83B3B' : '#3D5A58';
          textColor = '#FAF8F2';
          subColor = 'rgba(250,248,242,0.88)';
        } else if (isSelected) {
          fill = '#B83B3B';
          textColor = '#FAF8F2';
          subColor = 'rgba(250,248,242,0.88)';
        }

        el.append('rect')
          .attr('x', -w / 2).attr('y', -h / 2)
          .attr('width', w).attr('height', h)
          .attr('rx', d.isEmperor ? 9 : 6)
          .attr('fill', fill)
          .attr('stroke', isSelected ? '#26292B' : (d.isEmperor ? '#FAF8F2' : '#6E8B85'))
          .attr('stroke-width', isSelected ? 2.6 : 1.2)
          .attr('stroke-dasharray', d.isEmperor ? null : '3,2');

        el.append('text')
          .attr('y', -3)
          .attr('text-anchor', 'middle')
          .attr('fill', textColor)
          .attr('font-family', 'Noto Serif SC, serif')
          .attr('font-size', d.isEmperor ? '13.5px' : '12px')
          .attr('font-weight', '700')
          .text(d.name);

        el.append('text')
          .attr('y', 14)
          .attr('text-anchor', 'middle')
          .attr('fill', subColor)
          .attr('font-size', '10px')
          .text(d.label);
      });
    }

    /* --------------------------------------------------------------------
       模式二：核心人物关系网（D3 力导向图）
       -------------------------------------------------------------------- */
    function getFilteredNetworkData() {
      var SongData = global.SongData;
      var allPeople = SongData.NORTHERN_PEOPLE.concat(SongData.SOUTHERN_PEOPLE);
      var allRelations = SongData.NORTHERN_RELATIONS.concat(SongData.SOUTHERN_RELATIONS);

      var peopleById = {};
      allPeople.forEach(function (p) { peopleById[p.id] = p; });

      var filteredRelations = allRelations.filter(function (r) {
        if (state.emperorFilter === 'all') return true;
        return r.emperorIds && r.emperorIds.indexOf(state.emperorFilter) !== -1;
      });

      var filteredPeople = allPeople.filter(function (p) {
        var empOk = state.emperorFilter === 'all' || (p.emperorIds && p.emperorIds.indexOf(state.emperorFilter) !== -1);
        var roleOk = state.roleFilter === 'all' || p.role === state.roleFilter;
        return empOk && roleOk;
      });

      var validIds = {};
      filteredPeople.forEach(function (p) { validIds[p.id] = true; });

      var links = filteredRelations.filter(function (r) {
        return validIds[r.source] && validIds[r.target];
      }).map(function (r) {
        return {
          source: r.source,
          target: r.target,
          label: r.label,
          desc: r.desc
        };
      });

      var nodes = filteredPeople.map(function (p) {
        return Object.assign({}, p);
      });

      return { nodes: nodes, links: links, allRelations: allRelations, peopleById: peopleById };
    }

    function renderForceGraph() {
      var d3 = global.d3;
      var data = getFilteredNetworkData();
      var width = svgContainerEl.clientWidth || 820;
      var height = 540;

      if (!data.nodes.length) {
        svgContainerEl.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#5C6468;font-size:14px;">当前筛选条件下暂无对应人物节点，请切换筛选条件。</div>';
        return;
      }

      var svg = d3.select(svgContainerEl)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', '0 0 ' + width + ' ' + height)
        .style('cursor', 'grab');

      var g = svg.append('g');
      var zoom = d3.zoom()
        .scaleExtent([0.4, 3])
        .on('zoom', function (event) {
          g.attr('transform', event.transform);
        });
      svg.call(zoom);
      currentSvg = svg;
      currentZoom = zoom;

      // 点击画布空白处清除高亮
      svg.on('click', function (event) {
        if (event.target === svg.node()) {
          state.selectedPersonId = null;
          updateForceHighlight(nodeSel, linkSel, labelSel, data.links);
          renderInspector();
        }
      });

      var simulation = d3.forceSimulation(data.nodes)
        .force('link', d3.forceLink(data.links).id(function (d) { return d.id; }).distance(state.emperorFilter === 'all' ? 92 : 120))
        .force('charge', d3.forceManyBody().strength(state.emperorFilter === 'all' ? -240 : -380))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(function (d) { return d.role === 'emperor' ? 34 : 26; }));

      currentSimulation = simulation;

      var linkGroup = g.append('g').attr('class', 'force-links');
      var linkSel = linkGroup.selectAll('line')
        .data(data.links)
        .enter()
        .append('line')
        .attr('stroke', 'rgba(61, 90, 88, 0.35)')
        .attr('stroke-width', 1.6);

      var linkLabelSel = linkGroup.selectAll('text')
        .data(data.links)
        .enter()
        .append('text')
        .attr('font-size', '9.5px')
        .attr('fill', '#5C6468')
        .attr('text-anchor', 'middle')
        .text(function (d) { return state.emperorFilter === 'all' ? '' : d.label; });

      var nodeSel = g.append('g')
        .selectAll('g')
        .data(data.nodes)
        .enter()
        .append('g')
        .style('cursor', 'pointer')
        .call(d3.drag()
          .on('start', function (event, d) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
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
        )
        .on('click', function (event, d) {
          event.stopPropagation();
          state.selectedPersonId = d.id;
          updateForceHighlight(nodeSel, linkSel, linkLabelSel, data.links);
          renderInspector();
        })
        .on('mouseenter', function (event, d) {
          global.SongApp.showTooltip(
            event,
            '<strong>' + d.name + '</strong> · ' + d.title + '<br/>角色：' + d.roleLabel + '（' + d.years + '）<br/>' + d.bio
          );
        })
        .on('mousemove', function (event) { global.SongApp.moveTooltip(event); })
        .on('mouseleave', function () { global.SongApp.hideTooltip(); });

      nodeSel.append('circle')
        .attr('r', function (d) { return d.role === 'emperor' ? 19 : 14; })
        .attr('fill', function (d) { return ROLE_COLORS[d.role] || '#6E8B85'; })
        .attr('stroke', '#FAF8F2')
        .attr('stroke-width', 2);

      var labelSel = nodeSel.append('text')
        .attr('dy', function (d) { return d.role === 'emperor' ? 31 : 25; })
        .attr('text-anchor', 'middle')
        .attr('font-family', 'Noto Serif SC, serif')
        .attr('font-size', function (d) { return d.role === 'emperor' ? '12px' : '11px'; })
        .attr('font-weight', function (d) { return d.role === 'emperor' ? '700' : '600'; })
        .attr('fill', '#26292B')
        .text(function (d) { return d.name; });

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

      updateForceHighlight(nodeSel, linkSel, linkLabelSel, data.links);
    }

    function updateForceHighlight(nodeSel, linkSel, linkLabelSel, links) {
      var selected = state.selectedPersonId;
      if (!selected) {
        nodeSel.attr('opacity', 1);
        nodeSel.select('circle').attr('stroke', '#FAF8F2').attr('stroke-width', 2);
        linkSel.attr('stroke', 'rgba(61, 90, 88, 0.35)').attr('stroke-width', 1.6).attr('opacity', 1);
        linkLabelSel.text(function (d) { return state.emperorFilter === 'all' ? '' : d.label; });
        return;
      }

      var neighborSet = {};
      neighborSet[selected] = true;
      links.forEach(function (l) {
        var sid = typeof l.source === 'object' ? l.source.id : l.source;
        var tid = typeof l.target === 'object' ? l.target.id : l.target;
        if (sid === selected) neighborSet[tid] = true;
        if (tid === selected) neighborSet[sid] = true;
      });

      nodeSel.attr('opacity', function (d) { return neighborSet[d.id] ? 1 : 0.16; });
      nodeSel.select('circle')
        .attr('stroke', function (d) { return d.id === selected ? '#B83B3B' : '#FAF8F2'; })
        .attr('stroke-width', function (d) { return d.id === selected ? 3.5 : 2; });

      linkSel
        .attr('stroke', function (l) {
          var sid = typeof l.source === 'object' ? l.source.id : l.source;
          var tid = typeof l.target === 'object' ? l.target.id : l.target;
          return (sid === selected || tid === selected) ? '#B83B3B' : 'rgba(61,90,88,0.2)';
        })
        .attr('stroke-width', function (l) {
          var sid = typeof l.source === 'object' ? l.source.id : l.source;
          var tid = typeof l.target === 'object' ? l.target.id : l.target;
          return (sid === selected || tid === selected) ? 2.5 : 1;
        })
        .attr('opacity', function (l) {
          var sid = typeof l.source === 'object' ? l.source.id : l.source;
          var tid = typeof l.target === 'object' ? l.target.id : l.target;
          return (sid === selected || tid === selected) ? 1 : 0.1;
        });

      linkLabelSel.text(function (l) {
        var sid = typeof l.source === 'object' ? l.source.id : l.source;
        var tid = typeof l.target === 'object' ? l.target.id : l.target;
        return (sid === selected || tid === selected) ? l.label : '';
      });
    }

    /* --------------------------------------------------------------------
       右侧详情检查栏
       -------------------------------------------------------------------- */
    function renderInspector() {
      if (!inspectorEl) return;

      if (state.mode === 'tree') {
        var tree = global.SongData.SUCCESSION_TREE;
        var node = tree.nodes.find(function (n) { return n.id === state.selectedTreeNodeId; }) || tree.nodes[1];
        var relatedLinks = tree.links.filter(function (l) {
          return l.source === node.id || l.target === node.id;
        });
        var nodeMap = {};
        tree.nodes.forEach(function (n) { nodeMap[n.id] = n; });

        var branchBadge = node.branch.indexOf('taizu') === 0
          ? '<span class="inspector-role-badge" style="background:#C5A059;">太祖系（赵匡胤一脉）</span>'
          : (node.branch.indexOf('taizong') === 0
              ? '<span class="inspector-role-badge" style="background:#3D5A58;">太宗系（赵光义一脉）</span>'
              : '<span class="inspector-role-badge" style="background:#5C6468;">宗室祖先</span>');

        var linkListHtml = relatedLinks.map(function (l) {
          var peerId = l.source === node.id ? l.target : l.source;
          var peer = nodeMap[peerId];
          var dir = l.source === node.id ? '传位/后代 → ' : '承继/先祖 ← ';
          return (
            '<div class="relation-item" data-tree-peer="' + peer.id + '">' +
              '<div class="relation-head"><span>' + dir + peer.name + '</span><span class="relation-label">' + l.label + '</span></div>' +
              '<div class="relation-desc">' + peer.label + '</div>' +
            '</div>'
          );
        }).join('');

        var actionBtn = node.isEmperor && node.emperorId
          ? '<button type="button" class="btn-primary-song" style="width:100%;justify-content:center;margin-top:12px;" data-open-drawer="' + node.emperorId + '">查看「' + node.name + '」帝王速览</button>'
          : '';

        inspectorEl.innerHTML =
          branchBadge +
          '<h3 class="inspector-name">' + node.name + '</h3>' +
          '<div class="inspector-sub">' + node.label + '</div>' +
          '<p class="inspector-bio">' + node.desc + '</p>' +
          '<div class="sub-label">世系关联节点</div>' +
          linkListHtml +
          actionBtn;

        inspectorEl.querySelectorAll('[data-tree-peer]').forEach(function (item) {
          item.addEventListener('click', function () {
            state.selectedTreeNodeId = item.getAttribute('data-tree-peer');
            renderCanvas();
            renderInspector();
          });
        });

        var drawerBtn = inspectorEl.querySelector('[data-open-drawer]');
        if (drawerBtn && callbacks.onOpenDrawer) {
          drawerBtn.addEventListener('click', function () {
            callbacks.onOpenDrawer(drawerBtn.getAttribute('data-open-drawer'));
          });
        }
        return;
      }

      // 力导向人物关系侧栏
      var SongData = global.SongData;
      var allPeople = SongData.NORTHERN_PEOPLE.concat(SongData.SOUTHERN_PEOPLE);
      var allRelations = SongData.NORTHERN_RELATIONS.concat(SongData.SOUTHERN_RELATIONS);
      var peopleMap = {};
      allPeople.forEach(function (p) { peopleMap[p.id] = p; });

      var person = state.selectedPersonId ? peopleMap[state.selectedPersonId] : null;
      if (!person) {
        inspectorEl.innerHTML =
          '<span class="song-seal-outline">图谱交互导览</span>' +
          '<h3 style="margin:12px 0 8px;font-size:19px;">点击任意人物节点</h3>' +
          '<p style="font-size:13.5px;color:#5C6468;line-height:1.7;">点击左侧网络中任意人物节点，即可高亮其直接关联君臣/后妃/政敌，并在此查看生平与关系脉络（如「变法派 vs 保守派」「主战派 vs 主和派」「垂帘听政」）。</p>' +
          '<div class="sub-label" style="margin-top:16px;">代表人物速选</div>' +
          '<div class="tag-cloud">' +
            ['p-zhaokuangyin', 'p-wanganshi', 'p-simaguang', 'p-sushi', 'p-yuefei', 'p-qinhui', 'p-wentianxiang'].map(function (pid) {
              var p = peopleMap[pid];
              return p ? '<button type="button" class="quick-emperor-chip" data-pick-person="' + pid + '">' + p.name + '</button>' : '';
            }).join('') +
          '</div>';

        inspectorEl.querySelectorAll('[data-pick-person]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.selectedPersonId = btn.getAttribute('data-pick-person');
            renderCanvas();
            renderInspector();
          });
        });
        return;
      }

      var rels = allRelations.filter(function (r) {
        return r.source === person.id || r.target === person.id;
      });

      var relHtml = rels.map(function (r) {
        var peerId = r.source === person.id ? r.target : r.source;
        var peer = peopleMap[peerId];
        if (!peer) return '';
        return (
          '<div class="relation-item" data-jump-person="' + peer.id + '">' +
            '<div class="relation-head"><span>' + peer.name + '（' + peer.title + '）</span><span class="relation-label">' + r.label + '</span></div>' +
            '<div class="relation-desc">' + r.desc + '</div>' +
          '</div>'
        );
      }).join('');

      var empDrawerBtn = person.emperorRef
        ? '<button type="button" class="btn-primary-song" style="width:100%;justify-content:center;margin-top:12px;" data-open-drawer="' + person.emperorRef + '">打开「' + person.title + '」帝王档案</button>'
        : '';

      inspectorEl.innerHTML =
        '<span class="inspector-role-badge" style="background:' + (ROLE_COLORS[person.role] || '#6E8B85') + ';">' + person.roleLabel + '</span>' +
        '<h3 class="inspector-name">' + person.name + '</h3>' +
        '<div class="inspector-sub">' + person.title + ' · ' + person.years + '</div>' +
        '<p class="inspector-bio">' + person.bio + '</p>' +
        '<div class="sub-label">直接关联人物（' + rels.length + ' 组）</div>' +
        (relHtml || '<p style="font-size:12.5px;color:#5C6468;">暂无直接连线</p>') +
        empDrawerBtn;

      inspectorEl.querySelectorAll('[data-jump-person]').forEach(function (item) {
        item.addEventListener('click', function () {
          var nextId = item.getAttribute('data-jump-person');
          // 若当前按朝代过滤且对方不在过滤中，切回全部或保持提示
          state.selectedPersonId = nextId;
          if (state.emperorFilter !== 'all') {
            var targetPerson = peopleMap[nextId];
            if (targetPerson && targetPerson.emperorIds.indexOf(state.emperorFilter) === -1) {
              state.emperorFilter = 'all';
              renderAll();
              return;
            }
          }
          renderCanvas();
          renderInspector();
        });
      });

      var dBtn = inspectorEl.querySelector('[data-open-drawer]');
      if (dBtn && callbacks.onOpenDrawer) {
        dBtn.addEventListener('click', function () {
          callbacks.onOpenDrawer(dBtn.getAttribute('data-open-drawer'));
        });
      }
    }

    function debounce(fn, wait) {
      var timer;
      return function () {
        clearTimeout(timer);
        timer = setTimeout(fn, wait);
      };
    }

    return {
      init: init,
      focusEmperorInForce: focusEmperorInForce,
      focusEmperorInTree: focusEmperorInTree
    };
  })();
})(window);
