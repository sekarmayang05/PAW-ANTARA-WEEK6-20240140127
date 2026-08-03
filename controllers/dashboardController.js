const renderDashboard = (req, res) => {
  // Ambil role dari cookie yang disimpan saat login
  const userRole = req.cookies.user_role;
  const username = req.cookies.auth_token; // atau simpan username di cookie saat login jika perlu

  // Render file views/dashboard.ejs dan kirim data role
  res.render("dashboard", { 
    role: userRole, 
    username: username || "Pengguna" 
  });
};

module.exports = { renderDashboard };