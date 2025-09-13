const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Role = require('../models/Role');

exports.createUser = async (req, res) => {
  const { email, password, name } = req.body;
  const userExists = await User.exists({ email });
  if (userExists) return res.status(400).json({ msg: 'User already exists' });
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ email, password: hashedPassword, name });
  await newUser.save();
  res.status(201).json(newUser);
};