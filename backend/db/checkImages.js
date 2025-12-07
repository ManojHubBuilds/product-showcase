// // Load the real DB connection (correct path)
// const db = require('../src/config/db');

// // Query to view stored image URLs
// db.all('SELECT id, name, image_url FROM products', [], (err, rows) => {
//   if (err) {
//     console.error('ERROR:', err);
//     process.exit(1);
//   }

//   console.log('\n=== STORED PRODUCT IMAGE URLs ===\n');

//   if (!rows.length) {
//     console.log('No products found.');
//   }

//   rows.forEach(row => {
//     console.log(`${row.id} | ${row.name} | ${row.image_url}`);
//   });

//   console.log('\n=== END ===\n');
//   process.exit(0);
// });


const path = require('path');
const { db, all } = require('../src/config/db');

// Ensure correct DB path is displayed
console.log("Using SQLite file:", path.join(__dirname, 'database.sqlite'));

(async () => {
  try {
    console.log("\nConnected successfully. Fetching stored images...\n");

    const rows = await all('SELECT id, name, image_url FROM products');

    if (rows.length === 0) {
      console.log("No products found in database.");
      process.exit(0);
    }

    console.log("=== PRODUCTS IN DATABASE ===\n");

    rows.forEach(row => {
      console.log(`${row.id} | ${row.name} | ${row.image_url}`);
    });

    console.log("\n=== END ===\n");

    db.close();
    process.exit(0);

  } catch (err) {
    console.error("ERROR WHILE FETCHING:", err);
    process.exit(1);
  }
})();
