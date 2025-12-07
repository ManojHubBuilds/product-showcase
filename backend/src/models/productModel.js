// const { all, get } = require('../config/db');

// // Get list of products with optional filters and pagination
// async function getProducts({ search, category, page = 1, limit = 10 }) {
//   const offset = (page - 1) * limit;
//   const whereClauses = [];
//   const params = [];

//   if (search) {
//     whereClauses.push('LOWER(name) LIKE ?');
//     params.push(`%${search.toLowerCase()}%`);
//   }

//   // if (category) {
//   //   whereClauses.push('LOWER(category) = ?');
//   //   params.push(category.toLowerCase());
//   // }

//   if (category) {
//   whereClauses.push('LOWER(category) LIKE ?');
//   params.push(`%${category.toLowerCase().trim()}%`);
// }


//   const whereSql = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

//   // Count total
//   const countRow = await get(
//     `SELECT COUNT(*) AS total FROM products ${whereSql}`,
//     params
//   );

//   // Fetch page
//   const rows = await all(
//     `SELECT * FROM products
//      ${whereSql}
//      ORDER BY created_at DESC
//      LIMIT ? OFFSET ?`,
//     [...params, Number(limit), Number(offset)]
//   );

//   return {
//     products: rows,
//     pagination: {
//       page: Number(page),
//       limit: Number(limit),
//       total: countRow ? countRow.total : 0
//     }
//   };
// }

// async function getProductById(id) {
//   return get('SELECT * FROM products WHERE id = ?', [id]);
// }

// module.exports = {
//   getProducts,
//   getProductById
// };


const { all, get } = require('../config/db');

// Get list of products with optional filters and pagination
async function getProducts({ search, category, page = 1, limit = 10 }) {
  const offset = (page - 1) * limit;
  const whereClauses = [];
  const params = [];

  // 🔥 Normalize search & category to avoid mismatch issues
  const normalizedSearch = search ? search.toLowerCase().trim() : '';
  const normalizedCategory = category ? category.toLowerCase().trim() : '';

  // 🔍 Flexible search matching (partial + case-insensitive)
  if (normalizedSearch) {
    whereClauses.push('LOWER(name) LIKE ?');
    params.push(`%${normalizedSearch}%`);
  }

  // 🔍 Flexible category matching (LIKE instead of =)
  if (normalizedCategory) {
    whereClauses.push('LOWER(category) LIKE ?');
    params.push(`%${normalizedCategory}%`);
  }

  const whereSql = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

  // Count total rows
  const countRow = await get(
    `SELECT COUNT(*) AS total FROM products ${whereSql}`,
    params
  );

  // Fetch paginated rows
  const rows = await all(
    `SELECT * FROM products
     ${whereSql}
     ORDER BY created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );

  return {
    products: rows,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total: countRow ? countRow.total : 0
    }
  };
}

async function getProductById(id) {
  return get('SELECT * FROM products WHERE id = ?', [id]);
}

module.exports = {
  getProducts,
  getProductById
};
