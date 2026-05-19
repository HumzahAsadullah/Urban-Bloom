/* ==========================================
   URBAN BLOOM - Shared JavaScript (jQuery)
   ========================================== */

$(document).ready(function() {

  // ---- LOADING SCREEN ----
  $(window).on('load', function() {
    setTimeout(function() {
      $('.loading-screen').addClass('hidden');
    }, 800);
  });
  // Fallback
  setTimeout(function() { $('.loading-screen').addClass('hidden'); }, 2500);



  // ---- NAVBAR SCROLL ----
  $(window).on('scroll', function() {
    if ($(this).scrollTop() > 60) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }
  });

  // ---- HAMBURGER MENU ----
  $(document).on('click', '.hamburger', function() {
    $(this).toggleClass('active');
    $('.mobile-nav').toggleClass('open');
    $('.mobile-overlay').toggleClass('show');
    if ($('.mobile-nav').hasClass('open')) {
      $('.mobile-overlay').show();
    }
  });

  $(document).on('click', '.mobile-overlay', function() {
    $('.hamburger').removeClass('active');
    $('.mobile-nav').removeClass('open');
    $(this).removeClass('show');
    setTimeout(function() { $('.mobile-overlay').hide(); }, 300);
  });



  // ---- SHOP MEGA MENU (injected on all pages) ----
  var $shopLink = $('.nav-links a[href="shop.html"]');
  if ($shopLink.length) {
    var shopText = $shopLink.html();
    $shopLink.wrap('<div class="nav-shop-wrap"></div>');
    $shopLink.html(shopText + ' <i class="fas fa-chevron-down"></i>');
    $shopLink.after(
      '<div class="shop-mega-menu">' +
        '<div class="mega-menu-grid">' +
          '<a class="mega-menu-item" href="shop.html?category=fruits">' +
            '<div class="mega-item-icon fruits"><i class="fas fa-apple-alt"></i></div>' +
            '<div class="mega-item-text"><h5>Fruits</h5><span>Fresh fruit plants & seeds</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=vegetables">' +
            '<div class="mega-item-icon vegetables"><i class="fas fa-carrot"></i></div>' +
            '<div class="mega-item-text"><h5>Vegetables</h5><span>Organic veggie seeds</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=fertilizers">' +
            '<div class="mega-item-icon soil"><i class="fas fa-mountain"></i></div>' +
            '<div class="mega-item-text"><h5>Soil & Fertilizer</h5><span>Compost & nutrients</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=equipment">' +
            '<div class="mega-item-icon tools"><i class="fas fa-tools"></i></div>' +
            '<div class="mega-item-text"><h5>Tools</h5><span>Gardening equipment</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=pots">' +
            '<div class="mega-item-icon pots"><i class="fas fa-seedling"></i></div>' +
            '<div class="mega-item-text"><h5>Pots</h5><span>Ceramic & terracotta</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=accessories">' +
            '<div class="mega-item-icon" style="background:rgba(168,85,247,0.1);color:#A855F7;"><i class="fas fa-gem"></i></div>' +
            '<div class="mega-item-text"><h5>Accessories</h5><span>Decor, pebbles & more</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html?category=books">' +
            '<div class="mega-item-icon" style="background:rgba(59,130,246,0.1);color:#3B82F6;"><i class="fas fa-book"></i></div>' +
            '<div class="mega-item-text"><h5>Books</h5><span>Guides, journals & more</span></div>' +
          '</a>' +
          '<a class="mega-menu-item" href="shop.html">' +
            '<div class="mega-item-icon" style="background:rgba(var(--primary-rgb),0.08);color:var(--primary);"><i class="fas fa-th-large"></i></div>' +
            '<div class="mega-item-text"><h5>All Products</h5><span>Browse everything</span></div>' +
          '</a>' +
        '</div>' +
        '<div class="mega-menu-footer">' +
          '<a href="shop.html"><i class="fas fa-store"></i> View Full Shop</a>' +
          '<a href="shop.html#tips" class="tips-link-nav"><i class="fas fa-lightbulb"></i> Read Tips</a>' +
        '</div>' +
      '</div>'
    );
  }

  // Mobile shop submenu
  var $mobileShopLink = $('.mobile-nav a[href="shop.html"]');
  if ($mobileShopLink.length) {
    $mobileShopLink.addClass('mobile-shop-toggle');
    $mobileShopLink.append('<i class="fas fa-chevron-down mobile-chevron"></i>');
    $mobileShopLink.after(
      '<div class="mobile-shop-sub">' +
        '<a href="shop.html?category=fruits"><i class="fas fa-apple-alt"></i> Fruits</a>' +
        '<a href="shop.html?category=vegetables"><i class="fas fa-carrot"></i> Vegetables</a>' +
        '<a href="shop.html?category=fertilizers"><i class="fas fa-mountain"></i> Soil & Fertilizer</a>' +
        '<a href="shop.html?category=equipment"><i class="fas fa-tools"></i> Tools</a>' +
        '<a href="shop.html?category=pots"><i class="fas fa-seedling"></i> Pots</a>' +
        '<a href="shop.html?category=accessories"><i class="fas fa-gem"></i> Accessories</a>' +
        '<a href="shop.html?category=books"><i class="fas fa-book"></i> Books</a>' +
      '</div>'
    );

    $(document).on('click', '.mobile-shop-toggle', function(e) {
      e.preventDefault();
      $(this).toggleClass('open');
      $(this).next('.mobile-shop-sub').toggleClass('open');
    });
  }

  // ---- FADE IN ON SCROLL ----
  function checkFadeIn() {
    $('.fade-in').each(function() {
      var top = $(this).offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();
      if (windowBottom > top + 60) {
        $(this).addClass('visible');
      }
    });
  }
  $(window).on('scroll', checkFadeIn);
  checkFadeIn();

  // ---- CART BADGE ----
  function updateCartBadge() {
    var cart = JSON.parse(localStorage.getItem('plantora-cart') || '[]');
    var count = 0;
    $.each(cart, function(_, item) { count += item.qty || 1; });
    if (count > 0) {
      $('.cart-badge').text(count).show();
    } else {
      $('.cart-badge').hide();
    }
  }
  updateCartBadge();

  // ---- CHATBOT ----
  $(document).on('click', '.chatbot-toggle', function() {
    $('.chatbot-window').toggleClass('open');
  });

  $(document).on('click', '.chatbot-minimize', function() {
    $('.chatbot-window').removeClass('open');
  });

  var botResponses = {
    'hello': 'Hello! 🌿 Welcome to Urban Bloom. How can I help you today?',
    'hi': 'Hi there! 🌱 Ask me about plants, watering tips, or gardening!',
    'water': 'Most indoor plants need watering every 7-10 days. Check soil moisture before watering! 💧',
    'sunlight': 'Most plants need 6-8 hours of indirect sunlight. Succulents love direct sun! ☀️',
    'fertilizer': 'Use organic fertilizer every 2-4 weeks during growing season. Compost is great! 🌿',
    'plant': 'Looking for a plant? Check our shop for indoor, outdoor, tropical & flower plants! 🪴',
    'seed': 'We have vegetable, fruit & flower seeds. Visit the Seeds section in our shop! 🌱',
    'weather': 'For summer: choose heat-resistant plants. For winter: go for cold-hardy varieties! 🌡️',
    'disease': 'Yellow leaves? Could be overwatering. Brown tips? Low humidity. Try our Plant Health Checker! 🔬',
    'pot': 'Choose pots with drainage holes. Terra cotta is great for beginners! 🏺',
    'help': 'I can help with: 🌱 Plant care, 💧 Watering tips, ☀️ Sunlight needs, 🧪 Fertilizer advice, 🌡️ Weather tips',
    'default': 'That\'s interesting! 🌿 Try asking about watering, sunlight, fertilizers, or plant care tips.'
  };

  function getBotResponse(msg) {
    msg = msg.toLowerCase();
    for (var key in botResponses) {
      if (msg.indexOf(key) !== -1 && key !== 'default') {
        return botResponses[key];
      }
    }
    return botResponses['default'];
  }

  $(document).on('click', '.chat-send', function() { sendChatMessage(); });
  $(document).on('keypress', '.chat-input', function(e) {
    if (e.which === 13) sendChatMessage();
  });

  function sendChatMessage() {
    var input = $('.chat-input');
    var msg = input.val().trim();
    if (!msg) return;

    $('.chatbot-messages').append('<div class="chat-msg user">' + msg + '</div>');
    input.val('');
    $('.chatbot-messages').scrollTop($('.chatbot-messages')[0].scrollHeight);
    
    $('.chat-typing').addClass('show');

    setTimeout(function() {
      $('.chat-typing').removeClass('show');
      var response = getBotResponse(msg);
      $('.chatbot-messages').append('<div class="chat-msg bot">' + response + '</div>');
      $('.chatbot-messages').scrollTop($('.chatbot-messages')[0].scrollHeight);
    }, 1200);
  }

  // ---- WISHLIST FUNCTIONS ----
  window.getWishlist = function () {
    return JSON.parse(localStorage.getItem('plantora-wishlist') || '[]');
  };

  window.toggleWishlist = function (product) {
    var list = window.getWishlist();
    var idx = -1;
    $.each(list, function (i, item) {
      if (item.name === product.name) { idx = i; return false; }
    });
    if (idx !== -1) {
      list.splice(idx, 1);
      localStorage.setItem('plantora-wishlist', JSON.stringify(list));
      updateWishlistBadge();
      return false; // removed
    } else {
      product.dateAdded = new Date().toLocaleDateString();
      list.push(product);
      localStorage.setItem('plantora-wishlist', JSON.stringify(list));
      updateWishlistBadge();
      return true; // added
    }
  };

  window.isInWishlist = function (name) {
    var list = window.getWishlist();
    var found = false;
    $.each(list, function (_, item) {
      if (item.name === name) { found = true; return false; }
    });
    return found;
  };

  function updateWishlistBadge() {
    var list = window.getWishlist();
    var $badge = $('.wishlist-badge');
    if (list.length > 0) {
      $badge.text(list.length).show();
    } else {
      $badge.hide();
    }
  }
  updateWishlistBadge();

  // ---- ADD TO CART FUNCTION ----
  window.addToCart = function(product) {
    var cart = JSON.parse(localStorage.getItem('plantora-cart') || '[]');
    var exists = false;
    $.each(cart, function(i, item) {
      if (item.name === product.name) {
        cart[i].qty = (cart[i].qty || 1) + 1;
        exists = true;
        return false;
      }
    });
    if (!exists) {
      product.qty = 1;
      cart.push(product);
    }
    localStorage.setItem('plantora-cart', JSON.stringify(cart));
    updateCartBadge();
    showToast('Added to cart! 🛒');
  };

  // ---- TOAST ----
  window.showToast = function(msg) {
    var toast = $('<div class="toast-msg"></div>').text(msg);
    toast.css({
      position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%)',
      background: '#FFB347', color: '#fff',
      padding: '12px 28px', borderRadius: '50px', fontSize: '0.9rem',
      fontFamily: "'Poppins', sans-serif", fontWeight: '500', zIndex: 99998,
      boxShadow: '0 6px 25px rgba(255,179,71,0.35)', opacity: 0
    });
    $('body').append(toast);
    toast.animate({ opacity: 1, bottom: '120px' }, 300);
    setTimeout(function() {
      toast.animate({ opacity: 0, bottom: '140px' }, 300, function() { toast.remove(); });
    }, 2500);
  };

  // ---- CONFETTI ----
  window.launchConfetti = function() {
    var container = $('<div class="confetti-container"></div>');
    $('body').append(container);
    var colors = ['#FFB347', '#AAFFC7', '#EEEEEE', '#FF8C42', '#77DD77', '#AEC6CF'];
    for (var i = 0; i < 60; i++) {
      var piece = $('<div class="confetti-piece"></div>');
      piece.css({
        left: Math.random() * 100 + '%',
        background: colors[Math.floor(Math.random() * colors.length)],
        width: (Math.random() * 8 + 5) + 'px',
        height: (Math.random() * 8 + 5) + 'px',
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        animationDuration: (Math.random() * 2 + 2) + 's',
        animationDelay: (Math.random() * 1) + 's'
      });
      container.append(piece);
    }
    setTimeout(function() { container.remove(); }, 5000);
  };

  // ---- COIN HELPERS (wallet removed, coins still used for tasks/rewards) ----
  window.getWallet = function() {
    return JSON.parse(localStorage.getItem('plantora-wallet') || '{"coins":2}');
  };

  window.saveWallet = function(wallet) {
    localStorage.setItem('plantora-wallet', JSON.stringify(wallet));
  };

  // ---- AUTH CHECK ----
  window.isLoggedIn = function() {
    return localStorage.getItem('plantora-session') === 'true';
  };

  window.getCurrentUser = function() {
    return JSON.parse(localStorage.getItem('plantora-current-user') || '{}');
  };

  // ============================================
  //  SEARCH OVERLAY
  // ============================================
  // Inject search overlay HTML into body
  if (!$('.search-overlay').length) {
    $('body').append(
      '<div class="search-overlay" id="searchOverlay">' +
        '<div class="search-overlay-box">' +
          '<button class="search-close" id="searchClose"><i class="fas fa-times"></i></button>' +
          '<div class="search-input-wrap">' +
            '<i class="fas fa-search"></i>' +
            '<input type="text" id="globalSearchInput" placeholder="Search plants, tutorials, pages..." autofocus>' +
          '</div>' +
          '<div class="search-hint"><kbd>ESC</kbd> to close \u00A0\u00B7\u00A0 Type to search instantly</div>' +
          '<div class="search-results" id="globalSearchResults"></div>' +
        '</div>' +
      '</div>'
    );
  }

  // Searchable data
  var searchData = [
    // Pages
    { title:'Home', desc:'Homepage', icon:'fa-home', type:'page', url:'index.html' },
    { title:'About Us', desc:'Our story & team', icon:'fa-info-circle', type:'page', url:'about.html' },
    { title:'Services', desc:'Plant checker, seed analyzer', icon:'fa-concierge-bell', type:'page', url:'services.html' },
    { title:'Shop', desc:'Browse plants & products', icon:'fa-store', type:'page', url:'shop.html' },
    { title:'Tutorials', desc:'Video gardening lessons', icon:'fa-play-circle', type:'page', url:'tutorials.html' },
    { title:'Portfolio', desc:'Gallery & transformations', icon:'fa-images', type:'page', url:'portfolio.html' },
    { title:'Pricing', desc:'Plans & coin info', icon:'fa-tags', type:'page', url:'pricing.html' },
    { title:'Contact', desc:'Get in touch', icon:'fa-envelope', type:'page', url:'contact.html' },
    { title:'Dashboard', desc:'My garden & wallet', icon:'fa-tachometer-alt', type:'page', url:'dashboard.html' },
    { title:'Wishlist', desc:'Saved favorites', icon:'fa-heart', type:'page', url:'wishlist.html' },
    { title:'Cart', desc:'Shopping cart', icon:'fa-shopping-cart', type:'page', url:'cart.html' },
    // Products
    { title:'Monstera Deliciosa', desc:'Indoor plant · PKR 2,500', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=80&h=80&fit=crop' },
    { title:'Snake Plant', desc:'Indoor · PKR 1,500', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1572688484438-313a56e6a49e?w=80&h=80&fit=crop' },
    { title:'Fiddle Leaf Fig', desc:'Indoor · PKR 4,500', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1545241047-6083a3684587?w=80&h=80&fit=crop' },
    { title:'Peace Lily', desc:'Indoor · PKR 1,800', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1616694547580-6c459b3503c6?w=80&h=80&fit=crop' },
    { title:'Rose Bush', desc:'Outdoor · PKR 1,200', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=80&h=80&fit=crop' },
    { title:'Garden Tool Kit', desc:'Equipment · PKR 2,800', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=80&h=80&fit=crop' },
    { title:'Ceramic Planter Set', desc:'Equipment · PKR 3,200', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=80&h=80&fit=crop' },
    { title:'Organic Compost', desc:'Fertilizer · PKR 950', icon:'', type:'product', url:'shop.html', img:'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=80&h=80&fit=crop' },
    // Services
    { title:'Plant Health Checker', desc:'AI-powered plant diagnosis', icon:'fa-heartbeat', type:'service', url:'services.html#plantChecker' },
    { title:'Seed Analyzer', desc:'Identify seeds & growing tips', icon:'fa-seedling', type:'service', url:'services.html#seedChecker' },
    { title:'Weather Plant Guide', desc:'Plants by climate', icon:'fa-cloud-sun', type:'service', url:'services.html#weatherPlants' }
  ];

  // Open search
  $(document).on('click', '.nav-action-btn[title="Search"]', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('#searchOverlay').addClass('open');
    setTimeout(function () { $('#globalSearchInput').val('').focus(); }, 150);
  });

  // Close search — use delegated events for dynamically injected elements
  $(document).on('click', '#searchClose', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('#searchOverlay').removeClass('open');
  });
  $(document).on('click', '#searchOverlay', function (e) {
    if ($(e.target).attr('id') === 'searchOverlay') {
      $('#searchOverlay').removeClass('open');
    }
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('#searchOverlay').hasClass('open')) {
        $('#searchOverlay').removeClass('open');
      }
      if ($('#notifPanel').hasClass('open')) {
        $('#notifPanel').removeClass('open');
      }
    }
    // Ctrl/Cmd + K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      $('#searchOverlay').addClass('open');
      setTimeout(function () { $('#globalSearchInput').val('').focus(); }, 150);
    }
  });

  // Live search
  $(document).on('input', '#globalSearchInput', function () {
    var q = $(this).val().toLowerCase().trim();
    var $results = $('#globalSearchResults');
    $results.empty();

    if (!q) return;

    var matches = { page: [], product: [], service: [] };
    $.each(searchData, function (_, item) {
      if (item.title.toLowerCase().indexOf(q) !== -1 || item.desc.toLowerCase().indexOf(q) !== -1) {
        matches[item.type].push(item);
      }
    });

    var total = matches.page.length + matches.product.length + matches.service.length;
    if (total === 0) {
      $results.html('<div class="search-no-results"><i class="fas fa-search"></i><p>No results for "<strong>' + q + '</strong>"</p></div>');
      return;
    }

    function renderGroup(label, items) {
      if (!items.length) return;
      $results.append('<div class="search-category-label">' + label + '</div>');
      $.each(items, function (_, item) {
        var iconHtml = item.img
          ? '<div class="search-item-icon"><img src="' + item.img + '" alt=""></div>'
          : '<div class="search-item-icon"><i class="fas ' + item.icon + '"></i></div>';

        $results.append(
          '<div class="search-item" data-url="' + item.url + '">' +
            iconHtml +
            '<div class="search-item-info"><h5>' + item.title + '</h5><span>' + item.desc + '</span></div>' +
            '<i class="fas fa-arrow-right search-item-arrow"></i>' +
          '</div>'
        );
      });
    }

    renderGroup('Pages', matches.page);
    renderGroup('Products', matches.product);
    renderGroup('Services', matches.service);
  });

  // Click search result
  $(document).on('click', '.search-item', function () {
    var url = $(this).data('url');
    if (url) window.location.href = url;
  });

  // ============================================
  //  NOTIFICATION PANEL
  // ============================================
  var $bellBtn = $('.nav-action-btn[title="Notifications"]');
  if ($bellBtn.length && !$('#notifPanel').length) {
    $bellBtn.wrap('<div class="notif-wrapper"></div>');
    $bellBtn.after(
      '<div class="notif-panel" id="notifPanel">' +
        '<div class="notif-header">' +
          '<h4><i class="fas fa-bell"></i> Notifications</h4>' +
          '<button class="notif-mark-all" id="markAllRead">Mark all read</button>' +
        '</div>' +
        '<div class="notif-list" id="notifList"></div>' +
        '<div class="notif-footer"><a href="dashboard.html">View All Activity</a></div>' +
      '</div>'
    );
  }

  // ---- Large pool of notifications to rotate from ----
  var notifPool = [
    { icon:'green', fa:'fa-leaf',              text:'Your <strong>Monstera</strong> health check is ready!' },
    { icon:'gold',  fa:'fa-coins',             text:'You earned <strong>0.5 coins</strong> for completing a task.' },
    { icon:'blue',  fa:'fa-cloud-sun',         text:'<strong>Heat warning:</strong> Temperature may exceed 40\u00B0C tomorrow.' },
    { icon:'green', fa:'fa-shopping-bag',       text:'Your order <strong>UB-' + Math.floor(Math.random()*900000+100000) + '</strong> has been shipped! \uD83D\uDE9A' },
    { icon:'red',   fa:'fa-exclamation-triangle', text:'<strong>Frost alert:</strong> Cover outdoor plants tonight.' },
    { icon:'gold',  fa:'fa-star',              text:'New tutorial: <strong>Propagation Masterclass</strong> is live!' },
    { icon:'green', fa:'fa-seedling',          text:'Your saved <strong>Tomato Seeds</strong> are in season now!' },
    { icon:'blue',  fa:'fa-gift',              text:'Welcome bonus: <strong>2 coins</strong> added to your wallet!' },
    { icon:'green', fa:'fa-spa',               text:'Your <strong>Peace Lily</strong> is due for watering today.' },
    { icon:'gold',  fa:'fa-trophy',            text:'You completed <strong>3 tasks</strong> this week \u2014 great job!' },
    { icon:'red',   fa:'fa-sun',               text:'<strong>UV Index 9:</strong> Move shade-loving plants indoors.' },
    { icon:'blue',  fa:'fa-cloud-rain',        text:'<strong>Rain forecast:</strong> Pause outdoor watering for 2 days.' },
    { icon:'green', fa:'fa-check-circle',      text:'<strong>Snake Plant</strong> diagnosed as 99% healthy!' },
    { icon:'gold',  fa:'fa-percentage',        text:'Flash sale: <strong>20% off</strong> all ceramic planters today!' },
    { icon:'blue',  fa:'fa-play-circle',       text:'New video: <strong>Succulent Care</strong> tutorial uploaded.' },
    { icon:'green', fa:'fa-truck',             text:'Your <strong>Fiddle Leaf Fig</strong> is out for delivery!' },
    { icon:'red',   fa:'fa-bug',               text:'<strong>Pest alert:</strong> Aphids detected on your rose scan.' },
    { icon:'gold',  fa:'fa-wallet',            text:'Wallet topped up: <strong>PKR 5,000</strong> balance available.' },
    { icon:'blue',  fa:'fa-calendar-check',    text:'Reminder: Apply <strong>fertilizer</strong> to your herb garden.' },
    { icon:'green', fa:'fa-heart',             text:'<strong>Bird of Paradise</strong> added to your wishlist!' },
    { icon:'gold',  fa:'fa-crown',             text:'You unlocked <strong>Pro Gardener</strong> badge!' },
    { icon:'red',   fa:'fa-thermometer-full',  text:'<strong>Humidity 90%:</strong> Watch for fungal growth on leaves.' },
    { icon:'blue',  fa:'fa-bell',              text:'Price drop on <strong>Garden Tool Kit</strong> \u2014 now PKR 2,400!' },
    { icon:'green', fa:'fa-leaf',              text:'Your <strong>Aloe Vera</strong> cutting has rooted successfully!' }
  ];

  var notifTimeLabels = ['Just now', '2 min ago', '5 min ago', '12 min ago', '30 min ago', '1 hour ago', '3 hours ago', 'Earlier today'];

  // Pick a random subset of notifications
  function generateNotifSet() {
    var shuffled = notifPool.slice().sort(function () { return 0.5 - Math.random(); });
    var picked = shuffled.slice(0, 6);
    var result = [];
    $.each(picked, function (i, n) {
      result.push({
        id: i + 1,
        icon: n.icon,
        fa: n.fa,
        text: n.text,
        time: notifTimeLabels[Math.min(i, notifTimeLabels.length - 1)],
        read: i >= 3   // first 3 unread, rest read
      });
    });
    return result;
  }

  // Load or generate notifications
  var notifData = JSON.parse(localStorage.getItem('plantora-notifs') || 'null');
  var notifTimestamp = parseInt(localStorage.getItem('plantora-notifs-ts') || '0');
  var now = Date.now();
  var FIVE_MINUTES = 5 * 60 * 1000;

  // Regenerate if: no data, or older than 5 minutes
  if (!notifData || !notifTimestamp || (now - notifTimestamp) >= FIVE_MINUTES) {
    notifData = generateNotifSet();
    localStorage.setItem('plantora-notifs', JSON.stringify(notifData));
    localStorage.setItem('plantora-notifs-ts', String(now));
  }

  var notifs = notifData;

  function renderNotifs() {
    var $list = $('#notifList');
    if (!$list.length) return;
    $list.empty();

    // ---- REQUIRE LOGIN ----
    if (!window.isLoggedIn()) {
      $list.html(
        '<div class="notif-login-gate">' +
          '<div class="notif-gate-icon">\uD83D\uDD14</div>' +
          '<h4>Sign in to view notifications</h4>' +
          '<p>Create an account or log in to receive garden alerts, order updates, and reward notifications.</p>' +
          '<div class="notif-gate-btns">' +
            '<a href="login.html" class="btn btn-primary btn-sm"><i class="fas fa-sign-in-alt"></i> Login</a>' +
            '<a href="signup.html" class="btn btn-secondary btn-sm"><i class="fas fa-user-plus"></i> Sign Up</a>' +
          '</div>' +
        '</div>'
      );
      // Hide badge and mark-all button when not logged in
      $('.notif-wrapper .nav-action-btn[title="Notifications"] .badge').hide();
      $('#markAllRead').hide();
      return;
    }

    // ---- LOGGED IN: show notifications ----
    $('#markAllRead').show();
    var unreadCount = 0;

    $.each(notifs, function (_, n) {
      if (!n.read) unreadCount++;
      $list.append(
        '<div class="notif-item' + (n.read ? '' : ' unread') + '" data-id="' + n.id + '">' +
          '<div class="notif-icon ' + n.icon + '"><i class="fas ' + n.fa + '"></i></div>' +
          '<div class="notif-content"><p>' + n.text + '</p><span class="notif-time">' + n.time + '</span></div>' +
        '</div>'
      );
    });

    var $badge = $('.notif-wrapper .nav-action-btn[title="Notifications"] .badge');
    if (unreadCount > 0) {
      $badge.text(unreadCount).show();
    } else {
      $badge.hide();
    }
  }
  renderNotifs();

  // ---- Auto-rotate notifications every 5 minutes ----
  setInterval(function () {
    notifs = generateNotifSet();
    localStorage.setItem('plantora-notifs', JSON.stringify(notifs));
    localStorage.setItem('plantora-notifs-ts', String(Date.now()));
    renderNotifs();
    // Subtle badge pulse if logged in
    if (window.isLoggedIn()) {
      var $badge = $('.notif-wrapper .nav-action-btn[title="Notifications"] .badge');
      $badge.css('animation', 'none');
      setTimeout(function () { $badge.css('animation', 'badgePop 0.4s ease'); }, 10);
    }
  }, FIVE_MINUTES);

  // Toggle panel
  $(document).on('click', '.nav-action-btn[title="Notifications"]', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var $panel = $(this).siblings('#notifPanel');
    if (!$panel.length) $panel = $('#notifPanel');
    $panel.toggleClass('open');
  });

  // Stop clicks inside panel from closing it
  $(document).on('click', '#notifPanel', function (e) {
    e.stopPropagation();
  });

  // Close when clicking anywhere outside
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.notif-wrapper').length) {
      $('#notifPanel').removeClass('open');
    }
  });

  // Click notification → mark as read (only works if logged in)
  $(document).on('click', '.notif-item', function (e) {
    e.stopPropagation();
    if (!window.isLoggedIn()) return;
    var id = $(this).data('id');
    $.each(notifs, function (i, n) {
      if (n.id === id) { notifs[i].read = true; return false; }
    });
    localStorage.setItem('plantora-notifs', JSON.stringify(notifs));
    $(this).removeClass('unread');
    renderNotifs();
  });

  // Mark all read
  $(document).on('click', '#markAllRead', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (!window.isLoggedIn()) return;
    $.each(notifs, function (i) { notifs[i].read = true; });
    localStorage.setItem('plantora-notifs', JSON.stringify(notifs));
    renderNotifs();
    showToast('All notifications marked as read \u2713');
  });

});
