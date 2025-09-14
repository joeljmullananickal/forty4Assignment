const express = require('express');
const { body, validationResult } = require('express-validator');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, '../database/users.db');

// Validation middleware
const validateUser = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').notEmpty().withMessage('Phone is required').trim(),
  body('company').notEmpty().withMessage('Company is required').trim(),
  body('address.street').notEmpty().withMessage('Street address is required').trim(),
  body('address.city').notEmpty().withMessage('City is required').trim(),
  body('address.zip').notEmpty().withMessage('ZIP code is required').trim(),
  body('geo.lat').isFloat().withMessage('Valid latitude is required'),
  body('geo.lng').isFloat().withMessage('Valid longitude is required')
];

// Helper function to get database connection
const getDb = () => {
  return new sqlite3.Database(dbPath);
};

// GET /api/users - Get all users
router.get('/', (req, res) => {
  const db = getDb();
  
  db.all(`
    SELECT 
      id, name, email, phone, company,
      address_street, address_city, address_zip,
      geo_lat, geo_lng, created_at, updated_at
    FROM users 
    ORDER BY created_at DESC
  `, (err, rows) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
    
    const users = rows.map(row => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      company: row.company,
      address: {
        street: row.address_street,
        city: row.address_city,
        zip: row.address_zip
      },
      geo: {
        lat: row.geo_lat,
        lng: row.geo_lng
      },
      created_at: row.created_at,
      updated_at: row.updated_at
    }));
    
    res.json(users);
  });
  
  db.close();
});

// GET /api/users/:id - Get single user
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const db = getDb();
  
  db.get(`
    SELECT 
      id, name, email, phone, company,
      address_street, address_city, address_zip,
      geo_lat, geo_lng, created_at, updated_at
    FROM users 
    WHERE id = ?
  `, [id], (err, row) => {
    if (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ error: 'Failed to fetch user' });
    }
    
    if (!row) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const user = {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      company: row.company,
      address: {
        street: row.address_street,
        city: row.address_city,
        zip: row.address_zip
      },
      geo: {
        lat: row.geo_lat,
        lng: row.geo_lng
      },
      created_at: row.created_at,
      updated_at: row.updated_at
    };
    
    res.json(user);
  });
  
  db.close();
});

// POST /api/users - Create new user
router.post('/', validateUser, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: errors.array()
    });
  }
  
  const { name, email, phone, company, address, geo } = req.body;
  const db = getDb();
  
  // Check if email already exists
  db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
    if (err) {
      console.error('Error checking email:', err);
      return res.status(500).json({ error: 'Failed to create user' });
    }
    
    if (row) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    
    // Insert new user
    db.run(`
      INSERT INTO users (name, email, phone, company, address_street, address_city, address_zip, geo_lat, geo_lng)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, email, phone, company, address.street, address.city, address.zip, geo.lat, geo.lng], function(err) {
      if (err) {
        console.error('Error creating user:', err);
        return res.status(500).json({ error: 'Failed to create user' });
      }
      
      res.status(201).json({
        id: this.lastID,
        name,
        email,
        phone,
        company,
        address,
        geo,
        message: 'User created successfully'
      });
    });
  });
  
  db.close();
});

// PUT /api/users/:id - Update user
router.put('/:id', validateUser, (req, res) => {
  const { id } = req.params;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: errors.array()
    });
  }
  
  const { name, email, phone, company, address, geo } = req.body;
  const db = getDb();
  
  // Check if user exists
  db.get('SELECT id FROM users WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Error checking user:', err);
      return res.status(500).json({ error: 'Failed to update user' });
    }
    
    if (!row) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Check if email already exists for another user
    db.get('SELECT id FROM users WHERE email = ? AND id != ?', [email, id], (err, emailRow) => {
      if (err) {
        console.error('Error checking email:', err);
        return res.status(500).json({ error: 'Failed to update user' });
      }
      
      if (emailRow) {
        return res.status(409).json({ error: 'Email already exists' });
      }
      
      // Update user
      db.run(`
        UPDATE users 
        SET name = ?, email = ?, phone = ?, company = ?, 
            address_street = ?, address_city = ?, address_zip = ?, 
            geo_lat = ?, geo_lng = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `, [name, email, phone, company, address.street, address.city, address.zip, geo.lat, geo.lng, id], function(err) {
        if (err) {
          console.error('Error updating user:', err);
          return res.status(500).json({ error: 'Failed to update user' });
        }
        
        res.json({
          id: parseInt(id),
          name,
          email,
          phone,
          company,
          address,
          geo,
          message: 'User updated successfully'
        });
      });
    });
  });
  
  db.close();
});

// DELETE /api/users/:id - Delete user
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const db = getDb();
  
  // Check if user exists
  db.get('SELECT id FROM users WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Error checking user:', err);
      return res.status(500).json({ error: 'Failed to delete user' });
    }
    
    if (!row) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Delete user
    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
      if (err) {
        console.error('Error deleting user:', err);
        return res.status(500).json({ error: 'Failed to delete user' });
      }
      
      res.json({ message: 'User deleted successfully' });
    });
  });
  
  db.close();
});

module.exports = router;
