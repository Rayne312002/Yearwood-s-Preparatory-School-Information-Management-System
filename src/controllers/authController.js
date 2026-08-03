const { loginUser, createUser } = require('../../services/userService');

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
  const { username, password, role, linkedId } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ error: 'Username, password, and role are required' });
  }

  try {
    const user = await createUser({ username, password, role, linkedId });
    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { login, register };