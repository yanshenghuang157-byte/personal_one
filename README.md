# 衍生的个人主页

这是一个现代化、美观的个人主页项目,使用 Next.js 15 和 Tailwind CSS 4 构建。

## 🎯 项目特点

- ✨ 现代化设计,渐变色彩搭配
- 🌓 支持深色/浅色模式自动切换
- 📱 完全响应式设计,适配各种设备
- ⚡ 使用 Next.js 15 + Turbopack,开发体验极佳
- 🎨 精美的动画效果和交互
- 📦 模块化组件设计,易于维护

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 准备图片资源

将以下图片文件复制到 `public` 目录:

- `touxiang.jpg` → `public/avatar.jpg` (你的头像)
- `公众号二维码.jpg` → `public/qrcode.jpg` (公众号二维码)

原图片路径:
- 头像: `D:\ai-副业\ai编程\作业4-个人主页制作\touxiang.jpg`
- 二维码: `D:\ai-副业\ai编程\作业4-个人主页制作\公众号二维码.jpg`

### 3. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) (或显示的端口)

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 📁 项目结构

```
personal_one/
├── app/
│   ├── components/          # 组件目录
│   │   ├── Hero.tsx        # 首屏展示组件
│   │   ├── Skills.tsx      # 技能展示组件
│   │   ├── Experience.tsx  # 工作经历组件
│   │   ├── Projects.tsx    # 项目经验组件
│   │   └── Contact.tsx     # 联系方式组件
│   ├── globals.css         # 全局样式
│   ├── layout.tsx          # 布局组件
│   └── page.tsx            # 主页面
├── public/                 # 静态资源
│   ├── avatar.jpg         # 头像图片
│   └── qrcode.jpg         # 公众号二维码
├── package.json
└── README.md
```

## 🎨 页面模块

### 1. Hero 区域
- 个人介绍和头像展示
- 渐变背景和动画效果
- 快速导航按钮

### 2. 技能展示
- 技术能力进度条
- 商业技能卡片
- 管理能力列表

### 3. 工作经历
- 时间线展示
- 五段工作经历详细信息
- 响应式卡片布局

### 4. 项目经验
- Tab 切换展示不同内容
- 项目概览
- 软件调试经验
- 管理工作

### 5. 联系方式
- 微信、CSDN、Github 链接
- 公众号二维码展示
- 服务内容展示

## 🛠 技术栈

- **框架**: Next.js 15.5.6
- **UI 库**: React 19.1.0
- **样式**: Tailwind CSS 4
- **构建工具**: Turbopack
- **语言**: TypeScript 5

## 📝 自定义修改

### 修改个人信息

编辑对应组件文件即可:

- `app/components/Hero.tsx` - 首页介绍
- `app/components/Skills.tsx` - 技能信息
- `app/components/Experience.tsx` - 工作经历
- `app/components/Projects.tsx` - 项目经验
- `app/components/Contact.tsx` - 联系方式

### 修改配色

在 `app/globals.css` 中修改 CSS 变量和渐变色配置。

### 添加新模块

在 `app/components/` 创建新组件,然后在 `app/page.tsx` 中引入。

## 📱 响应式断点

- 移动端: < 768px
- 平板: 768px - 1024px
- 桌面端: > 1024px

## 🌐 部署建议

推荐部署到以下平台:

- [Vercel](https://vercel.com) (推荐,Next.js 官方平台)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)

## 📄 许可证

本项目仅供个人使用。

## 👤 作者

**衍生**
- 微信: Ys_hzb
- CSDN: https://blog.csdn.net/rj_ys
- Github: https://github.com/yanshenghuang157-byte

---

💡 **提示**: 记得将 `public` 目录下的占位图片替换为你的真实图片!
