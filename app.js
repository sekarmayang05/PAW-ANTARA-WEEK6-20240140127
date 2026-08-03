const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const logMiddleware = require("./middleware/logMiddleware");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware"); // <-- Ditambahkan untuk RBAC

const authController = require("./controllers/authController");
const productController = require("./controllers/productController");
const dashboardController = require("./controllers/dashboardController");

const productService = require("./services/productService");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public"))); // <-- Penting untuk melayani file static CSS/public
app.use(logMiddleware);

// Route Utama & Landing Page
app.get("/", productController.renderLanding);
app.get("/landing", productController.renderLanding);

// Route Autentikasi
app.get("/login", authController.renderLogin);
app.post("/login", authController.handleLogin);
app.get("/logout", authController.logout);

// Route Dashboard (Dilindungi authMiddleware)
app.get("/dashboard", authMiddleware, dashboardController.renderDashboard);

// Route Khusus Admin (Contoh penerapan roleMiddleware RBAC)
app.get("/admin/dashboard", authMiddleware, roleMiddleware("admin"), (req, res) => {
  res.send("Halaman khusus Administrator");
});

// Endpoint API sesuai instruksi Tugas Pertemuan 6 (Part 1)
app.get("/api/status", (req, res) => {
  res.json({ 
    status: "active", 
    message: "Server Asisten AI UMKM berjalan dengan baik",
    timestamp: new Date() 
  });
});

app.get("/api/produk", async (req, res) => {
  try {
    const products = await productService.getProductsFromFile();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Gagal memuat data produk" });
  }
});

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});