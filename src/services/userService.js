const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../../db');

async function createUser({ username, password, role, first_name, last_name, email, phone }) {
  const password_hash = await bcrypt.hash(password, 10);
  let student_id = null;
  let parent_id = null;
  let staff_id = null;

  if (role === 'Parent') {
    const profile = await pool.query(
      `INSERT INTO parents (first_name, last_name, email, phone)
       VALUES ($1, $2, $3, $4) RETURNING parent_id`,
      [first_name, last_name, email, phone]
    );
    parent_id = profile.rows[0].parent_id;
  } else if (role === 'Teacher' || role === 'Admin' || role === 'Daycare Attendant') {
    const profile = await pool.query(
      `INSERT INTO staff (first_name, last_name, email, role)
       VALUES ($1, $2, $3, $4) RETURNING staff_id`,
      [first_name, last_name, email, role]
    );
    staff_id = profile.rows[0].staff_id;
  } else {
    throw new Error('Invalid role');
  }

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

async function resetPasswordByUsername({ username }) {
  const result = await pool.query(`SELECT user_id FROM Users WHERE username = $1`, [username]);
  const user = result.rows[0];
  if (!user) {
    throw new Error('No account found with that username');
  }
 
  const tempPassword = Math.random().toString(36).slice(-10);
  const password_hash = await bcrypt.hash(tempPassword, 10);
 
  await pool.query(`UPDATE Users SET password_hash = $1 WHERE user_id = $2`, [password_hash, user.user_id]);
 
  return tempPassword;
}
 


module.exports = { createUser, loginUser, resetPasswordByUsername };
