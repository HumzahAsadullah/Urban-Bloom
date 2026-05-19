/* ==========================================
   INDEX / HOME PAGE JS
   ========================================== */
$(document).ready(function() {

  // ============================================
  //  HERO SLIDER
  // ============================================
  var heroSlides = $('.hero-slide');
  var totalSlides = heroSlides.length;
  var currentSlide = 0;
  var heroAutoplayInterval = null;
  var heroAutoplayDelay = 4500; // ms per slide
  var isAnimating = false;

  function goToSlide(idx, direction) {
    if (isAnimating || idx === currentSlide) return;
    isAnimating = true;

    var $current = heroSlides.eq(currentSlide);
    var $next = heroSlides.eq(idx);
    var outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
    var inClass  = direction === 'next' ? 'slide-in-right' : 'slide-in-left';

    // Prepare incoming slide at its starting position (no transition yet)
    $next.removeClass('slide-out-left slide-out-right slide-in-left slide-in-right active');
    $next.addClass(inClass);
    $next.css('visibility', 'visible');

    // Force reflow so starting position is applied before animating
    $next[0].offsetHeight;

    // Animate: current out, next in
    $current.addClass(outClass).removeClass('active');
    $next.removeClass(inClass).addClass('active');

    // Update dots
    $('.hero-dot').removeClass('active');
    $('.hero-dot[data-idx="' + idx + '"]').addClass('active');

    // Update counter
    $('#heroSlideNum').text(idx + 1);

    currentSlide = idx;

    // Cleanup after transition ends
    setTimeout(function () {
      $current.removeClass(outClass);
      $current.css('visibility', 'hidden');
      isAnimating = false;
    }, 580);

    resetAutoplayProgress();
  }

  function nextSlide() {
    var idx = (currentSlide + 1) % totalSlides;
    goToSlide(idx, 'next');
  }

  function prevSlide() {
    var idx = (currentSlide - 1 + totalSlides) % totalSlides;
    goToSlide(idx, 'prev');
  }

  // Arrows
  $('#heroSliderNext').on('click', function () { nextSlide(); restartAutoplay(); });
  $('#heroSliderPrev').on('click', function () { prevSlide(); restartAutoplay(); });

  // Dots
  $(document).on('click', '.hero-dot', function () {
    var idx = parseInt($(this).data('idx'));
    var dir = idx > currentSlide ? 'next' : 'prev';
    goToSlide(idx, dir);
    restartAutoplay();
  });

  // Keyboard
  $(document).on('keydown', function (e) {
    // Only when hero is in viewport
    var heroTop = $('.hero').offset().top;
    var heroBottom = heroTop + $('.hero').outerHeight();
    var scrollTop = $(window).scrollTop();
    if (scrollTop > heroBottom || scrollTop + $(window).height() < heroTop) return;
    if (e.key === 'ArrowRight') { nextSlide(); restartAutoplay(); }
    if (e.key === 'ArrowLeft') { prevSlide(); restartAutoplay(); }
  });

  // Touch / Swipe
  var touchStartX = 0;
  $('.hero-slider').on('touchstart', function (e) {
    touchStartX = e.originalEvent.touches[0].clientX;
  });
  $('.hero-slider').on('touchend', function (e) {
    var diff = touchStartX - e.originalEvent.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) { nextSlide(); } else { prevSlide(); }
      restartAutoplay();
    }
  });

  // Autoplay
  function startAutoplay() {
    stopAutoplay();
    heroAutoplayInterval = setInterval(nextSlide, heroAutoplayDelay);
  }

  function stopAutoplay() {
    if (heroAutoplayInterval) { clearInterval(heroAutoplayInterval); heroAutoplayInterval = null; }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Pause on hover
  $('.hero-slider-wrapper').on('mouseenter', function () { stopAutoplay(); });
  $('.hero-slider-wrapper').on('mouseleave', function () { startAutoplay(); });

  // Progress bar
  function resetAutoplayProgress() {
    var $bar = $('.hero-slider-progress-bar');
    $bar.stop(true).css('width', '0%');
    $bar.animate({ width: '100%' }, heroAutoplayDelay, 'linear');
  }

  // Init: hide all non-active slides
  heroSlides.not('.active').css('visibility', 'hidden');
  startAutoplay();
  resetAutoplayProgress();

  // ============================================
  //  FEATURED PRODUCTS
  // ============================================

  // Featured Products Data
  var products = [
    { name: 'Monstera Deliciosa', price: 2500, coins: 2.5, rating: 4.8, reviews: 124, badge: 'Bestseller', category: 'plants', img: 'https://images.pexels.com/photos/36477236/pexels-photo-36477236.jpeg' },
    { name: 'Peace Lily', price: 1800, coins: 1.8, rating: 4.7, reviews: 98, badge: 'Popular', category: 'plants', img: 'https://images.pexels.com/photos/32425127/pexels-photo-32425127.jpeg' },
    { name: 'Organic Compost 5kg', price: 950, coins: 0, rating: 4.5, reviews: 67, badge: 'Eco', category: 'fertilizers', img: 'https://images.pexels.com/photos/37382601/pexels-photo-37382601.jpeg' },
    { name: 'Ceramic Planter Set', price: 3200, coins: 3.2, rating: 4.9, reviews: 156, badge: 'Premium', category: 'equipment', img: 'https://images.pexels.com/photos/33866725/pexels-photo-33866725.jpeg' },
    { name: 'Lavender Seeds Pack', price: 450, coins: 0, rating: 4.6, reviews: 89, badge: 'New', category: 'seeds', img: 'https://images.pexels.com/photos/33218715/pexels-photo-33218715.jpeg' },
    { name: 'Fiddle Leaf Fig', price: 4500, coins: 4.5, rating: 4.8, reviews: 201, badge: 'Trending', category: 'plants', img: 'https://images.pexels.com/photos/11299541/pexels-photo-11299541.jpeg' },
    { name: 'Garden Tool Kit', price: 2800, coins: 2.8, rating: 4.7, reviews: 134, badge: 'Bundle', category: 'equipment', img: 'https://images.pexels.com/photos/9507250/pexels-photo-9507250.jpeg' },
    { name: 'Snake Plant', price: 1500, coins: 1.5, rating: 4.9, reviews: 178, badge: 'Easy Care', category: 'plants', img: 'https://images.pexels.com/photos/36503865/pexels-photo-36503865.jpeg' }
  ];

  // Render Products
  function renderProducts() {
    var grid = $('#featuredProducts');
    grid.empty();
    $.each(products, function(i, p) {
      var stars = '';
      for (var s = 0; s < 5; s++) {
        if (s < Math.floor(p.rating)) {
          stars += '<i class="fas fa-star"></i>';
        } else if (s < p.rating) {
          stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
          stars += '<i class="far fa-star"></i>';
        }
      }
      var card = $(
        '<div class="product-card fade-in">' +
          '<div class="product-img">' +
            '<img src="' + p.img + '" alt="' + p.name + '">' +
            '<div class="product-wishlist" data-name="' + p.name + '"><i class="far fa-heart"></i></div>' +
            '<div class="product-badge">' + p.badge + '</div>' +
          '</div>' +
          '<div class="product-info">' +
            '<h4>' + p.name + '</h4>' +
            '<div class="product-rating">' + stars + '<span>(' + p.reviews + ')</span></div>' +
            '<div class="product-price-row">' +
              '<span class="product-price">PKR ' + p.price.toLocaleString() + '</span>' +
              (p.coins > 0 ? '<span class="product-coins"><i class="fas fa-coins"></i> ' + p.coins + ' coins</span>' : '<span class="product-coins no-coins"><i class="fas fa-ban"></i> No coins</span>') +
            '</div>' +
            '<button class="product-add-btn" data-product=\'' + JSON.stringify(p).replace(/'/g, "\\'") + '\'><i class="fas fa-cart-plus"></i> Add to Cart</button>' +
          '</div>' +
        '</div>'
      );
      grid.append(card);
    });

    // Trigger fade in
    setTimeout(function() {
      $('.product-card.fade-in').each(function(i) {
        var el = $(this);
        setTimeout(function() { el.addClass('visible'); }, i * 100);
      });
    }, 200);
  }

  renderProducts();

  // Add to cart
  $(document).on('click', '.product-add-btn', function() {
    var product = JSON.parse($(this).attr('data-product'));
    window.addToCart({ name: product.name, price: product.price, coins: product.coins, img: product.img, category: product.category });
  });

  // Wishlist toggle — saves to localStorage
  $(document).on('click', '.product-wishlist', function(e) {
    e.preventDefault();
    e.stopPropagation();
    var $el = $(this);
    var productData = $el.closest('.product-card').find('.product-add-btn').attr('data-product');
    if (!productData) return;
    var product = JSON.parse(productData);
    var added = window.toggleWishlist(product);
    var icon = $el.find('i');
    if (added) {
      $el.addClass('active');
      icon.removeClass('far').addClass('fas');
      showToast('Added to wishlist! \u2764\uFE0F');
    } else {
      $el.removeClass('active');
      icon.removeClass('fas').addClass('far');
      showToast('Removed from wishlist');
    }
  });

  // Category cards click
  $(document).on('click', '.category-card', function() {
    window.location.href = 'shop.html?category=' + $(this).data('category');
  });

  // Animated counters
  var countersAnimated = false;
  $(window).on('scroll', function() {
    if (countersAnimated) return;
    var statsEl = $('.hero-stats');
    if (statsEl.length && $(window).scrollTop() + $(window).height() > statsEl.offset().top) {
      countersAnimated = true;
      $('.hero-stats .stat strong').each(function() {
        var $el = $(this);
        var text = $el.text();
        var num = parseInt(text.replace(/[^0-9]/g, ''));
        var suffix = text.replace(/[0-9]/g, '');
        $({ val: 0 }).animate({ val: num }, {
          duration: 2000,
          easing: 'swing',
          step: function() {
            $el.text(Math.floor(this.val) + suffix);
          },
          complete: function() {
            $el.text(num + suffix);
          }
        });
      });
    }
  });

  // Parallax effect on hero
  $(window).on('scroll', function() {
    var scroll = $(this).scrollTop();
    $('.hero-circle.c1').css('transform', 'translateY(' + scroll * 0.15 + 'px)');
    $('.hero-circle.c2').css('transform', 'translateY(' + scroll * -0.1 + 'px)');
    $('.hero-visual').css('transform', 'translateY(' + scroll * 0.05 + 'px)');
  });
});
