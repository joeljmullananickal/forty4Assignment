const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'users.db');

const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err.message);
        reject(err);
        return;
      }
      console.log('Connected to SQLite database');
    });

    // Create users table
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        company TEXT NOT NULL,
        address_street TEXT NOT NULL,
        address_city TEXT NOT NULL,
        address_zip TEXT NOT NULL,
        geo_lat REAL NOT NULL,
        geo_lng REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    db.run(createUsersTable, (err) => {
      if (err) {
        console.error('Error creating users table:', err.message);
        reject(err);
        return;
      }
      console.log('Users table created or already exists');
      
      // Insert sample data if table is empty
      db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
        if (err) {
          console.error('Error checking users count:', err.message);
          reject(err);
          return;
        }
        
        if (row.count === 0) {
          const sampleUsers = [
            {
              name: 'John Doe',
              email: 'john.doe@example.com',
              phone: '+1-555-0123',
              company: 'Tech Corp',
              address_street: '123 Main St',
              address_city: 'New York',
              address_zip: '10001',
              geo_lat: 40.7128,
              geo_lng: -74.0060
            },
            {
              name: 'Jane Smith',
              email: 'jane.smith@example.com',
              phone: '+1-555-0456',
              company: 'Design Inc',
              address_street: '456 Oak Ave',
              address_city: 'Los Angeles',
              address_zip: '90210',
              geo_lat: 34.0522,
              geo_lng: -118.2437
            }
          ];

          const insertSample = db.prepare(`
            INSERT INTO users (name, email, phone, company, address_street, address_city, address_zip, geo_lat, geo_lng)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);

          sampleUsers.forEach(user => {
            insertSample.run([
              user.name,
              user.email,
              user.phone,
              user.company,
              user.address_street,
              user.address_city,
              user.address_zip,
              user.geo_lat,
              user.geo_lng
            ]);
          });

          insertSample.finalize();
          console.log('Sample users inserted');
        }
        
        resolve(db);
      });
    });
  });
};

module.exports = { initializeDatabase };
