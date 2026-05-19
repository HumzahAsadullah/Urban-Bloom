$(document).ready(function() {
  // Check remember me
  var remembered = localStorage.getItem('plantora-remember');
  if (remembered) {
    var data = JSON.parse(remembered);
    $('#loginEmail').val(data.email);
    $('#rememberMe').prop('checked', true);
  }

  $('#loginForm').on('submit', function(e) {
    e.preventDefault();
    var email = $('#loginEmail').val().trim();
    var password = $('#loginPassword').val();

    if (!email || !password) {
      $('#loginError').text('Please fill in all fields.');
      return;
    }

    var users = JSON.parse(localStorage.getItem('plantora-users') || '[]');
    var found = null;
    $.each(users, function(_, u) {
      if ((u.email === email || u.username === email) && u.password === password) {
        found = u;
        return false;
      }
    });

    if (!found) {
      $('#loginError').text('Invalid email/username or password.');
      return;
    }

    localStorage.setItem('plantora-session', 'true');
    localStorage.setItem('plantora-current-user', JSON.stringify(found));

    if ($('#rememberMe').is(':checked')) {
      localStorage.setItem('plantora-remember', JSON.stringify({ email: email }));
    } else {
      localStorage.removeItem('plantora-remember');
    }

    showToast('Welcome back, ' + found.fullName + '! 🌿');
    setTimeout(function() { window.location.href = 'index.html'; }, 1200);
  });

  $('.btn-google').on('click', function() { showToast('Google sign-in coming soon! 🌿'); });
  
  $('.forgot-link').on('click', function(e) {
    e.preventDefault();
    showToast('Password reset link sent to your email! 📧');
  });
});
