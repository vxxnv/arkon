import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import db, { initDb } from "./src/lib/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import cors from "cors";
import multer from "multer";
import nodemailer from "nodemailer";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const JWT_SECRET = process.env.JWT_SECRET || "arkon-secret-123";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.mailtrap.io",
  port: Number(process.env.SMTP_PORT) || 2525,
  auth: {
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || ""
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

async function startServer() {
  await initDb();
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());
  app.use(cors());
  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.user?.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    next();
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Auth
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, displayName } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const role = email === 'shamshurinivanofficial@gmail.com' ? 'admin' : 'user';
    const uid = Math.random().toString(36).substring(7);

    db.run('INSERT INTO users (uid, email, password, displayName, role) VALUES (?, ?, ?, ?, ?)', 
      [uid, email, hashedPassword, displayName, role], (err) => {
        if (err) return res.status(400).json({ error: "User already exists" });
        res.json({ success: true });
      });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user: any) => {
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      const token = jwt.sign({ uid: user.uid, email: user.email, role: user.role, displayName: user.displayName }, JWT_SECRET, { expiresIn: '7d' });
      res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
      res.json({ user: { uid: user.uid, email: user.email, role: user.role, displayName: user.displayName } });
    });
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie('token');
    res.json({ success: true });
  });

  app.get("/api/auth/me", (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.json({ user: null });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      res.json({ user: decoded });
    } catch (err) {
      res.json({ user: null });
    }
  });

  // Works
  app.get("/api/works", (req, res) => {
    db.all('SELECT * FROM works ORDER BY createdAt DESC', (err, rows) => {
      res.json(rows);
    });
  });

  app.post("/api/works", authenticate, isAdmin, (req, res) => {
    const { title, location, vkLink, yandexLink, description, price, imageUrl } = req.body;
    db.run('INSERT INTO works (title, location, vkLink, yandexLink, description, price, imageUrl) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, location, vkLink, yandexLink, description, price, imageUrl], (err) => {
        res.json({ success: true });
      });
  });

  app.put("/api/works/:id", authenticate, isAdmin, (req, res) => {
    const { title, location, vkLink, yandexLink, description, price, imageUrl } = req.body;
    db.run('UPDATE works SET title = ?, location = ?, vkLink = ?, yandexLink = ?, description = ?, price = ?, imageUrl = ? WHERE id = ?',
      [title, location, vkLink, yandexLink, description, price, imageUrl, req.params.id], (err) => {
        res.json({ success: true });
      });
  });

  app.delete("/api/works/:id", authenticate, isAdmin, (req, res) => {
    db.run('DELETE FROM works WHERE id = ?', [req.params.id], (err) => {
      res.json({ success: true });
    });
  });

  // Services
  app.get("/api/services", (req, res) => {
    db.all('SELECT * FROM services', (err, rows) => {
      res.json(rows);
    });
  });

  app.post("/api/services", authenticate, isAdmin, (req, res) => {
    const { title, description, price, icon } = req.body;
    db.run('INSERT INTO services (title, description, price, icon) VALUES (?, ?, ?, ?)',
      [title, description, price, icon], (err) => {
        res.json({ success: true });
      });
  });

  app.put("/api/services/:id", authenticate, isAdmin, (req, res) => {
    const { title, description, price, icon } = req.body;
    db.run('UPDATE services SET title = ?, description = ?, price = ?, icon = ? WHERE id = ?',
      [title, description, price, icon, req.params.id], (err) => {
        res.json({ success: true });
      });
  });

  app.delete("/api/services/:id", authenticate, isAdmin, (req, res) => {
    db.run('DELETE FROM services WHERE id = ?', [req.params.id], (err) => {
      res.json({ success: true });
    });
  });

  // Products
  app.get("/api/products", (req, res) => {
    db.all('SELECT * FROM products ORDER BY createdAt DESC', (err, rows) => {
      res.json(rows);
    });
  });

  app.post("/api/products", authenticate, isAdmin, (req, res) => {
    const { name, category, price, unit, amount, imageUrl, description } = req.body;
    db.run('INSERT INTO products (name, category, price, unit, amount, imageUrl, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, category, price, unit, amount, imageUrl, description], (err) => {
        res.json({ success: true });
      });
  });

  app.put("/api/products/:id", authenticate, isAdmin, (req, res) => {
    const { name, category, price, unit, amount, imageUrl, description } = req.body;
    db.run('UPDATE products SET name = ?, category = ?, price = ?, unit = ?, amount = ?, imageUrl = ?, description = ? WHERE id = ?',
      [name, category, price, unit, amount, imageUrl, description, req.params.id], (err) => {
        res.json({ success: true });
      });
  });

  app.delete("/api/products/:id", authenticate, isAdmin, (req, res) => {
    db.run('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
      res.json({ success: true });
    });
  });

  // Feedback
  app.post("/api/feedback", (req, res) => {
    const { firstName, lastName, phone, email, comment, consent } = req.body;
    db.run('INSERT INTO feedback (firstName, lastName, phone, email, comment, consent) VALUES (?, ?, ?, ?, ?, ?)',
      [firstName, lastName, phone, email, comment, consent ? 1 : 0], async function(err) {
        if (err) return res.status(500).json({ error: err.message });

        // Send email notification
        db.get('SELECT value FROM settings WHERE key = ?', ['admin_notification_email'], async (err, setting: any) => {
          if (setting?.value) {
            try {
              await transporter.sendMail({
                from: '"ARKON Website" <noreply@arkon.ru>',
                to: setting.value,
                subject: "Новая заявка с сайта",
                text: `Имя: ${firstName} ${lastName}\nТелефон: ${phone}\nEmail: ${email}\nКомментарий: ${comment}`,
                html: `<p><b>Имя:</b> ${firstName} ${lastName}</p><p><b>Телефон:</b> ${phone}</p><p><b>Email:</b> ${email}</p><p><b>Комментарий:</b> ${comment}</p>`
              });
            } catch (mailErr) {
              console.error("Mail error:", mailErr);
            }
          }
        });

        res.json({ success: true, id: this.lastID });
      });
  });

  app.get("/api/feedback", authenticate, isAdmin, (req, res) => {
    db.all('SELECT * FROM feedback ORDER BY createdAt DESC', (err, rows) => {
      res.json(rows);
    });
  });

  app.delete("/api/feedback/:id", authenticate, isAdmin, (req, res) => {
    db.run('DELETE FROM feedback WHERE id = ?', [req.params.id], (err) => {
      res.json({ success: true });
    });
  });

  // Callback
  app.post("/api/callback", (req, res) => {
    const { name, phone } = req.body;
    db.run('INSERT INTO callback_requests (name, phone) VALUES (?, ?)', [name, phone], async function(err) {
      if (err) return res.status(500).json({ error: err.message });
      
      // Send email notification
      db.get('SELECT value FROM settings WHERE key = ?', ['admin_notification_email'], async (err, setting: any) => {
        if (setting?.value) {
          try {
            await transporter.sendMail({
              from: '"ARKON Website" <noreply@arkon.ru>',
              to: setting.value,
              subject: "Новая заявка на обратный звонок",
              text: `Имя: ${name}\nТелефон: ${phone}`,
              html: `<p><b>Имя:</b> ${name}</p><p><b>Телефон:</b> ${phone}</p>`
            });
          } catch (mailErr) {
            console.error("Mail error:", mailErr);
          }
        }
      });
      
      res.json({ success: true, id: this.lastID });
    });
  });

  // Slides
  app.get("/api/slides", (req, res) => {
    db.all('SELECT * FROM slides ORDER BY createdAt DESC', (err, rows) => {
      res.json(rows);
    });
  });

  app.post("/api/slides", authenticate, isAdmin, (req, res) => {
    const { title, subtitle, imageUrl, buttonText, buttonLink } = req.body;
    db.run('INSERT INTO slides (title, subtitle, imageUrl, buttonText, buttonLink) VALUES (?, ?, ?, ?, ?)',
      [title, subtitle, imageUrl, buttonText, buttonLink], (err) => {
        res.json({ success: true });
      });
  });

  app.put("/api/slides/:id", authenticate, isAdmin, (req, res) => {
    const { title, subtitle, imageUrl, buttonText, buttonLink } = req.body;
    db.run('UPDATE slides SET title = ?, subtitle = ?, imageUrl = ?, buttonText = ?, buttonLink = ? WHERE id = ?',
      [title, subtitle, imageUrl, buttonText, buttonLink, req.params.id], (err) => {
        res.json({ success: true });
      });
  });

  app.delete("/api/slides/:id", authenticate, isAdmin, (req, res) => {
    db.run('DELETE FROM slides WHERE id = ?', [req.params.id], (err) => {
      res.json({ success: true });
    });
  });

  // Settings
  app.get("/api/settings", authenticate, isAdmin, (req, res) => {
    db.all('SELECT * FROM settings', (err, rows: any[]) => {
      const settings: any = {};
      rows.forEach(row => settings[row.key] = row.value);
      res.json(settings);
    });
  });

  app.post("/api/settings", authenticate, isAdmin, (req, res) => {
    const { key, value } = req.body;
    db.run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value], (err) => {
      res.json({ success: true });
    });
  });

  // Upload
  app.post("/api/upload", authenticate, isAdmin, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
