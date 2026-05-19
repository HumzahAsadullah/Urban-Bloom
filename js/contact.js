/* ==========================================
   URBAN BLOOM - CONTACT PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // ---- CONTACT FORM ----
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    var name = $('#contactName').val().trim();
    var email = $('#contactEmail').val().trim();
    var subject = $('#contactSubject').val();
    var message = $('#contactMessage').val().trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields!');
      return;
    }

    if (!subject) {
      showToast('Please select a subject topic.');
      return;
    }

    // Simulate sending
    var $btn = $('#contactForm button[type="submit"]');
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Sending...').prop('disabled', true);

    setTimeout(function () {
      // Save message to localStorage for demo
      var messages = JSON.parse(localStorage.getItem('plantora-messages') || '[]');
      messages.push({
        name: name,
        email: email,
        phone: $('#contactPhone').val().trim(),
        subject: subject,
        message: message,
        date: new Date().toLocaleString()
      });
      localStorage.setItem('plantora-messages', JSON.stringify(messages));

      // Show success
      $('#contactForm').hide();
      $('#formSuccess').show();
      showToast('Message sent successfully! We\'ll reply within 24 hours.');
    }, 1800);
  });

  // Send another message
  $('#sendAnother').on('click', function () {
    $('#formSuccess').hide();
    $('#contactForm').show();
    $('#contactForm')[0].reset();
    var $btn = $('#contactForm button[type="submit"]');
    $btn.html('<i class="fas fa-paper-plane"></i> Send Message').prop('disabled', false);
  });

  // ---- FAQ ACCORDION ----
  $(document).on('click', '.faq-question', function () {
    var $item = $(this).closest('.faq-item');
    var wasOpen = $item.hasClass('open');
    $('.faq-item').removeClass('open');
    if (!wasOpen) $item.addClass('open');
  });

});
