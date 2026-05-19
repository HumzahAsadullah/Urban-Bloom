/* ==========================================
   URBAN BLOOM - DASHBOARD PAGE JS (jQuery)
   ========================================== */

$(document).ready(function () {

  // ---- AUTH GATE ----
  if (!window.isLoggedIn()) {
    $('#authGate').show();
    $('#dashContent').hide();
    return;
  }
  $('#authGate').hide();
  $('#dashContent').show();

  // ---- USER INFO ----
  var user = window.getCurrentUser();
  var initials = 'UB';
  if (user.fullName) {
    var parts = user.fullName.split(' ');
    initials = parts.map(function (p) { return p.charAt(0); }).join('').toUpperCase().substring(0, 2);
  }
  $('#dashAvatar').text(initials);
  $('#dashUserName').text(user.fullName || 'Gardener');
  $('#dashUserEmail').text(user.email || '');

  // ---- PLAN BADGE on user name ----
  var currentPlan = localStorage.getItem('plantora-plan') || 'free';
  if (currentPlan === 'ultimate') {
    $('#dashUserName').addClass('plan-ultimate');
    $('#dashUserName').after('<span class="plan-badge-label ultimate-label"><i class="fas fa-gem"></i> Ultimate</span>');
  } else if (currentPlan === 'pro') {
    $('#dashUserName').addClass('plan-pro');
    $('#dashUserName').after('<span class="plan-badge-label pro-label"><i class="fas fa-crown"></i> Pro</span>');
  }

  // ---- STATS ----
  var wallet = window.getWallet();
  var savedFlowers = JSON.parse(localStorage.getItem('plantora-saved-flowers') || '[]');
  var savedSeeds = JSON.parse(localStorage.getItem('plantora-saved-seeds') || '[]');
  var tasks = JSON.parse(localStorage.getItem('plantora-tasks') || '[]');
  var completedTasks = tasks.filter(function (t) { return t.done; }).length;

  $('#statCoins').text(wallet.coins || 0);
  $('#statPlants').text(savedFlowers.length + savedSeeds.length);
  $('#statTasks').text(completedTasks);

  // ---- TABS ----
  $(document).on('click', '.dash-tab', function () {
    var target = $(this).data('tab');
    $('.dash-tab').removeClass('active');
    $(this).addClass('active');
    $('.dash-tab-panel').removeClass('active');
    $('#panel-' + target).addClass('active');
  });

  // ---- MY GARDEN ----
  function renderGarden() {
    renderGardenSection('#flowersList', savedFlowers, 'flower');
    renderGardenSection('#seedsList', savedSeeds, 'seed');
    renderGardenSection('#plantsList',
      JSON.parse(localStorage.getItem('plantora-saved-plants') || '[]'), 'plant');
  }

  function renderGardenSection(selector, items, type) {
    var $el = $(selector);
    $el.empty();
    if (items.length === 0) {
      $el.html('<div class="garden-empty"><i class="fas fa-' +
        (type === 'flower' ? 'spa' : type === 'seed' ? 'seedling' : 'leaf') +
        '"></i><p>No saved ' + type + 's yet. Use the Services page to save them!</p></div>');
      return;
    }
    $.each(items, function (_, item) {
      var card = $(
        '<div class="garden-card fade-in visible">' +
          '<div class="garden-card-img"><img src="' + (item.img || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=200&fit=crop') + '" alt="' + (item.name || type) + '"></div>' +
          '<div class="garden-card-body">' +
            '<h4>' + (item.name || 'Unknown ' + type) + '</h4>' +
            '<p>' + (item.desc || 'Saved from Plant Checker') + '</p>' +
            '<div class="garden-card-tags">' +
              '<span class="garden-tag"><i class="fas fa-tint"></i> ' + (item.water || 'Moderate') + '</span>' +
              '<span class="garden-tag"><i class="fas fa-sun"></i> ' + (item.sun || 'Indirect') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
      $el.append(card);
    });
  }
  renderGarden();



  // ---- TASKS ----
  var defaultTasks = [
    { id: 1, title: 'Water Your Plants', desc: 'Check soil moisture and water if needed', icon: 'fa-tint', done: false },
    { id: 2, title: 'Apply Fertilizer', desc: 'Monthly fertilizer for growing plants', icon: 'fa-flask', done: false },
    { id: 3, title: 'Check Sunlight', desc: 'Rotate plants for even sunlight exposure', icon: 'fa-sun', done: false },
    { id: 4, title: 'Harvest Check', desc: 'Inspect fruits and vegetables for harvest readiness', icon: 'fa-apple-alt', done: false },
    { id: 5, title: 'Prune Dead Leaves', desc: 'Remove yellow or dead foliage', icon: 'fa-cut', done: false },
    { id: 6, title: 'Pest Inspection', desc: 'Look under leaves for pest signs', icon: 'fa-bug', done: false }
  ];

  if (tasks.length === 0) {
    tasks = defaultTasks;
    localStorage.setItem('plantora-tasks', JSON.stringify(tasks));
  }

  function renderTasks() {
    var $grid = $('#tasksGrid');
    $grid.empty();
    $.each(tasks, function (i, task) {
      var card = $(
        '<div class="task-card' + (task.done ? ' completed' : '') + '" data-idx="' + i + '">' +
          '<div class="task-check"><i class="fas fa-check"></i></div>' +
          '<div class="task-info">' +
            '<h4><i class="fas ' + task.icon + '"></i> ' + task.title + '</h4>' +
            '<p>' + task.desc + '</p>' +
          '</div>' +
          '<div class="task-reward"><i class="fas fa-coins"></i> +0.5</div>' +
        '</div>'
      );
      $grid.append(card);
    });
  }
  renderTasks();

  $(document).on('click', '.task-check', function () {
    var idx = $(this).closest('.task-card').data('idx');
    if (tasks[idx].done) return;
    tasks[idx].done = true;
    localStorage.setItem('plantora-tasks', JSON.stringify(tasks));

    // Reward 0.5 coins
    var w = window.getWallet();
    w.coins = (w.coins || 0) + 0.5;
    w.history = w.history || [];
    w.history.push({ type: 'Task: ' + tasks[idx].title, amount: '+0.5 coins', date: new Date().toLocaleDateString() });
    window.saveWallet(w);

    renderTasks();
    $('#statCoins').text(w.coins);
    $('#statTasks').text(tasks.filter(function (t) { return t.done; }).length);
    showToast('Task completed! +0.5 coins earned 🪙');
  });

  // ---- ANALYTICS (Canvas Charts) ----
  function drawBarChart(canvasId, labels, data, color) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var w = canvas.width = canvas.parentElement.offsetWidth;
    var h = canvas.height = 200;
    ctx.clearRect(0, 0, w, h);

    var max = Math.max.apply(null, data) || 1;
    var barW = (w - 60) / data.length - 12;
    var startX = 40;

    // Grid lines
    ctx.strokeStyle = 'rgba(153,173,122,0.15)';
    ctx.lineWidth = 1;
    for (var g = 0; g < 5; g++) {
      var gy = h - 30 - (g / 4) * (h - 50);
      ctx.beginPath(); ctx.moveTo(startX, gy); ctx.lineTo(w - 10, gy); ctx.stroke();
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-light');
      ctx.font = '10px Inter';
      ctx.fillText(Math.round(max * g / 4), 5, gy + 4);
    }

    // Bars
    $.each(data, function (i, val) {
      var barH = (val / max) * (h - 60);
      var x = startX + i * (barW + 12);
      var y = h - 30 - barH;

      var gradient = ctx.createLinearGradient(x, y, x, h - 30);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(153,173,122,0.3)');
      ctx.fillStyle = gradient;

      ctx.beginPath();
      ctx.moveTo(x + 6, y);
      ctx.lineTo(x + barW - 6, y);
      ctx.quadraticCurveTo(x + barW, y, x + barW, y + 6);
      ctx.lineTo(x + barW, h - 30);
      ctx.lineTo(x, h - 30);
      ctx.lineTo(x, y + 6);
      ctx.quadraticCurveTo(x, y, x + 6, y);
      ctx.fill();

      // Labels
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-light');
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x + barW / 2, h - 12);
    });
  }

  function drawLineChart(canvasId, labels, data, color) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var w = canvas.width = canvas.parentElement.offsetWidth;
    var h = canvas.height = 200;
    ctx.clearRect(0, 0, w, h);

    var max = Math.max.apply(null, data) || 1;
    var startX = 40;
    var endX = w - 20;
    var stepX = (endX - startX) / (data.length - 1 || 1);

    // Grid
    ctx.strokeStyle = 'rgba(153,173,122,0.15)';
    ctx.lineWidth = 1;
    for (var g = 0; g < 5; g++) {
      var gy = h - 30 - (g / 4) * (h - 50);
      ctx.beginPath(); ctx.moveTo(startX, gy); ctx.lineTo(endX, gy); ctx.stroke();
    }

    // Area fill
    ctx.beginPath();
    $.each(data, function (i, val) {
      var x = startX + i * stepX;
      var y = h - 30 - (val / max) * (h - 60);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.lineTo(startX + (data.length - 1) * stepX, h - 30);
    ctx.lineTo(startX, h - 30);
    ctx.closePath();
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, color.replace(')', ',0.25)').replace('rgb', 'rgba'));
    grad.addColorStop(1, 'rgba(153,173,122,0.02)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    $.each(data, function (i, val) {
      var x = startX + i * stepX;
      var y = h - 30 - (val / max) * (h - 60);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Dots + labels
    $.each(data, function (i, val) {
      var x = startX + i * stepX;
      var y = h - 30 - (val / max) * (h - 60);
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-light');
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x, h - 12);
    });
  }

  // Draw charts after tab switch
  function drawCharts() {
    drawBarChart('chartGrowth', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [3, 5, 4, 7, 6, 8, 9], '#FFB347');
    drawLineChart('chartCoins', ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], [1, 2.5, 3, 2, 4.5, 5], 'rgb(153,173,122)');
    drawBarChart('chartWater', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [2, 3, 1, 4, 3, 5, 4], '#AAFFC7');
  }

  $(document).on('click', '.dash-tab[data-tab="analytics"]', function () {
    setTimeout(drawCharts, 100);
  });

  // ---- WEATHER ALERTS ----
  // Already static in HTML, animated via CSS

  // ---- LOGOUT ----
  $(document).on('click', '#logoutBtn', function () {
    localStorage.removeItem('plantora-session');
    localStorage.removeItem('plantora-current-user');
    showToast('Logged out successfully! 👋');
    setTimeout(function () { window.location.href = 'login.html'; }, 1000);
  });

  // ---- RESET TASKS (daily simulation) ----
  $(document).on('click', '#resetTasks', function () {
    $.each(tasks, function (i) { tasks[i].done = false; });
    localStorage.setItem('plantora-tasks', JSON.stringify(tasks));
    renderTasks();
    $('#statTasks').text(0);
    showToast('Tasks reset for today! 🌅');
  });

});
