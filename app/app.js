// DealHound — search, filter, sort and verdict logic. No network: the
// deals come from deals.js, which ships with the site.
(function () {
  'use strict';

  var deals = window.DEALS || [];
  var CHECKED = '27 Nov 2026, 13:22 WIB';

  var q = document.getElementById('q');
  var categorySel = document.getElementById('category');
  var storeSel = document.getElementById('store');
  var minOffSel = document.getElementById('minoff');
  var sortSel = document.getElementById('sort');
  var chipsBox = document.getElementById('chips');
  var grid = document.getElementById('grid');
  var emptyMsg = document.getElementById('empty');
  var resultLine = document.getElementById('result-line');

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function money(n) {
    return n % 1 === 0 ? '$' + n : '$' + n.toFixed(2);
  }

  function pct(d) {
    return Math.round((1 - d.sale / d.usual) * 100);
  }

  function verdict(d) {
    var p = pct(d);
    if (p >= 30 || d.atl) return { key: 'real', label: 'REAL DEAL' };
    if (p >= 15) return { key: 'good', label: 'GOOD DEAL' };
    return { key: 'mild', label: 'SMALL CUT' };
  }

  function save(d) {
    return d.usual - d.sale;
  }

  // Header stats: how many real deals, and the biggest dollar saving.
  var realCount = deals.filter(function (d) { return verdict(d).key === 'real'; }).length;
  var biggest = deals.reduce(function (m, d) { return Math.max(m, save(d)); }, 0);
  document.getElementById('stat-real').textContent = realCount + ' of ' + deals.length;
  document.getElementById('stat-save').textContent = money(biggest);

  // Category list + quick chips, built from the deals themselves.
  var categories = [];
  deals.forEach(function (d) {
    if (categories.indexOf(d.category) === -1) categories.push(d.category);
  });
  categories.sort();
  categories.forEach(function (c) {
    var opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    categorySel.appendChild(opt);
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = c;
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('click', function () {
      var on = chip.getAttribute('aria-pressed') === 'true';
      chipsBox.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      if (on) {
        categorySel.value = '';
      } else {
        chip.setAttribute('aria-pressed', 'true');
        categorySel.value = c;
      }
      render();
    });
    chipsBox.appendChild(chip);
  });

  function card(d) {
    var v = verdict(d);
    var p = pct(d);
    var el = document.createElement('article');
    el.className = 'card';
    el.innerHTML =
      '<p class="meta"><span>' + esc(d.category) + '</span><span>' + esc(d.store) + '</span></p>' +
      '<h2>' + esc(d.name) + '</h2>' +
      '<p class="tags"><span class="badge ' + v.key + '">' + v.label + '</span>' +
      (d.atl ? '<span class="low">Lowest price yet</span>' : '') + '</p>' +
      '<p class="price"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">−' + p + '%</span></p>' +
      '<p class="save">You save ' + money(save(d)) + ' (' + p + '% off the usual ' + money(d.usual) + ')</p>' +
      (d.note ? '<p class="note">' + esc(d.note) + '</p>' : '') +
      '<p class="spacer"></p>' +
      '<a class="visit" href="' + esc(d.url) + '" target="_blank" rel="noopener">View deal at ' + esc(d.store) + ' &rarr;</a>' +
      '<p class="checked">Checked ' + CHECKED + ' &middot; Source: ' + esc(d.source) + '</p>';
    return el;
  }

  function render() {
    var needle = q.value.trim().toLowerCase();
    var cat = categorySel.value;
    var store = storeSel.value;
    var minOff = parseInt(minOffSel.value, 10) || 0;
    var sort = sortSel.value;

    var list = deals.filter(function (d) {
      if (cat && d.category !== cat) return false;
      if (store && d.store !== store) return false;
      if (pct(d) < minOff) return false;
      if (needle) {
        var hay = (d.name + ' ' + d.store + ' ' + d.category).toLowerCase();
        if (hay.indexOf(needle) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (sort === 'save') return save(b) - save(a);
      if (sort === 'price') return a.sale - b.sale;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return pct(b) - pct(a);
    });

    grid.innerHTML = '';
    list.forEach(function (d) { grid.appendChild(card(d)); });
    emptyMsg.hidden = list.length > 0;
    resultLine.textContent = 'Showing ' + list.length + ' of ' + deals.length +
      ' deals' + (list.length !== deals.length ? ' — clear a filter to see them all.' : '.');
  }

  [q, categorySel, storeSel, minOffSel, sortSel].forEach(function (el) {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  render();
})();
