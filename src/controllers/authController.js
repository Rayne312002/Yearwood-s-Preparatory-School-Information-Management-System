const { loginUser, createUser, resetPasswordByUsername } = require('../services/userService');

async function login(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  try {
    const { user, token } = await loginUser({ username, password });
    res.status(200).json({ message: 'Login successful', user, token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

async function register(req, res) {
  const { username, password, role, first_name, last_name, email, phone } = req.body;
  if (!username || !password || !role || !first_name || !last_name) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const user = await createUser({ username, password, role, first_name, last_name, email, phone });
    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
async function forgotPassword(req, res) {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }
  try {
    const tempPassword = await resetPasswordByUsername({ username });
    res.status(200).json({ message: 'Password reset', tempPassword });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { login, register, forgotPassword };