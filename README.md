# 个人主页模板

纯静态、零依赖。双击 `index.html` 就能直接打开预览。

## 填写内容
**只需要改 `data.js`。** 每一项都有中文注释。
- 某个板块不需要，就把对应数组改成 `[]`，导航栏会自动隐藏它
- 头像、单位 logo、项目截图、简历 PDF 放进 `assets/` 文件夹，在 `data.js` 里写成 `"assets/xxx.jpg"` 这样的路径
- 图片留空时会自动生成占位图：头像用姓名首字母，项目用手绘风格的缩略图

## 功能
- 简洁的学术风，右上角可以切换深色模式，选择会被记住
- 背景是漂浮的点，靠近时连线拼成几何体；慢移鼠标会吸附周围的点，甩快了会脱落，静止时聚成蒲公英。密度、连线距离、吸附范围在 `main.js` 的 `setupField` 开头修改
- 项目缩略图可选的样式有 skyplot / orbit / spectrum / scatter（卫星主题），以及 attn / chart / grid / wave
- 左侧个人信息栏固定不动，右侧是内容卡片；滚动时顶栏导航自动高亮当前板块
- 右上角 🖨 按钮或 Ctrl+P 打印：自动排成 A4 简历格式（隐藏导航和缩略图），可以另存为 PDF
- 适配手机

## 部署到 GitHub Pages（网址为 https://你的用户名.github.io/）
1. 在 GitHub 新建一个**公开**仓库，名字必须是 `你的用户名.github.io`
2. 在本文件夹中执行：
   ```bash
   git init && git add . && git commit -m "init homepage"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
   git push -u origin main
   ```
3. 进入仓库的 Settings → Pages，Source 选 `main` 分支的 `/ (root)`。一两分钟后网站即可访问。
