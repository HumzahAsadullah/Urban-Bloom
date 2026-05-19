/* ==========================================
   PLANTORA - VIDEO TUTORIALS PAGE JS (jQuery)
   ========================================== */

$(document).ready(function () {

  // ============================================
  // TUTORIAL DATA
  // ============================================
  var tutorials = [
    {
      id: 1,
      title: "The Ultimate Beginner's Guide To STARTING SEEDS Indoors",
      desc: "Everything beginners need to know about starting seeds indoors — from lighting and soil to transplanting. A perfect starting point for new gardeners!",
      youtube: 'IX3PxMbHUyM', duration: '25:30', views: '8.5K', date: '2025',
      category: 'beginner', level: 'beginner',       thumb: 'https://img.youtube.com/vi/IX3PxMbHUyM/maxresdefault.jpg',
      likes: 1200, isNew: true
    },
    {
      id: 2,
      title: 'Growing Food Indoors — The Ultimate Guide',
      desc: "Learn to grow fresh vegetables, fruits, and herbs entirely indoors. Covers lighting systems, soil, containers, and harvesting tips.",
      youtube: 'kw1LRqWQoQc', duration: '35:10', views: '14.2K', date: '2025',
      category: 'indoor', level: 'beginner', thumb: 'https://img.youtube.com/vi/kw1LRqWQoQc/maxresdefault.jpg',
      likes: 2400, isNew: true
    },
    {
      id: 3,
      title: 'Indoor Herb Gardens — The Definitive Guide For Beginners',
      desc: 'Fresh herbs at your fingertips year-round. Learn which herbs grow best indoors, soil needs, pruning, and harvest schedules.',
      youtube: 'uHLChW4R5vw', duration: '20:45', views: '10.8K', date: '2025',
      category: 'indoor', level: 'beginner', thumb: 'https://img.youtube.com/vi/uHLChW4R5vw/maxresdefault.jpg',
      likes: 1800, isNew: true
    },
    {
      id: 4,
      title: 'How to Start Your First Garden — COMPLETE GUIDE',
      desc: 'Everything you need to plant your very first garden. Site selection, soil prep, planting techniques, and easy-care plant picks.',
      youtube: 'X3SP1Fub3bw', duration: '45:15', views: '22.3K', date: '2025',
      category: 'beginner', level: 'beginner', thumb: 'https://img.youtube.com/vi/X3SP1Fub3bw/maxresdefault.jpg',
      likes: 4200, isNew: true
    },
    {
      id: 5,
      title: 'Complete Beginner\'s Guide to Companion Planting',
      desc: 'Pair your plants strategically for mutual benefit. Learn which combinations repel pests, boost yields, and improve flavor.',
      youtube: 'tmtuNeIufaI', duration: '18:50', views: '9.7K', date: '2025',
      category: 'beginner', level: 'beginner', thumb: 'https://img.youtube.com/vi/tmtuNeIufaI/maxresdefault.jpg',
      likes: 1550, isNew: true
    },
    {
      id: 6,
      title: 'Hydroponics 101 — A BEGINNER\'S Guide To Everything You Need To Know',
      desc: 'Grow plants in water — no soil required! Learn the main hydroponic systems, nutrients, pH control, and equipment needed to get started.',
      youtube: '0EklopLQqyk', duration: '40:22', views: '18.1K', date: '2025',
      category: 'advanced', level: 'beginner', thumb: 'https://img.youtube.com/vi/0EklopLQqyk/maxresdefault.jpg',
      likes: 3300, isNew: true
    },
    {
      id: 7,
      title: 'The Ultimate Guide To Watering Your Garden',
      desc: 'Watering is the most critical skill in gardening. Learn deep watering, drainage, seasonal adjustments, and signs of over/under-watering.',
      youtube: '8IeuTi8JW_g', duration: '22:10', views: '12.6K', date: '2025',
      category: 'watering', level: 'beginner', thumb: 'https://img.youtube.com/vi/8IeuTi8JW_g/maxresdefault.jpg',
      likes: 2100, isNew: true
    },
    {
      id: 8,
      title: "Beginner's Guide to Composting",
      desc: 'Turn kitchen scraps and yard waste into nutrient-rich compost. Learn the carbon-to-nitrogen ratio, composting bins, and what NOT to compost.',
      youtube: 'egyNJ7xPyoQ', duration: '28:40', views: '11.5K', date: '2025',
      category: 'soil', level: 'beginner', thumb: 'https://img.youtube.com/vi/egyNJ7xPyoQ/maxresdefault.jpg',
      likes: 1950, isNew: true
    },
    {
      id: 9,
      title: 'How to Make Compost — A Complete Beginner\'s Guide',
      desc: 'Step-by-step composting tutorial covering hot and cold composting methods, vermicomposting, and how to store finished compost.',
      youtube: 'Hm20_hUVrLs', duration: '24:15', views: '7.9K', date: '2025',
      category: 'soil', level: 'beginner', thumb: 'https://img.youtube.com/vi/Hm20_hUVrLs/maxresdefault.jpg',
      likes: 1400, isNew: true
    },
    {
      id: 10,
      title: 'How to Propagate Plants — 4 Methods to Master',
      desc: 'Master four key propagation methods — cuttings, division, layering, and seeds — and multiply your plant collection for free.',
      youtube: 'WHiv1OvXGcI', duration: '31:00', views: '17.4K', date: '2025',
      category: 'propagation', level: 'intermediate', thumb: 'https://img.youtube.com/vi/WHiv1OvXGcI/maxresdefault.jpg',
      likes: 2900, isNew: true
    },
    {
      id: 11,
      title: 'How to Propagate ANY Plant — Multiply Your Plants for Free!',
      desc: 'Universal propagation guide covering pothos, monstera, succulents, herbs, and more. Boost your success rate with these proven techniques.',
      youtube: '_taBmwyRSyc', duration: '27:35', views: '20.7K', date: '2025',
      category: 'propagation', level: 'intermediate', thumb: 'https://img.youtube.com/vi/_taBmwyRSyc/maxresdefault.jpg',
      likes: 3800, isNew: true
    },
    {
      id: 12,
      title: 'The Easy Guide to Pests and Diseases',
      desc: 'Identify and treat common garden pests and plant diseases organically. Covers aphids, powdery mildew, fungal issues, and prevention strategies.',
      youtube: 'rNppCQ7YBAc', duration: '19:45', views: '13.2K', date: '2025',
      category: 'disease', level: 'intermediate', thumb: 'https://img.youtube.com/vi/rNppCQ7YBAc/maxresdefault.jpg',
      likes: 2200, isNew: true
    },
    {
      id: 13,
      title: 'Pest Control — Ecology, Environment & Biology | FuseSchool',
      desc: 'Understand ecological pest management through the lens of biology. Learn natural predators, beneficial insects, and integrated pest management.',
      youtube: 'g6LMw9I6rxU', duration: '12:20', views: '6.4K', date: '2025',
      category: 'disease', level: 'beginner', thumb: 'https://img.youtube.com/vi/g6LMw9I6rxU/maxresdefault.jpg',
      likes: 980, isNew: true
    },
    {
      id: 14,
      title: '8 Beginner-Friendly Lawn Care Tips For Any Lawn',
      desc: 'Keep your lawn lush and green year-round with these simple, low-effort tips covering mowing, watering, aeration, and seasonal care.',
      youtube: 'P1xwBxqQloY', duration: '16:30', views: '9.1K', date: '2025',
      category: 'seasonal', level: 'beginner', thumb: 'https://img.youtube.com/vi/P1xwBxqQloY/maxresdefault.jpg',
      likes: 1700, isNew: true
    },
    {
      id: 15,
      title: 'Lawn Care Basics — Complete Beginner\'s Guide',
      desc: 'A full introduction to lawn care: soil testing, fertilizing schedules, weed control, overseeding, and selecting the right grass type for your climate.',
      youtube: 'AA5M6Q3wa7g', duration: '38:05', views: '15.3K', date: '2025',
      category: 'seasonal', level: 'beginner', thumb: 'https://img.youtube.com/vi/AA5M6Q3wa7g/maxresdefault.jpg',
      likes: 2600, isNew: true
    },
    {
      id: 16,
      title: '5 Years of Garden Knowledge in 1hr 56mins',
      desc: 'A comprehensive deep-dive covering planting, pruning, feeding, watering, and troubleshooting — distilled from five years of hands-on gardening.',
      youtube: 'mJqhmKrLCU0', duration: '116:00', views: '25.0K', date: '2025',
      category: 'advanced', level: 'advanced', thumb: 'https://img.youtube.com/vi/mJqhmKrLCU0/maxresdefault.jpg',
      likes: 5100, isNew: true
    },
    {
      id: 17,
      title: 'Gardening Masterclass — Use my Month-by-Month Guide',
      desc: 'A structured month-by-month gardening masterclass. Know exactly what to plant, prune, harvest, and protect every single month of the year.',
      youtube: 'e38W9qySwGE', duration: '105:00', views: '19.8K', date: '2025',
      category: 'advanced', level: 'advanced', thumb: 'https://img.youtube.com/vi/e38W9qySwGE/maxresdefault.jpg',
      likes: 4400, isNew: true
    }
  ];

  // Quick tips data
  var quickTips = [
    { icon: 'fa-tint', title: 'Bottom Watering Trick', desc: 'Place pots in a tray of water for 20 min. Roots absorb only what they need — no overwatering!' },
    { icon: 'fa-sun', title: 'Rotate Weekly', desc: 'Rotate indoor plants 90° every week so all sides get equal sunlight for even growth.' },
    { icon: 'fa-cut', title: 'Pruning Dead Leaves', desc: 'Always cut dead or yellow leaves with clean scissors. This redirects energy to healthy growth.' },
    { icon: 'fa-egg', title: 'Eggshell Calcium', desc: 'Crush dried eggshells and mix into soil. Slow-release calcium prevents blossom-end rot in tomatoes.' },
    { icon: 'fa-coffee', title: 'Coffee Ground Boost', desc: 'Used coffee grounds add nitrogen. Mix into compost — don\'t apply directly on top of soil.' },
    { icon: 'fa-thermometer-half', title: 'Humidity Pebble Tray', desc: 'Place pebbles in a saucer, add water halfway, set pot on top. Instant humidity boost!' },
    { icon: 'fa-spray-can', title: 'Neem Oil Spray', desc: 'Mix 1 tsp neem oil + 1 tsp soap + 1L water. Spray weekly to prevent pests organically.' },
    { icon: 'fa-moon', title: 'Water in Morning', desc: 'Water plants in the early morning so leaves dry by evening. Wet leaves at night = fungus risk.' },
    { icon: 'fa-recycle', title: 'Banana Peel Fertilizer', desc: 'Soak banana peels in water for 48 hrs. Use the potassium-rich water as liquid fertilizer.' },
    { icon: 'fa-snowflake', title: 'Frost Blanket Hack', desc: 'Cover outdoor plants with an old bedsheet before a frost night. Remove in the morning.' }
  ];

  var savedTutorials = JSON.parse(localStorage.getItem('plantora-saved-tutorials') || '[]');
  var currentFiltered = tutorials.slice();

  // ============================================
  // RENDER UP-NEXT SIDEBAR
  // ============================================
  function renderUpNext() {
    var $list = $('#upNextList');
    $list.empty();
    var upcoming = tutorials.slice(1, 7);
    $.each(upcoming, function (i, t) {
      var item = $(
        '<div class="up-next-item" data-id="' + t.id + '">' +
          '<div class="up-next-thumb">' +
            '<img src="' + t.thumb + '" alt="' + t.title + '">' +
            '<span class="thumb-duration">' + t.duration + '</span>' +
          '</div>' +
          '<div class="up-next-info">' +
            '<h5>' + t.title + '</h5>' +
            '<span><i class="fas fa-eye"></i> ' + t.views + ' views</span>' +
          '</div>' +
        '</div>'
      );
      $list.append(item);
    });
  }
  renderUpNext();

  // Click up-next item → load in featured player
  $(document).on('click', '.up-next-item', function () {
    var id = $(this).data('id');
    var tut = tutorials.filter(function (t) { return t.id === id; })[0];
    if (!tut) return;
    loadFeatured(tut);
    $('.up-next-item').removeClass('active-next');
    $(this).addClass('active-next');
    $('html, body').animate({ scrollTop: $('.featured-video-section').offset().top - 90 }, 600);
  });

  function loadFeatured(t) {
    $('#mainVideoFrame').attr('src', 'https://www.youtube.com/embed/' + t.youtube + '?rel=0&autoplay=1');
    $('#playerOverlay').addClass('hidden');
    $('#featuredTitle').text(t.title);
    $('#featuredDesc').text(t.desc);
    $('.featured-tags').html(
      '<span class="ftag"><i class="fas fa-seedling"></i> ' + t.level.charAt(0).toUpperCase() + t.level.slice(1) + '</span>' +
      '<span class="ftag"><i class="fas fa-clock"></i> ' + t.duration + '</span>' +
      '<span class="ftag"><i class="fas fa-eye"></i> ' + t.views + ' Views</span>' +
      '<span class="ftag"><i class="fas fa-calendar"></i> ' + t.date + '</span>'
    );
  }

  // Play featured
  $('#playFeatured').on('click', function () {
    $('#mainVideoFrame').attr('src', $('#mainVideoFrame').attr('src') + '&autoplay=1');
    $('#playerOverlay').addClass('hidden');
  });

  // Like featured
  $('#likeFeatured').on('click', function () {
    $(this).toggleClass('liked');
    var icon = $(this).find('i');
    if ($(this).hasClass('liked')) {
      icon.removeClass('far').addClass('fas');
      showToast('You liked this tutorial! ❤️');
    } else {
      icon.removeClass('fas').addClass('far');
    }
  });

  // Save featured
  $('#saveFeatured').on('click', function () {
    $(this).toggleClass('saved');
    var icon = $(this).find('i');
    if ($(this).hasClass('saved')) {
      icon.removeClass('far').addClass('fas');
      toggleSavedTutorial(1);
      showToast('Tutorial saved to your library! 🔖');
    } else {
      icon.removeClass('fas').addClass('far');
      toggleSavedTutorial(1);
    }
  });

  // Share
  $('#shareFeatured, .modal-share-btn').on('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard! 📋');
    } else {
      showToast('Share link: ' + window.location.href);
    }
  });

  // ============================================
  // RENDER TUTORIAL GRID
  // ============================================
  function renderTutorials(list) {
    var $grid = $('#tutorialsGrid');
    $grid.empty();

    if (list.length === 0) {
      $grid.hide();
      $('#noResults').show();
      $('.tutorials-load-more').hide();
      return;
    }

    $grid.show();
    $('#noResults').hide();
    $('.tutorials-load-more').show();

    $.each(list, function (i, t) {
      var isSaved = savedTutorials.indexOf(t.id) !== -1;
      var badgeHtml = '';
      if (t.isNew) badgeHtml = '<span class="tut-badge new-badge">New</span>';
      else badgeHtml = '<span class="tut-badge ' + t.level + '">' + t.level.charAt(0).toUpperCase() + t.level.slice(1) + '</span>';

      var card = $(
        '<div class="tutorial-card fade-in" data-id="' + t.id + '">' +
          '<div class="tut-thumb">' +
            '<img src="' + t.thumb + '" alt="' + t.title + '">' +
            '<div class="tut-play-overlay"><div class="tut-play-circle"><i class="fas fa-play"></i></div></div>' +
            '<span class="tut-duration">' + t.duration + '</span>' +
            badgeHtml +
          '</div>' +
          '<div class="tut-body">' +
            '<h4>' + t.title + '</h4>' +
            '<p>' + t.desc + '</p>' +
            '<div class="tut-footer">' +
              '<div class="tut-stats">' +
                '<span><i class="fas fa-eye"></i> ' + t.views + '</span>' +
                '<span><i class="fas fa-heart"></i> ' + t.likes.toLocaleString() + '</span>' +
                '<span><i class="fas fa-calendar"></i> ' + t.date + '</span>' +
              '</div>' +
              '<button class="tut-save-btn' + (isSaved ? ' saved' : '') + '" data-id="' + t.id + '" title="Save"><i class="' + (isSaved ? 'fas' : 'far') + ' fa-bookmark"></i></button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
      $grid.append(card);
    });

    // Animate in
    setTimeout(function () {
      $('.tutorial-card.fade-in').each(function (i) {
        var el = $(this);
        setTimeout(function () { el.addClass('visible'); }, i * 70);
      });
    }, 100);
  }

  renderTutorials(currentFiltered);

  // ============================================
  // FILTERS & SEARCH
  // ============================================
  function applyFilters() {
    var search = $('#tutorialSearch').val().toLowerCase().trim();
    var cat = $('.tut-cat-btn.active').data('cat');
    var sort = $('#tutorialSort').val();

    var filtered = tutorials.filter(function (t) {
      var matchSearch = !search || t.title.toLowerCase().indexOf(search) !== -1 || t.desc.toLowerCase().indexOf(search) !== -1 || t.category.indexOf(search) !== -1;
      var matchCat = cat === 'all' || t.category === cat || t.level === cat;
      return matchSearch && matchCat;
    });

    // Sort
    if (sort === 'popular') filtered.sort(function (a, b) { return b.likes - a.likes; });
    else if (sort === 'shortest') filtered.sort(function (a, b) { return parseDuration(a.duration) - parseDuration(b.duration); });
    else if (sort === 'longest') filtered.sort(function (a, b) { return parseDuration(b.duration) - parseDuration(a.duration); });
    else if (sort === 'az') filtered.sort(function (a, b) { return a.title.localeCompare(b.title); });
    // newest = default order (already sorted by date desc)

    currentFiltered = filtered;
    renderTutorials(filtered);
    $('#totalVideos').text(filtered.length);
  }

  function parseDuration(dur) {
    var parts = dur.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  }

  $('#tutorialSearch').on('input', applyFilters);
  $('#tutorialSort').on('change', applyFilters);

  $(document).on('click', '.tut-cat-btn', function () {
    $('.tut-cat-btn').removeClass('active');
    $(this).addClass('active');
    applyFilters();
  });

  // ============================================
  // OPEN VIDEO IN LIGHTBOX MODAL
  // ============================================
  $(document).on('click', '.tutorial-card .tut-thumb, .tutorial-card .tut-body h4', function () {
    var id = $(this).closest('.tutorial-card').data('id');
    var tut = tutorials.filter(function (t) { return t.id === id; })[0];
    if (!tut) return;
    $('#modalVideoFrame').attr('src', 'https://www.youtube.com/embed/' + tut.youtube + '?rel=0&autoplay=1');
    $('#modalVideoTitle').text(tut.title);
    $('#modalVideoDesc').text(tut.desc);
    $('#videoModal').addClass('show');
    $('body').css('overflow', 'hidden');
  });

  $('#closeVideoModal').on('click', function () {
    $('#videoModal').removeClass('show');
    $('#modalVideoFrame').attr('src', '');
    $('body').css('overflow', '');
  });

  $('#videoModal').on('click', function (e) {
    if ($(e.target).is('#videoModal')) {
      $('#closeVideoModal').trigger('click');
    }
  });

  // ============================================
  // SAVE / BOOKMARK TUTORIALS
  // ============================================
  function toggleSavedTutorial(id) {
    var idx = savedTutorials.indexOf(id);
    if (idx === -1) { savedTutorials.push(id); }
    else { savedTutorials.splice(idx, 1); }
    localStorage.setItem('plantora-saved-tutorials', JSON.stringify(savedTutorials));
    renderSaved();
  }

  $(document).on('click', '.tut-save-btn', function (e) {
    e.stopPropagation();
    var id = $(this).data('id');
    $(this).toggleClass('saved');
    var icon = $(this).find('i');
    if ($(this).hasClass('saved')) {
      icon.removeClass('far').addClass('fas');
      showToast('Tutorial saved! 🔖');
    } else {
      icon.removeClass('fas').addClass('far');
      showToast('Removed from saved');
    }
    toggleSavedTutorial(id);
  });

  // Modal save
  $(document).on('click', '.modal-save-btn', function () {
    $(this).toggleClass('saved');
    showToast('Bookmark toggled! 🔖');
  });
  $(document).on('click', '.modal-like-btn', function () {
    $(this).toggleClass('liked');
    var icon = $(this).find('i');
    if ($(this).hasClass('liked')) { icon.removeClass('far').addClass('fas'); showToast('Liked! ❤️'); }
    else { icon.removeClass('fas').addClass('far'); }
  });

  // ============================================
  // RENDER SAVED TUTORIALS
  // ============================================
  function renderSaved() {
    var $grid = $('#savedGrid');
    $grid.empty();
    if (savedTutorials.length === 0) {
      $grid.append('<div class="empty-saved" id="emptySaved"><i class="far fa-bookmark"></i><h4>No Saved Tutorials Yet</h4><p>Bookmark tutorials by clicking the <i class="far fa-bookmark"></i> icon on any video card.</p></div>');
      return;
    }
    $.each(savedTutorials, function (_, id) {
      var t = tutorials.filter(function (x) { return x.id === id; })[0];
      if (!t) return;
      var card = $(
        '<div class="tutorial-card fade-in visible" data-id="' + t.id + '">' +
          '<div class="tut-thumb">' +
            '<img src="' + t.thumb + '" alt="' + t.title + '">' +
            '<div class="tut-play-overlay"><div class="tut-play-circle"><i class="fas fa-play"></i></div></div>' +
            '<span class="tut-duration">' + t.duration + '</span>' +
          '</div>' +
          '<div class="tut-body">' +
            '<h4>' + t.title + '</h4>' +
            '<p>' + t.desc + '</p>' +
            '<div class="tut-footer">' +
              '<div class="tut-stats"><span><i class="fas fa-eye"></i> ' + t.views + '</span><span><i class="fas fa-heart"></i> ' + t.likes.toLocaleString() + '</span></div>' +
              '<button class="tut-save-btn saved" data-id="' + t.id + '" title="Remove"><i class="fas fa-bookmark"></i></button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
      $grid.append(card);
    });
  }
  renderSaved();

  // ============================================
  // QUICK TIPS CAROUSEL
  // ============================================
  function renderTips() {
    var $carousel = $('#tipsCarousel');
    $carousel.empty();
    $.each(quickTips, function (_, tip) {
      var card = $(
        '<div class="tip-card">' +
          '<div class="tip-icon"><i class="fas ' + tip.icon + '"></i></div>' +
          '<h5>' + tip.title + '</h5>' +
          '<p>' + tip.desc + '</p>' +
        '</div>'
      );
      $carousel.append(card);
    });
  }
  renderTips();

  $('#tipsNext').on('click', function () {
    var $c = $('#tipsCarousel');
    $c.animate({ scrollLeft: $c.scrollLeft() + 290 }, 350);
  });
  $('#tipsPrev').on('click', function () {
    var $c = $('#tipsCarousel');
    $c.animate({ scrollLeft: $c.scrollLeft() - 290 }, 350);
  });

  // ============================================
  // LEARNING PATH START
  // ============================================
  $(document).on('click', '.path-start-btn', function () {
    var path = $(this).data('path');
    var pathTuts = tutorials.filter(function (t) { return t.level === path; });
    if (pathTuts.length) {
      loadFeatured(pathTuts[0]);
      $('html, body').animate({ scrollTop: $('.featured-video-section').offset().top - 90 }, 600);
      showToast('Starting ' + path + ' learning path! 🎓');
      // Simulate progress
      var $card = $(this).closest('.path-card');
      $card.find('.path-fill').css('width', '12%');
      $card.find('.path-progress span').text('12% Complete');
    }
  });

  // ============================================
  // SUBSCRIBE
  // ============================================
  $('#subscribeBtn').on('click', function () {
    var email = $('#ctaEmail').val().trim();
    if (!email || email.indexOf('@') === -1) {
      showToast('Please enter a valid email! 📧');
      return;
    }
    showToast('Subscribed! You\'ll get notified of new tutorials 🎬');
    $('#ctaEmail').val('');
    // Reward coin
    var wallet = window.getWallet();
    wallet.coins += 0.5;
    window.saveWallet(wallet);
  });

  // ============================================
  // LOAD MORE
  // ============================================
  $('#loadMoreTutorials').on('click', function () {
    showToast('All tutorials are loaded! 🌿');
    $(this).text('All Tutorials Loaded').prop('disabled', true).css('opacity', '0.6');
  });

});
