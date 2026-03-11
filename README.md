# 🦐 每日打卡应用

多人共享打卡系统，支持添加用户、每日打卡、管理后台查看记录。

## 功能特点

- ✅ 多人打卡 - 添加多个用户，各自独立打卡
- ✅ 每日限制 - 每天每人只能打卡一次
- ✅ 实时显示 - 显示当前时间和今日打卡列表
- ✅ 管理后台 - 查看所有记录、添加/删除用户
- ✅ 数据持久化 - SQLite 数据库存储

## 本地运行

```bash
cd clock-app
npm install
npm start
```

访问 http://localhost:3000

## 部署到 Render (免费)

### 1. 准备 GitHub 仓库

1. 登录 GitHub
2. 创建新仓库 (如 `clock-app`)
3. 上传本项目所有文件

### 2. 部署到 Render

1. 访问 https://render.com 注册/登录
2. 点击 "New +" → "Web Service"
3. 连接你的 GitHub 仓库
4. 配置：
   - Name: clock-app
   - Build Command: npm install
   - Start Command: npm start
   - Free 实例类型会自动选择
5. 点击 "Create Web Service"

### 3. 完成！

部署完成后，Render 会给你一个 URL，如：
`https://clock-app.onrender.com`

- 打卡页面：`https://xxx.onrender.com`
- 管理后台：`https://xxx.onrender.com/admin.html`

## 使用说明

### 普通用户
1. 打开链接，选择自己的名字
2. 点击"立即打卡"
3. 可以看到今日打卡列表

### 管理员
1. 打开 `admin.html`
2. 可以添加/删除用户
3. 查看所有打卡记录

## 技术栈

- 后端：Node.js + Express
- 数据库：SQLite (better-sqlite3)
- 前端：原生 HTML/CSS/JS

## 注意事项

- Render 免费版会休眠，无请求时可能需要等待几秒唤醒
- 数据存储在 Render 服务器上，重部署会丢失数据
- 如需持久化，可升级付费套餐或使用外部数据库
