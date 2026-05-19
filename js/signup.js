$(document).ready(function() {
  $('#signupForm').on('submit', function(e) {
    e.preventDefault();
    var fullName = $('#fullName').val().trim();
    var username = $('#username').val().trim();
    var email = $('#email').val().trim();
    var phone = $('#phone').val().trim();
    var password = $('#password').val();
    var confirmPassword = $('#confirmPassword').val();

    if (!fullName || !username || !email || !password) {
      $('#signupError').text('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      $('#signupError').text('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      $('#signupError').text('Passwords do not match.');
      return;
    }

    var users = JSON.parse(localStorage.getItem('plantora-users') || '[]');
    var exists = false;
    $.each(users, function(_, u) {
      if (u.email === email || u.username === username) { exists = true; return false; }
    });

    if (exists) {
      $('#signupError').text('Email or username already exists.');
      return;
    }

    users.push({ fullName: fullName, username: username, email: email, phone: phone, password: password });
    localStorage.setItem('plantora-users', JSON.stringify(users));

    // Initialize coins
    var wallet = { coins: 2 };
    localStorage.setItem('plantora-wallet', JSON.stringify(wallet));

    showToast('Account created successfully! 🌿');
    setTimeout(function() { window.location.href = 'login.html'; }, 1500);
  });

  $('.btn-google').on('click', function() {
    showToast('Google sign-in coming soon! 🌿');
  });
});
