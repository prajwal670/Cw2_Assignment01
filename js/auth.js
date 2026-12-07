/* js/auth.js – log in and sign up page (account.html)

   Note: this is a demo. There is no server, so accounts are saved in
   localStorage. A real website would check passwords on a server. */

$(document).ready(function () {

  // ---------- Get and save the list of users ----------

  function getUsers() {
    var saved = localStorage.getItem('nutriplanUsers');
    if (saved === null) {
      return [];                 // no users yet → empty list
    }
    return JSON.parse(saved);    // turn the saved text back into a list
  }

  function saveUsers(users) {
    localStorage.setItem('nutriplanUsers', JSON.stringify(users));
  }

  // ---------- Show an error under a box ----------

  function showError(boxId, message) {
    $('#' + boxId).addClass('is-invalid');      // red border
    $('#' + boxId + 'Error').text(message);     // text under the box
  }

  function clearErrors() {
    $('.is-invalid').removeClass('is-invalid');
    $('.field-error').text('');
    $('#loginMessage').removeClass('error').text('');
  }

  // ---------- Switch between the Log in and Sign up tabs ----------

  $('#loginTab').click(function () {
    $('#loginTab').addClass('active');
    $('#signupTab').removeClass('active');
    $('#loginPanel').show();
    $('#signupPanel').hide();
  });

  $('#signupTab').click(function () {
    $('#signupTab').addClass('active');
    $('#loginTab').removeClass('active');
    $('#signupPanel').removeAttr('hidden').show();
    $('#loginPanel').hide();
  });

  // The "Sign up" button in the menu goes to account.html#signup
  if (window.location.hash === '#signup') {
    $('#signupTab').click();
  }

  // ---------- SIGN UP ----------

  $('#signupForm').submit(function (event) {
    event.preventDefault();      // stop the page from reloading
    clearErrors();

    var name = $('#signupName').val().trim();
    var email = $('#signupEmail').val().trim().toLowerCase();
    var password = $('#signupPassword').val();
    var confirm = $('#signupConfirm').val();
    var isValid = true;

    // 1. Check each box
    if (name.length < 2) {
      showError('signupName', 'Enter your full name.');
      isValid = false;
    }

    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      showError('signupEmail', 'Enter a valid email address.');
      isValid = false;
    }

    if (password.length < 8) {
      showError('signupPassword', 'Password must be at least 8 characters.');
      isValid = false;
    }

    if (password !== confirm) {
      showError('signupConfirm', 'The passwords do not match.');
      isValid = false;
    }

    // 2. Check the email is not already used
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        showError('signupEmail', 'This email already has an account.');
        isValid = false;
      }
    }

    // 3. Stop here if something is wrong
    if (isValid === false) {
      return;
    }

    // 4. Save the new user and log them in
    var newUser = { name: name, email: email, password: password };
    users.push(newUser);
    saveUsers(users);
    var loggedIn = { name: name, email: email };      // don't keep the password here
    sessionStorage.setItem('nutriplanCurrentUser', JSON.stringify(loggedIn));

    showToast('Welcome to NutriPlan, ' + name + '!');
    setTimeout(function () {
      window.location.href = 'planner.html';    // go to the planner after 1 second
    }, 1000);
  });

  // Show or hide the passwords
  $('#showPasswords').change(function () {
    if ($(this).is(':checked')) {
      $('#signupPassword, #signupConfirm').attr('type', 'text');
    } else {
      $('#signupPassword, #signupConfirm').attr('type', 'password');
    }
  });

  // ---------- LOG IN ----------

  $('#loginForm').submit(function (event) {
    event.preventDefault();
    clearErrors();

    var email = $('#loginEmail').val().trim().toLowerCase();
    var password = $('#loginPassword').val();

    // 1. Check the boxes are filled in
    if (email === '' || password === '') {
      $('#loginMessage').addClass('error').text('Enter your email and password.');
      return;
    }

    // 2. Look for a user with this email and password
    var users = getUsers();
    var foundUser = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        foundUser = users[i];
      }
    }

    // 3. No match → show a message
    if (foundUser === null) {
      $('#loginMessage').addClass('error').text('Email or password is incorrect.');
      return;
    }

    // 4. Match → log them in
    //    "Keep me logged in" ticked → localStorage (stays after closing the browser)
    //    not ticked                → sessionStorage (cleared when the browser closes)
    var loggedIn = { name: foundUser.name, email: foundUser.email };
    if ($('#rememberMe').is(':checked')) {
      localStorage.setItem('nutriplanCurrentUser', JSON.stringify(loggedIn));
    } else {
      sessionStorage.setItem('nutriplanCurrentUser', JSON.stringify(loggedIn));
    }

    showToast('Welcome back, ' + foundUser.name + '!');
    setTimeout(function () {
      window.location.href = 'index.html';
    }, 1000);
  });

});