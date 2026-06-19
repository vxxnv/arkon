import sqlite3 from 'sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new sqlite3.Database(dbPath);

export const initDb = () => {
  return new Promise<void>((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uid TEXT UNIQUE,
        email TEXT UNIQUE,
        password TEXT,
        displayName TEXT,
        role TEXT DEFAULT 'user',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Works table
      db.run(`CREATE TABLE IF NOT EXISTS works (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        location TEXT,
        vkLink TEXT,
        yandexLink TEXT,
        description TEXT,
        price REAL,
        imageUrl TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Services table
      db.run(`CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        description TEXT,
        price REAL,
        icon TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Products table
      db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        category TEXT,
        price REAL,
        unit TEXT,
        amount REAL,
        imageUrl TEXT,
        description TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Feedback table
      db.run(`CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName TEXT,
        lastName TEXT,
        phone TEXT,
        email TEXT,
        comment TEXT,
        consent INTEGER,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Callback requests table
      db.run(`CREATE TABLE IF NOT EXISTS callback_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        phone TEXT,
        status TEXT DEFAULT 'pending',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Slides table
      db.run(`CREATE TABLE IF NOT EXISTS slides (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        subtitle TEXT,
        imageUrl TEXT,
        buttonText TEXT,
        buttonLink TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Settings table
      db.run(`CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      )`);

      // Seed default admin if not exists
      const adminEmail = 'shamshurinivanofficial@gmail.com';
      db.get('SELECT * FROM users WHERE email = ?', [adminEmail], async (err, row) => {
        if (!row) {
          const hashedPassword = await bcrypt.hash('admin123', 10);
          db.run('INSERT INTO users (uid, email, password, displayName, role) VALUES (?, ?, ?, ?, ?)', 
            ['admin-uid', adminEmail, hashedPassword, 'Admin', 'admin']);
          console.log('Default admin created: ' + adminEmail + ' / admin123');
        }
      });

      // Seed default settings
      db.run('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', ['admin_notification_email', adminEmail]);

      // Seed default slides if empty
      db.get('SELECT COUNT(*) as count FROM slides', (err, row: any) => {
        if (row && row.count === 0) {
          const defaultSlides = [
            ['Строительство быстровозводимых зданий', 'Проектирование и монтаж металлоконструкций любой сложности под ключ.', 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1920', 'Наши работы', '/works'],
            ['Монтаж сэндвич-панелей', 'Качественное утепление и отделка фасадов промышленных объектов.', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1920', 'Услуги', '/services']
          ];
          defaultSlides.forEach(slide => {
            db.run('INSERT INTO slides (title, subtitle, imageUrl, buttonText, buttonLink) VALUES (?, ?, ?, ?, ?)', slide);
          });
        }
      });

      resolve();
    });
  });
};

export default db;
