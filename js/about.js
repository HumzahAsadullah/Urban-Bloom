/* ==========================================
   URBAN BLOOM - ABOUT PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // Animated counters
  var counted = false;
  $(window).on('scroll', function () {
    if (counted) return;
    var $section = $('.about-stats-section');
    if (!$section.length) return;
    if ($(window).scrollTop() + $(window).height() > $section.offset().top + 60) {
      counted = true;
      $('.counter').each(function () {
        var $el = $(this);
        var target = parseInt($el.data('target'));
        $({ val: 0 }).animate({ val: target }, {
          duration: 2200,
          easing: 'swing',
          step: function () { $el.text(Math.floor(this.val).toLocaleString()); },
          complete: function () { $el.text(target.toLocaleString()); }
        });
      });
    }
  });

  // Timeline fade-in stagger
  $('.timeline-item').each(function (i) {
    var $item = $(this);
    $item.css({ opacity: 0, transform: 'translateY(30px)' });
    $(window).on('scroll', function () {
      if ($item.css('opacity') === '1') return;
      if ($(window).scrollTop() + $(window).height() > $item.offset().top + 40) {
        setTimeout(function () {
          $item.animate({ opacity: 1 }, 500);
          $item.css('transform', 'translateY(0)');
        }, i * 150);
      }
    });
  });
});
