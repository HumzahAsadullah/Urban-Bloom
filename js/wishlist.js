/* ==========================================
   URBAN BLOOM - WISHLIST PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // Suggestion products (items not in wishlist to recommend)
  var allSuggestions = [
    { name:'Monstera Deliciosa', price:2500, coins:2.5, category:'plants', img:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=300&fit=crop' },
    { name:'Snake Plant', price:1500, coins:1.5, category:'plants', img:'https://images.unsplash.com/photo-1572688484438-313a56e6a49e?w=400&h=300&fit=crop' },
    { name:'Fiddle Leaf Fig', price:4500, coins:4.5, category:'plants', img:'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&h=300&fit=crop' },
    { name:'Peace Lily', price:1800, coins:1.8, category:'plants', img:'https://images.unsplash.com/photo-1616694547580-6c459b3503c6?w=400&h=300&fit=crop' },
    { name:'Garden Tool Kit', price:2800, coins:2.8, category:'equipment', img:'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=400&h=300&fit=crop' },
    { name:'Ceramic Planter Set', price:3200, coins:3.2, category:'equipment', img:'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop' },
    { name:'Rose Bush (Red)', price:1200, coins:1.2, category:'plants', img:'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400&h=300&fit=crop' },
    { name:'Bird of Paradise', price:5500, coins:5.5, category:'plants', img:'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&h=300&fit=crop' }
  ];

  function renderWishlist() {
    var wishlist = window.getWishlist();
    var $grid = $('#wlGrid');
    var $empty = $('#wlEmpty');
    var $statsBar = $('#wlStatsBar');
    $grid.empty();

    if (wishlist.length === 0) {
      $grid.hide();
      $statsBar.hide();
      $empty.show();
      $('#suggestionsSection').hide();
      return;
    }

    $empty.hide();
    $grid.show();
    $statsBar.show();
    $('#suggestionsSection').show();
    $('#wlCount').text(wishlist.length);

    $.each(wishlist, function (i, item) {
      var coinsHtml = (item.coins && item.coins > 0)
        ? '<span class="wl-card-coins"><i class="fas fa-coins"></i> ' + item.coins + ' coins</span>'
        : '<span class="wl-card-coins no-coins"><i class="fas fa-ban"></i> No coins</span>';

      var dateAdded = item.dateAdded || 'Recently';

      var card = $(
        '<div class="wl-card fade-in" data-name="' + item.name + '">' +
          '<div class="wl-card-img">' +
            '<img src="' + (item.img || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop') + '" alt="' + item.name + '">' +
            '<button class="wl-remove-btn" data-name="' + item.name + '" title="Remove from Wishlist"><i class="fas fa-heart-broken"></i></button>' +
          '</div>' +
          '<div class="wl-card-body">' +
            '<h4>' + item.name + '</h4>' +
            '<div class="wl-card-category"><i class="fas fa-tag"></i> ' + (item.category || 'Product') + '</div>' +
            '<div class="wl-card-price-row">' +
              '<span class="wl-card-price">PKR ' + (item.price || 0).toLocaleString() + '</span>' +
              coinsHtml +
            '</div>' +
            '<div class="wl-card-actions">' +
              '<button class="wl-add-cart-btn" data-product=\'' + JSON.stringify(item).replace(/'/g, "\\'") + '\'><i class="fas fa-cart-plus"></i> Add to Cart</button>' +
              '<a href="shop.html" class="wl-view-btn"><i class="fas fa-external-link-alt"></i></a>' +
            '</div>' +
            '<div class="wl-card-date"><i class="fas fa-clock"></i> ' + dateAdded + '</div>' +
          '</div>' +
        '</div>'
      );
      $grid.append(card);
    });

    // Animate in
    setTimeout(function () {
      $grid.find('.wl-card.fade-in').each(function (i) {
        var el = $(this);
        setTimeout(function () { el.addClass('visible'); }, i * 80);
      });
    }, 100);

    renderSuggestions(wishlist);
  }

  // ---- REMOVE FROM WISHLIST ----
  $(document).on('click', '.wl-remove-btn', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var name = $(this).data('name');
    var list = window.getWishlist();
    var product = null;
    $.each(list, function (_, item) {
      if (item.name === name) { product = item; return false; }
    });
    if (product) window.toggleWishlist(product);

    // Animate out
    var $card = $(this).closest('.wl-card');
    $card.animate({ opacity: 0, transform: 'scale(0.9)' }, 300, function () {
      $card.remove();
      renderWishlist();
    });
    showToast('Removed from wishlist');
  });

  // ---- ADD TO CART FROM WISHLIST ----
  $(document).on('click', '.wl-add-cart-btn', function () {
    var product = JSON.parse($(this).attr('data-product'));
    window.addToCart(product);
  });

  // ---- ADD ALL TO CART ----
  $(document).on('click', '#wlAddAllToCart', function () {
    var wishlist = window.getWishlist();
    if (wishlist.length === 0) { showToast('Wishlist is empty!'); return; }
    $.each(wishlist, function (_, item) {
      window.addToCart(item);
    });
    showToast('All ' + wishlist.length + ' items added to cart! \uD83D\uDED2');
  });

  // ---- CLEAR ALL ----
  $(document).on('click', '#wlClearAll', function () {
    var wishlist = window.getWishlist();
    if (wishlist.length === 0) { showToast('Wishlist is already empty!'); return; }
    if (!confirm('Remove all ' + wishlist.length + ' items from your wishlist?')) return;
    localStorage.setItem('plantora-wishlist', '[]');
    renderWishlist();
    showToast('Wishlist cleared');
  });

  // ---- SUGGESTIONS ----
  function renderSuggestions(wishlist) {
    var wishNames = wishlist.map(function (w) { return w.name; });
    var suggestions = allSuggestions.filter(function (s) {
      return wishNames.indexOf(s.name) === -1;
    });

    // Shuffle and take 4
    suggestions.sort(function () { return 0.5 - Math.random(); });
    suggestions = suggestions.slice(0, 4);

    var $grid = $('#wlSuggestions');
    $grid.empty();

    if (suggestions.length === 0) {
      $('#suggestionsSection').hide();
      return;
    }

    $.each(suggestions, function (_, s) {
      $grid.append(
        '<div class="wl-sug-card" data-product=\'' + JSON.stringify(s).replace(/'/g, "\\'") + '\'>' +
          '<div class="wl-sug-img"><img src="' + s.img + '" alt="' + s.name + '"></div>' +
          '<div class="wl-sug-body">' +
            '<h5>' + s.name + '</h5>' +
            '<span>PKR ' + s.price.toLocaleString() + '</span>' +
          '</div>' +
        '</div>'
      );
    });
  }

  // Click suggestion → add to wishlist
  $(document).on('click', '.wl-sug-card', function () {
    var product = JSON.parse($(this).attr('data-product'));
    product.dateAdded = new Date().toLocaleDateString();
    var added = window.toggleWishlist(product);
    if (added) {
      showToast(product.name + ' added to wishlist! \u2764\uFE0F');
    }
    renderWishlist();
  });

  // Init
  renderWishlist();
});
