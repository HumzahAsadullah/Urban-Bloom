/* ==========================================
   URBAN BLOOM - PORTFOLIO PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // Gallery data
  var gallery = [
    { id:2, title:'Office Desk Garden', desc:'Low-light plants thriving on a modern work desk in a Karachi office.', cat:'indoor', tags:['Office','Modern','Air Purifying'], img:'https://images.pexels.com/photos/4006123/pexels-photo-4006123.jpeg', height:'normal' },
    { id:3, title:'Zen Rock Garden', desc:'Minimalist Japanese-inspired garden with moss, stone, and raked gravel.', cat:'outdoor', tags:['Zen','Japanese','Minimalist'], img:'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=460&fit=crop', height:'tall' },
    { id:4, title:'Cottage Flower Beds', desc:'English cottage-style garden packed with roses, lavender, and daisies in full bloom.', cat:'outdoor', tags:['Flowers','Cottage','Classic'], img:'https://images.pexels.com/photos/36338279/pexels-photo-36338279.jpeg', height:'normal' },
    { id:5, title:'Urban Balcony Jungle', desc:'Compact balcony transformed into a lush green jungle of trailing and climbing plants.', cat:'urban', tags:['Balcony','Urban','Small Space'], img:'https://images.pexels.com/photos/2958326/pexels-photo-2958326.jpeg', height:'normal' },
    { id:6, title:'Succulent & Cactus Wall', desc:'Geometric vertical planter wall with 60+ drought-tolerant succulent varieties.', cat:'indoor', tags:['Succulents','Vertical','Wall'], img:'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=500&fit=crop', height:'tall' },
    { id:7, title:'Kitchen Herb Window', desc:'Fresh basil, mint, and cilantro growing in a sunlit kitchen windowsill planter.', cat:'indoor', tags:['Herbs','Kitchen','Windowsill'], img:'https://images.pexels.com/photos/32921010/pexels-photo-32921010.jpeg', height:'normal' },
    { id:8, title:'Tropical Greenhouse', desc:'Climate-controlled greenhouse with exotic tropical plants from Islamabad.', cat:'greenhouse', tags:['Tropical','Greenhouse','Exotic'], img:'https://images.pexels.com/photos/28905702/pexels-photo-28905702.jpeg', height:'tall' },
    { id:9, title:'Flower Market Display', desc:'Vibrant flower stall overflowing with colorful blooms at a weekend farmers market.', cat:'outdoor', tags:['Flowers','Market','Colorful'], img:'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=400&fit=crop', height:'normal' },
    { id:10, title:'Rooftop Herb Garden', desc:'A thriving rooftop garden in Lahore with 30+ herb varieties in organized beds.', cat:'outdoor', tags:['Herbs','Rooftop','Organic'], img:'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600&h=450&fit=crop', height:'tall' },
    { id:11, title:'Raised Bed Veggies', desc:'Productive raised bed garden bursting with tomatoes, peppers, and squash.', cat:'outdoor', tags:['Vegetables','Raised Bed','Organic'], img:'https://images.pexels.com/photos/5958784/pexels-photo-5958784.jpeg', height:'tall' },
    { id:12, title:'Indoor Monstera Corner', desc:'Lush tropical corner featuring a mature Monstera Deliciosa paired with ferns.', cat:'indoor', tags:['Tropical','Indoor','Modern'], img:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop', height:'normal' }
  ];

  // Before/After data
  var beforeAfter = [
    { title:'Rose Garden Revival', desc:'A neglected rose garden brought back to life in 6 weeks with proper pruning and organic fertilizer.', tags:['Roses','Recovery','6 Weeks'], before:'https://images.pexels.com/photos/6630069/pexels-photo-6630069.jpeg', after:'https://images.pexels.com/photos/33253258/pexels-photo-33253258.jpeg' },
    { title:'Balcony Transformation', desc:'Bare concrete balcony converted into a green oasis with potted plants and vertical trellises.', tags:['Balcony','Urban','Transformation'], before:'https://images.pexels.com/photos/35175641/pexels-photo-35175641.jpeg', after:'https://images.pexels.com/photos/8495958/pexels-photo-8495958.jpeg' },
    { title:'Dying Monstera Recovery', desc:'An overwatered Monstera saved using root-rot treatment and repotting.', tags:['Monstera','Disease','Recovery'], before:'https://images.pexels.com/photos/3371463/pexels-photo-3371463.jpeg', after:'https://images.pexels.com/photos/7189380/pexels-photo-7189380.jpeg' },
    { title:'Lawn Makeover', desc:'Patchy brown lawn restored to lush green in 8 weeks with aeration, seeding, and proper watering.', tags:['Lawn','Outdoor','8 Weeks'], before:'https://images.pexels.com/photos/14952016/pexels-photo-14952016.jpeg', after:'https://images.pexels.com/photos/3027220/pexels-photo-3027220.jpeg' }
  ];

  // User gardens
  var userGardens = [
    { name:'Ayesha S.', initials:'AS', title:'My Karachi Rooftop', desc:'Started from 3 pots, now 40+ plants thriving above the city!', img:'https://images.pexels.com/photos/17799884/pexels-photo-17799884.jpeg' },
    { name:'Faisal K.', initials:'FK', title:'Islamabad Terrace Garden', desc:'Tomatoes and herbs thriving in raised beds under blue skies.', img:'https://images.pexels.com/photos/4946994/pexels-photo-4946994.jpeg' },
    { name:'Zara A.', initials:'ZA', title:'Bedroom Plant Corner', desc:'12 indoor plants creating a cozy, calming sanctuary.', img:'https://images.pexels.com/photos/4400570/pexels-photo-4400570.jpeg' },
    { name:'Omar R.', initials:'OR', title:'Office Desk Garden', desc:'Low-light beauties turning a daily work desk into a mini jungle.', img:'https://images.pexels.com/photos/4006123/pexels-photo-4006123.jpeg' },
    { name:'Sara M.', initials:'SM', title:'Lahore Courtyard', desc:'Traditional courtyard reimagined with climbing jasmine and flowering vines.', img:'https://images.pexels.com/photos/37491465/pexels-photo-37491465.jpeg' },
    { name:'Hassan B.', initials:'HB', title:'Greenhouse Project', desc:'DIY greenhouse keeping winter veggie crops alive and producing.', img:'https://images.pexels.com/photos/25267679/pexels-photo-25267679.jpeg' }
  ];

  var currentLightboxIdx = 0;

  // ---- RENDER MASONRY ----
  function renderGallery(cat) {
    var items = cat === 'all' ? gallery : gallery.filter(function(g) { return g.cat === cat; });
    var $grid = $('#masonryGrid');
    $grid.empty();

    $.each(items, function(i, g) {
      var tagsHtml = '';
      $.each(g.tags, function(_, t) { tagsHtml += '<span>' + t + '</span>'; });

      var card = $(
        '<div class="masonry-item fade-in" data-idx="' + i + '" data-id="' + g.id + '">' +
          '<img src="' + g.img + '" alt="' + g.title + '" class="masonry-img">' +
          '<div class="masonry-overlay">' +
            '<h4>' + g.title + '</h4>' +
            '<p>' + g.desc + '</p>' +
            '<div class="masonry-overlay-tags">' + tagsHtml + '</div>' +
          '</div>' +
          '<div class="masonry-zoom"><i class="fas fa-expand"></i></div>' +
        '</div>'
      );
      $grid.append(card);
    });

    setTimeout(function() {
      $('.masonry-item.fade-in').each(function(i) {
        var el = $(this);
        setTimeout(function() { el.addClass('visible'); }, i * 80);
      });
    }, 100);
  }
  renderGallery('all');

  // Filter tabs
  $(document).on('click', '.pf-tab', function() {
    var cat = $(this).data('cat');
    $('.pf-tab').removeClass('active');
    $(this).addClass('active');
    renderGallery(cat);
  });

  // ---- LIGHTBOX ----
  $(document).on('click', '.masonry-item', function() {
    var id = $(this).data('id');
    currentLightboxIdx = gallery.findIndex(function(g) { return g.id === id; });
    openLightbox(currentLightboxIdx);
  });

  function openLightbox(idx) {
    if (idx < 0 || idx >= gallery.length) return;
    currentLightboxIdx = idx;
    var g = gallery[idx];
    $('#lightboxImg').attr('src', g.img);
    $('#lightboxCaption').text(g.title + ' — ' + g.desc);
    $('#lightboxOverlay').addClass('show');
    $('body').css('overflow', 'hidden');
  }

  $(document).on('click', '#lightboxClose', function() {
    $('#lightboxOverlay').removeClass('show');
    $('body').css('overflow', '');
  });

  $(document).on('click', '#lightboxOverlay', function(e) {
    if ($(e.target).is('#lightboxOverlay')) {
      $('#lightboxClose').trigger('click');
    }
  });

  $(document).on('click', '.lightbox-nav.next', function(e) {
    e.stopPropagation();
    openLightbox((currentLightboxIdx + 1) % gallery.length);
  });

  $(document).on('click', '.lightbox-nav.prev', function(e) {
    e.stopPropagation();
    openLightbox((currentLightboxIdx - 1 + gallery.length) % gallery.length);
  });

  // Keyboard nav
  $(document).on('keydown', function(e) {
    if (!$('#lightboxOverlay').hasClass('show')) return;
    if (e.key === 'Escape') $('#lightboxClose').trigger('click');
    if (e.key === 'ArrowRight') $('.lightbox-nav.next').trigger('click');
    if (e.key === 'ArrowLeft') $('.lightbox-nav.prev').trigger('click');
  });

  // ---- BEFORE/AFTER ----
  function renderBA() {
    var $grid = $('#baGrid');
    $grid.empty();
    $.each(beforeAfter, function(_, ba) {
      var tagsHtml = '';
      $.each(ba.tags, function(_, t) { tagsHtml += '<span class="ba-tag">' + t + '</span>'; });

      $grid.append(
        '<div class="ba-card fade-in visible">' +
          '<div class="ba-images">' +
            '<img src="' + ba.before + '" alt="Before">' +
            '<img src="' + ba.after + '" alt="After">' +
            '<div class="ba-divider"></div>' +
            '<span class="ba-label before">Before</span>' +
            '<span class="ba-label after">After</span>' +
          '</div>' +
          '<div class="ba-info">' +
            '<h4>' + ba.title + '</h4>' +
            '<p>' + ba.desc + '</p>' +
            '<div class="ba-tags">' + tagsHtml + '</div>' +
          '</div>' +
        '</div>'
      );
    });
  }
  renderBA();

  // ---- USER GARDENS ----
  function renderUserGardens() {
    var $grid = $('#userGardensGrid');
    $grid.empty();
    $.each(userGardens, function(_, ug) {
      $grid.append(
        '<div class="user-garden-card fade-in visible">' +
          '<div class="ug-img"><img src="' + ug.img + '" alt="' + ug.title + '"></div>' +
          '<div class="ug-body">' +
            '<h4>' + ug.title + '</h4>' +
            '<p>' + ug.desc + '</p>' +
            '<div class="ug-author">' +
              '<div class="ug-avatar">' + ug.initials + '</div>' +
              '<div><strong>' + ug.name + '</strong><span>Community Member</span></div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    });
  }
  renderUserGardens();

  // ---- ANIMATED COUNTER ----
  var counted = false;
  $(window).on('scroll', function() {
    if (counted) return;
    var $stats = $('.pf-stats');
    if ($stats.length && $(window).scrollTop() + $(window).height() > $stats.offset().top + 30) {
      counted = true;
      $('.pf-stat strong').each(function() {
        var $el = $(this);
        var text = $el.text();
        var num = parseInt(text.replace(/[^0-9]/g, ''));
        var suffix = text.replace(/[0-9]/g, '');
        $({ val: 0 }).animate({ val: num }, {
          duration: 2000, easing: 'swing',
          step: function() { $el.text(Math.floor(this.val) + suffix); },
          complete: function() { $el.text(num + suffix); }
        });
      });
    }
  });
});
