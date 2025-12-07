const { run, all } = require('../config/db');

async function createEnquiry({ product_id, name, email, phone, message }) {
  const result = await run(
    `INSERT INTO enquiries (product_id, name, email, phone, message)
     VALUES (?, ?, ?, ?, ?)`,
    [product_id || null, name, email, phone || null, message]
  );

  return {
    id: result.id,
    product_id,
    name,
    email,
    phone,
    message
  };
}

async function getEnquiries() {
  // Join with products for nicer admin view (product name)
  const rows = await all(
    `SELECT e.id, e.product_id, p.name AS product_name,
            e.name, e.email, e.phone, e.message, e.created_at
     FROM enquiries e
     LEFT JOIN products p ON e.product_id = p.id
     ORDER BY e.created_at DESC`
  );

  return rows;
}

module.exports = {
  createEnquiry,
  getEnquiries
};
