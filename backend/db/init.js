const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, 'database.sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  console.log('Running schema...');
  db.exec(schemaSql, (err) => {
    if (err) {
      console.error('Error running schema.sql:', err);
      process.exit(1);
    }
    console.log('Schema created.');

    console.log('Seeding data...');
    db.exec(seedSql, (err2) => {
      if (err2) {
        console.error('Error running seed.sql:', err2);
        process.exit(1);
      }
      console.log('Seed data inserted.');
      db.close();
    });
  });
});
