const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');

async function createUser({ username, password, role, linkedId }) {
  const password_hash = await bcrypt.hash(password, 10);

  let student_id = null;
  let parent_id = null;
  let staff_id = null;

  if (role === 'Student') student_id = linkedId;
  else if (role === 'Parent') parent_id = linkedId;
  else if (role === 'Teacher' || role === 'Admin') staff_id = linkedId;

  const result = await pool.query(
    `INSERT INTO Users (username, password_hash, role, student_id, parent_id, staff_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING user_id, username, role`,
    [username, password_hash, role, student_id, parent_id, staff_id]
  );

  return result.rows[0];
}

async function loginUser({ username, password }) {
  const result = await pool.query(
    `SELECT * FROM Users WHERE username = $1`,
    [username]
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error('Invalid username or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);

  if (!passwordMatches) {
    throw new Error('Invalid username or password');
  }

  const { password_hash, ...safeUser } = user;

  const token = jwt.sign(
    { user_id: safeUser.user_id, role: safeUser.role },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );

  return { user: safeUser, token };
}

module.exports = { createUser, loginUser };