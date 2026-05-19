/* ==========================================
   URBAN BLOOM - PRICING PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  var isYearly = false;
  var selectedPlan = null;
  var selectedPrice = 0;

  var plans = {
    free:     { monthly: 0,    yearly: 0 },
    pro:      { monthly: 1999, yearly: 17990 },
    ultimate: { monthly: 4999, yearly: 44990 }
  };

  // ---- TOGGLE BILLING ----
  $(document).on('click', '.toggle-switch', function () {
    isYearly = !isYearly;
    $(this).toggleClass('active');
    if (isYearly) {
      $('.monthly-label').removeClass('active-toggle');
      $('.yearly-label').addClass('active-toggle');
    } else {
      $('.yearly-label').removeClass('active-toggle');
      $('.monthly-label').addClass('active-toggle');
    }
    updatePrices();
  });

  function updatePrices() {
    var period = isYearly ? '/year' : '/month';
    $('#priceFree').html('<span class="currency">PKR </span><span class="amount">0</span><span class="period"> ' + period + '</span>');
    var proP = isYearly ? plans.pro.yearly : plans.pro.monthly;
    $('#pricePro').html('<span class="currency">PKR </span><span class="amount">' + proP.toLocaleString() + '</span><span class="period"> ' + period + '</span>');
    var ultP = isYearly ? plans.ultimate.yearly : plans.ultimate.monthly;
    $('#priceUltimate').html('<span class="currency">PKR </span><span class="amount">' + ultP.toLocaleString() + '</span><span class="period"> ' + period + '</span>');
  }

  // ---- SELECT PLAN ----
  $(document).on('click', '.plan-select-btn', function () {
    var plan = $(this).data('plan');

    if (plan === 'free') {
      localStorage.setItem('plantora-plan', 'free');
      showToast('Free plan activated! \uD83C\uDF31');
      return;
    }

    // Must be logged in for paid plans
    if (!window.isLoggedIn()) {
      showToast('Please sign in to subscribe! \uD83D\uDD10');
      setTimeout(function () { window.location.href = 'login.html'; }, 1500);
      return;
    }

    // Store selected plan and open payment modal
    selectedPlan = plan;
    selectedPrice = isYearly ? plans[plan].yearly : plans[plan].monthly;
    var label = plan.charAt(0).toUpperCase() + plan.slice(1);
    $('#planPaymentLabel').text(label + ' Plan' + (isYearly ? ' (Yearly)' : ' (Monthly)'));
    $('#planPaymentAmount').text('PKR ' + selectedPrice.toLocaleString());
    $('#planPaymentForm').show();
    $('#planPaymentSuccess').hide();
    $('#planPaymentModal').addClass('show');
    $('body').css('overflow', 'hidden');
  });

  // Close plan payment modal
  $(document).on('click', '#closePlanPayment', function () {
    $('#planPaymentModal').removeClass('show');
    $('body').css('overflow', '');
  });

  // Confirm plan payment
  $(document).on('click', '#confirmPlanPayment', function () {
    var card = $('#planCardNumber').val().trim();
    var expiry = $('#planExpiry').val().trim();
    var cvv = $('#planCvv').val().trim();
    var email = $('#planPayEmail').val().trim();

    if (!card || !expiry || !cvv || !email) {
      showToast('Please fill all payment fields!');
      return;
    }

    // Save plan
    localStorage.setItem('plantora-plan', selectedPlan);

    // Reward coins
    var coinsReward = selectedPlan === 'pro' ? 3 : 8;
    var wallet = window.getWallet();
    wallet.coins = (wallet.coins || 0) + coinsReward;
    wallet.history = wallet.history || [];
    wallet.history.push({
      type: selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1) + ' Subscription',
      amount: '+' + coinsReward + ' coins bonus',
      date: new Date().toLocaleDateString()
    });
    window.saveWallet(wallet);

    // Show success
    var orderId = 'UB-SUB-' + Math.floor(Math.random() * 900000 + 100000);
    $('#planOrderId').text(orderId);
    $('#planInvoiceAmount').text('PKR ' + selectedPrice.toLocaleString());
    $('#planInvoiceDate').text(new Date().toLocaleDateString());
    $('#planCoinsEarned').text('+' + coinsReward + ' coins');

    $('#planPaymentForm').hide();
    $('#planPaymentSuccess').show();
    window.launchConfetti();
  });

  // ---- FAQ ----
  $(document).on('click', '.faq-question', function () {
    var $item = $(this).closest('.faq-item');
    var wasOpen = $item.hasClass('open');
    $('.faq-item').removeClass('open');
    if (!wasOpen) $item.addClass('open');
  });

  // Highlight current plan
  var currentPlan = localStorage.getItem('plantora-plan') || 'free';
  $('.plan-select-btn[data-plan="' + currentPlan + '"]').text('Current Plan').css('opacity', '0.6').prop('disabled', true);
});
