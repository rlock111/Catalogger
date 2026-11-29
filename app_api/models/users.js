const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose').default;

// No password field: passport-local-mongoose adds hash and salt
const userSchema = new Schema({
  email: { type: String, required: true, unique: true }
});

// Log in with email instead of the default username
userSchema.plugin(passportLocalMongoose, { usernameField: 'email' });

mongoose.model('User', userSchema);
