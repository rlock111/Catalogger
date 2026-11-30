const mongoose = require('mongoose');
const User = mongoose.model('User');

const register = async function (req, res) {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }
  try {
    // passport-local-mongoose hashes and salts the password
    const user = await User.register(
      new User({ email: req.body.email }),
      req.body.password
    );
    res.status(201).json({ _id: user._id, email: user.email });
  } catch (err) {
    res.status(400).json({ message: "Error registering user", error: err.message });
  }
};

const login = async function (req, res) {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }
  try {
    // passport-local-mongoose checks the password against the hash and salt
    const { user, error } = await User.authenticate()(req.body.email, req.body.password);
    if (!user) {
      return res.status(401).json({ message: error ? error.message : "Login failed" });
    }
    res.status(200).json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  register,
  login
};
