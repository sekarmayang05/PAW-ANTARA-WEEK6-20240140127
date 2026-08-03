// Data dummy user beserta role-nya
const users = [
  { username: "admin", password: "12345678", role: "admin" },
  { username: "user", password: "password123", role: "user" }
];

/**
 * Validates user login credentials and returns user data with role.
 *
 * @param {string} username - The provided username.
 * @param {string} password - The provided password.
 * @returns {Object|null} User object if credentials are valid, null otherwise.
 */
const loginUser = (username, password) => {
  const foundUser = users.find(
    (u) => u.username === username && u.password === password
  );
  
  if (foundUser) {
    // Kembalikan data user (tanpa password agar lebih aman)
    return { username: foundUser.username, role: foundUser.role };
  }
  return null;
};

module.exports = { loginUser };