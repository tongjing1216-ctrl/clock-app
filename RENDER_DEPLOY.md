# Render 部署教程

## 前提
- 已有一个 GitHub 仓库（包含 clock-app 代码）

---

## 步骤 1：连接 GitHub

1. 访问 https://render.com
2. 点击 "Sign Up" → 选择 "GitHub"
3. 授权 GitHub 账号

---

## 步骤 2：创建 Web Service

1. 登录后，点击 **"New +"** → **"Web Service"**
2. 找到你的 GitHub 仓库（如 `your-username/clock-app`）
3. 点击连接

---

## 步骤 3：配置部署

填写以下信息：

| 配置项 | 值 |
|--------|-----|
| Name | clock-app |
| Root Directory | （留空） |
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

---

## 步骤 4：部署

1. 点击 **"Create Web Service"**
2. 等 2-3 分钟构建
3. 完成后会显示一个 URL，如：
   ```
   https://clock-app.onrender.com
   ```

---

## 步骤 5：访问

- 打卡页面：`https://xxx.onrender.com`
- 管理后台：`https://xxx.onrender.com/admin.html`

---

## ⚠️ 注意事项

- **免费版会休眠**：超过 15 分钟无访问会休眠，唤醒需要 30 秒左右
- **数据不持久**：重启后 SQLite 数据会丢失（免费版特性）
- **每月免费额度**：750 小时

---

有问题随时问我～
