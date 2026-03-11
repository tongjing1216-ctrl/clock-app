# Gitee Go 部署配置

## 部署步骤

### 1. 开启 Gitee Go

1. 登录 https://gitee.com
2. 进入仓库 `clock-app`
3. 点击 "Gitee Go" 按钮（如果没有，可能需要先实名认证）

### 2. 在 Gitee Go 后台配置

1. 进入 Gitee Go 页面：https://gitee.com/gitee-go
2. 创建新服务：
   - 名称：clock-app
   - 类型：Node.js
   - 代码仓库：选择 clock-app
   - 构建命令：`npm install`
   - 启动命令：`npm start`
   - 端口：3000

3. 部署完成会得到一个 URL

---

## 注意事项

- Gitee Go 免费版：每月 500 分钟
- 无请求时会休眠，再次访问需要等待启动
- 数据存储在容器中，重启会丢失（免费版特性）

有问题随时问我～