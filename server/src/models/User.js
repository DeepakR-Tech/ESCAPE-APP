const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email',
    ],
  },
  phoneNumber: {
    type: String,
    unique: true,
    sparse: true,
  },
  otp: String,
  otpExpires: Date,
  password: {
    type: String,
    required: false,
    minlength: 6,
    select: false,
  },
  role: {
    type: String,
    enum: ['USER', 'GUIDE', 'ADMIN'],
    default: 'USER',
  },
  isApproved: {
    type: Boolean,
    default: function() {
      // If role is GUIDE, default to false. Otherwise true (for USER/ADMIN)
      return this.role !== 'GUIDE';
    },
  },
  assignedGuide: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Encrypt password using bcrypt
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
