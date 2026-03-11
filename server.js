// server.js - 后端服务
const express = require('express');
const sqlite3 = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 初始化 SQLite 数据库
const db = new sqlite3('clock.db');

// 创建表
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    clock_date TEXT NOT NULL,
    clock_time TEXT NOT NULL,
    timestamp INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(user_id, clock_date)
  );
`);

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 获取所有用户
app.get('/api/users', (req, res) => {
  const users = db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
  res.json(users);
});

// 添加用户
app.post('/api/users', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: '请输入用户名' });
  
  try {
    const result = db.prepare('INSERT INTO users (name) VALUES (?)').run(name);
    res.json({ id: result.lastInsertRowid, name });
  } catch (e) {
    res.status(400).json({ error: '用户名已存在' });
  }
});

// 删除用户
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM records WHERE user_id = ?').run(id);
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  res.json({ success: true });
});

// 打卡
app.post('/api/clock', (req, res) => {
  const { user_id } = req.body;
  const now = new Date();
  const date = now.toLocaleDateString('zh-CN');
  const time = now.toLocaleTimeString('zh-CN');
  const timestamp = now.getTime();
  
  try {
    db.prepare(`
      INSERT INTO records (user_id, clock_date, clock_time, timestamp)
      VALUES (?, ?, ?, ?)
    `).run(user_id, date, time, timestamp);
    
    res.json({ success: true, date, time });
  } catch (e) {
    res.status(400).json({ error: '今日已打卡' });
  }
});

// 获取打卡记录
app.get('/api/records', (req, res) => {
  const records = db.prepare(`
    SELECT r.*, u.name 
    FROM records r 
    JOIN users u ON r.user_id = u.id 
    ORDER BY r.timestamp DESC
  `).all();
  res.json(records);
});

// 获取今日打卡状态
app.get('/api/today', (req, res) => {
  const today = new Date().toLocaleDateString('zh-CN');
  const records = db.prepare(`
    SELECT r.*, u.name 
    FROM records r 
    JOIN users u ON r.user_id = u.id 
    WHERE r.clock_date = ?
  `).all(today);
  res.json(records);
});

app.listen(PORT, () => {
  console.log(`服务运行在 http://localhost:${PORT}`);
});
