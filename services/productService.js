const fs = require('fs');
const path = require('path');

/**
 * Mengambil data produk dari file JSON.
 * @returns {Array} Daftar produk
 */
const fetchProductsFromAPI = () => {
  try {
    const dataPath = path.join(__dirname, '../data/dataproduct.json');
    const rawData = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error("Gagal membaca data produk:", error);
    return [];
  }
};

module.exports = {
  fetchProductsFromAPI,
};