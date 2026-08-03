/**
 * Middleware untuk membatasi akses berdasarkan role (RBAC).
 * 
 * @param {string} requiredRole - Role yang diizinkan untuk mengakses route (contoh: 'admin')
 * @returns {Function} Express middleware
 */
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    // Asumsi: role disimpan di dalam cookie saat proses login berhasil
    const userRole = req.cookies.user_role; 

    // Jika user tidak memiliki role atau rolenya tidak sesuai dengan yang dibutuhkan
    if (!userRole || userRole !== requiredRole) {
      return res.status(403).render('error', { 
        message: "Akses Ditolak: Anda tidak memiliki hak akses ke halaman ini." 
      });
      // Atau bisa juga di-redirect ke dashboard biasa: return res.redirect('/dashboard');
    }

    // Jika sesuai, silakan lanjut
    next();
  };
};

module.exports = roleMiddleware;