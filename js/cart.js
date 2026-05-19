/* ==========================================
   URBAN BLOOM - CART PAGE JS (jQuery)
   ==========================================
   COIN RULES:
   • You can buy any amount — no minimum purchase
   • To USE COINS: minimum PKR 5,000 purchase required
   • 1 coin allowed per every PKR 5,000 spent
   • 1 coin = PKR 1,000 discount
   • Under PKR 5,000: checkout works, coins disabled
   ========================================== */
$(document).ready(function () {
  var savedForLater = JSON.parse(localStorage.getItem('plantora-saved-later') || '[]');
  var appliedCoins = 0;

  function getCart() { return JSON.parse(localStorage.getItem('plantora-cart') || '[]'); }
  function saveCart(cart) { localStorage.setItem('plantora-cart', JSON.stringify(cart)); }

  // Calculate max coins allowed for a given subtotal
  function maxCoinsAllowed(subtotal) {
    if (subtotal < 5000) return 0;          // must reach PKR 5,000 minimum
    return Math.floor(subtotal / 5000);     // 1 coin per 5,000 PKR
  }

  function renderCart() {
    var cart = getCart();
    var $items = $('#cartItems');
    $items.empty();

    if (cart.length === 0) {
      $items.html(
        '<div class="cart-empty">' +
          '<i class="fas fa-shopping-cart"></i>' +
          '<h3>Your Cart is Empty</h3>' +
          '<p>Browse our shop and add some green goodness!</p>' +
          '<a href="shop.html" class="btn btn-primary"><i class="fas fa-store"></i> Go to Shop</a>' +
        '</div>'
      );
      updateSummary(cart);
      return;
    }

    $.each(cart, function (i, item) {
      var el = $(
        '<div class="cart-item">' +
          '<div class="cart-item-img"><img src="' + (item.img || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop') + '" alt="' + item.name + '"></div>' +
          '<div class="cart-item-info">' +
            '<h4>' + item.name + '</h4>' +
            '<p>' + (item.category || 'Plant') + '</p>' +
            '<div class="cart-qty">' +
              '<button class="qty-minus" data-idx="' + i + '"><i class="fas fa-minus"></i></button>' +
              '<span>' + (item.qty || 1) + '</span>' +
              '<button class="qty-plus" data-idx="' + i + '"><i class="fas fa-plus"></i></button>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item-price">PKR ' + ((item.price || 0) * (item.qty || 1)).toLocaleString() + '</div>' +
          '<div class="cart-item-actions">' +
            '<button class="cart-remove" data-idx="' + i + '"><i class="fas fa-trash"></i> Remove</button>' +
            '<button class="cart-save-later" data-idx="' + i + '"><i class="fas fa-bookmark"></i> Save Later</button>' +
          '</div>' +
        '</div>'
      );
      $items.append(el);
    });

    updateSummary(cart);
  }

  function updateSummary(cart) {
    var subtotal = 0;
    $.each(cart, function (_, item) { subtotal += (item.price || 0) * (item.qty || 1); });
    var delivery = subtotal > 3000 ? 0 : 200;

    // Coin logic: 1 coin per PKR 5,000
    var maxCoins = maxCoinsAllowed(subtotal);
    var effectiveCoins = Math.min(appliedCoins, maxCoins);   // clamp to allowed
    var coinDiscount = effectiveCoins * 1000;                 // 1 coin = 1,000 PKR off
    var total = Math.max(0, subtotal + delivery - coinDiscount);

    $('#subtotal').text('PKR ' + subtotal.toLocaleString());
    $('#delivery').text(delivery === 0 ? 'Free' : 'PKR ' + delivery);

    if (effectiveCoins > 0) {
      $('.coin-discount').show();
      $('#coinDiscount').text('-PKR ' + coinDiscount.toLocaleString());
    } else {
      $('.coin-discount').hide();
    }
    $('#totalPrice').text('PKR ' + total.toLocaleString());

    // Update coin info
    var wallet = window.getWallet();
    $('#availableCoins').text(wallet.coins || 0);
    $('#maxCoinsInfo').text(maxCoins);

    // Show/hide minimum purchase warning
    if (subtotal > 0 && subtotal < 5000) {
      $('#coinMinWarning').show();
      $('#coinsToApply').prop('disabled', true);
      $('#applyCoins').prop('disabled', true).css('opacity', 0.5);
    } else {
      $('#coinMinWarning').hide();
      $('#coinsToApply').prop('disabled', false);
      $('#applyCoins').prop('disabled', false).css('opacity', 1);
    }
  }

  renderCart();

  // Qty controls
  $(document).on('click', '.qty-plus', function () {
    var cart = getCart(); var idx = $(this).data('idx');
    cart[idx].qty = (cart[idx].qty || 1) + 1;
    saveCart(cart); renderCart();
  });

  $(document).on('click', '.qty-minus', function () {
    var cart = getCart(); var idx = $(this).data('idx');
    if ((cart[idx].qty || 1) > 1) { cart[idx].qty--; } else { cart.splice(idx, 1); }
    saveCart(cart); renderCart();
  });

  $(document).on('click', '.cart-remove', function () {
    var cart = getCart(); cart.splice($(this).data('idx'), 1);
    saveCart(cart); renderCart(); showToast('Item removed 🗑️');
  });

  $(document).on('click', '.cart-save-later', function () {
    var cart = getCart(); var idx = $(this).data('idx');
    savedForLater.push(cart[idx]);
    cart.splice(idx, 1);
    saveCart(cart);
    localStorage.setItem('plantora-saved-later', JSON.stringify(savedForLater));
    renderCart(); renderSaved(); showToast('Saved for later! 🔖');
  });

  // ---- APPLY COINS (enforced rules) ----
  $('#applyCoins').on('click', function () {
    var coins = parseInt($('#coinsToApply').val()) || 0;
    var wallet = window.getWallet();
    var cart = getCart();
    var subtotal = 0;
    $.each(cart, function (_, item) { subtotal += (item.price || 0) * (item.qty || 1); });

    // Rule 1: minimum PKR 5,000
    if (subtotal < 5000) {
      showToast('Minimum PKR 5,000 purchase required to use coins! 🛒');
      return;
    }

    // Rule 2: max 1 coin per 5,000 PKR
    var maxCoins = maxCoinsAllowed(subtotal);
    if (coins > maxCoins) {
      showToast('Maximum ' + maxCoins + ' coin' + (maxCoins !== 1 ? 's' : '') + ' allowed for PKR ' + subtotal.toLocaleString() + ' order (1 coin per PKR 5,000)');
      return;
    }

    // Rule 3: user must actually have enough coins
    if (coins > (wallet.coins || 0)) {
      showToast('Not enough coins! You have ' + (wallet.coins || 0) + ' coins.');
      return;
    }

    if (coins < 0) return;

    appliedCoins = coins;
    renderCart();
    var discount = coins * 1000;
    showToast(coins + ' coin' + (coins !== 1 ? 's' : '') + ' applied → PKR ' + discount.toLocaleString() + ' discount! 🪙');
  });

  // ---- CHECKOUT ----
  $('#checkoutBtn').on('click', function () {
    // Must be logged in
    if (!window.isLoggedIn()) {
      showToast('Please sign in to checkout! \uD83D\uDD10');
      setTimeout(function () { window.location.href = 'login.html'; }, 1500);
      return;
    }

    var cart = getCart();
    if (cart.length === 0) { showToast('Cart is empty!'); return; }

    // No minimum — user can buy any amount
    // Coins are only available if subtotal >= 5,000 (handled in applyCoins)
    // If coins were applied but subtotal dropped below 5k, reset them
    var subtotal = 0;
    $.each(cart, function (_, item) { subtotal += (item.price || 0) * (item.qty || 1); });
    if (subtotal < 5000 && appliedCoins > 0) {
      appliedCoins = 0;
      renderCart();
      showToast('Coins removed — minimum PKR 5,000 required to use coins.');
      return;
    }

    $('#paymentModal').addClass('show');
    $('body').css('overflow', 'hidden');
  });

  $('#closePayment').on('click', function () {
    $('#paymentModal').removeClass('show');
    $('body').css('overflow', '');
  });

  $('#confirmPayment').on('click', function () {
    var card = $('#cardNumber').val().trim();
    var expiry = $('#expiry').val().trim();
    var cvv = $('#cvv').val().trim();
    var email = $('#payEmail').val().trim();
    if (!card || !expiry || !cvv || !email) { showToast('Please fill all payment fields!'); return; }

    var total = $('#totalPrice').text();
    var orderId = 'UB-' + Math.floor(Math.random() * 900000 + 100000);

    // Deduct coins if applied
    if (appliedCoins > 0) {
      var wallet = window.getWallet();
      wallet.coins -= appliedCoins;
      wallet.history = wallet.history || [];
      wallet.history.push({
        type: 'Coins Used (Order ' + orderId + ')',
        amount: '-' + appliedCoins + ' coin' + (appliedCoins !== 1 ? 's' : '') + ' (PKR ' + (appliedCoins * 1000).toLocaleString() + ' off)',
        date: new Date().toLocaleDateString()
      });
      window.saveWallet(wallet);
    }

    $('#orderId').text(orderId);
    $('#invoiceAmount').text(total);
    $('#invoiceDate').text(new Date().toLocaleDateString());

    $('#paymentForm').hide();
    $('#paymentSuccess').show();

    localStorage.setItem('plantora-cart', '[]');
    appliedCoins = 0;
    window.launchConfetti();
  });

  // ---- SAVED FOR LATER ----
  function renderSaved() {
    if (savedForLater.length === 0) { $('#savedLater').hide(); return; }
    $('#savedLater').show();
    var $items = $('#savedItems');
    $items.empty();
    $.each(savedForLater, function (i, item) {
      $items.append(
        '<div class="cart-item" style="flex-wrap:wrap;">' +
          '<div class="cart-item-img"><img src="' + (item.img || '') + '" alt="' + item.name + '"></div>' +
          '<div class="cart-item-info"><h4>' + item.name + '</h4><p>PKR ' + (item.price || 0).toLocaleString() + '</p></div>' +
          '<button class="btn btn-secondary move-to-cart" data-idx="' + i + '"><i class="fas fa-cart-plus"></i> Move to Cart</button>' +
        '</div>'
      );
    });
  }
  renderSaved();

  $(document).on('click', '.move-to-cart', function () {
    var idx = $(this).data('idx');
    window.addToCart(savedForLater[idx]);
    savedForLater.splice(idx, 1);
    localStorage.setItem('plantora-saved-later', JSON.stringify(savedForLater));
    renderCart(); renderSaved();
  });
});
