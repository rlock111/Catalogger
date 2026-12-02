const axios = require('axios');
const apiOptions = {
  server: 'http://localhost:3000'
};
if (process.env.NODE_ENV === 'production') {
  apiOptions.server = 'https://catalogger-rl.onrender.com';
}

const registerForm = function (req, res) {
  res.render('register', { title: 'Register' });
};

const loginForm = function (req, res) {
  // passport saves the failure message in the session (failureMessage: true)
  const messages = req.session.messages || [];
  const success = req.session.success;
  req.session.messages = [];
  req.session.success = null;
  res.render('login', {
    title: 'Login',
    error: messages.length ? 'Incorrect email or password' : null,
    success: success
  });
};

const homeRedirect = function (req, res) {
  res.redirect('/login');
};

/* POST 'Register' page */
const doRegister = async function (req, res) {
  const url = apiOptions.server + '/api/register';
  try {
    const response = await axios.post(url, {
      email: req.body.email,
      password: req.body.password
    });
    if (response.status === 201) {
      req.session.success = 'Account created, please log in';
      res.redirect('/login');
    }
  } catch (err) {
    // show the API error message on the register form instead of the error page
    const status = err.response ? err.response.status : 500;
    res.status(status).render('register', {
      title: 'Register',
      error: err.response ? err.response.data.message : 'Something went wrong, please try again',
      email: req.body.email
    });
  }
};

/* POST 'Login' page - passport.authenticate runs first in the route */
const doLogin = function (req, res) {
  res.redirect('/reviews');
};

/* GET 'Logout' */
const logout = function (req, res, next) {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    res.redirect('/login');
  });
};

module.exports = {
  registerForm,
  loginForm,
  homeRedirect,
  doRegister,
  doLogin,
  logout,
};
