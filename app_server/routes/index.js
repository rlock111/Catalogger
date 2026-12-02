const express = require('express');
const router = express.Router();
const passport = require('passport');
const ctrlAuth = require('../controllers/auth');
const ctrlReviews = require('../controllers/reviews');

// route-specific middleware: only let logged in users through
const isLoggedIn = function (req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

router.get('/', ctrlAuth.homeRedirect);
router.get('/register', ctrlAuth.registerForm);
router.post('/register', ctrlAuth.doRegister);
router.get('/login', ctrlAuth.loginForm);
router.post('/login', passport.authenticate('local', { failureRedirect: '/login', failureMessage: true }), ctrlAuth.doLogin);
router.get('/logout', ctrlAuth.logout);
router.get('/reviews', isLoggedIn, ctrlReviews.reviewsList);

module.exports = router;
