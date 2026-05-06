# 刘明远个人作品集网站

这是一个基于 `HTML + CSS + 原生 JavaScript` 的单页作品集网站，支持：

- 前台展示页面 `index.html`
- 后台编辑页面 `admin.html`
- 本地图片上传预览
- 浏览器本地保存
- 导入 / 导出作品集数据

## 当前文件

```text
index.html
style.css
script.js
admin.html
admin.css
admin.js
portfolio-data.js
README.md
images/
resume/
videos/
docs/
```

## 如何打开

1. 双击 `index.html`，打开前台作品集页面
2. 双击 `admin.html`，打开后台编辑页面

也可以先打开前台，然后点击右下角的 `编辑作品集` 按钮进入后台。

## 后台能做什么

在 `admin.html` 中你可以直接修改：

- 姓名
- 求职方向
- 首页主标题
- 首页副标题
- 个人简介
- 联系方式
- 技能卡片标题与说明
- 作品案例文字内容
- 封面图路径
- 详情图片路径
- 上传本地图片预览

点击 `保存修改` 后，数据会保存到浏览器 `localStorage`。

保存后回到 `index.html` 刷新页面，就能看到最新内容。

## 如何替换图片

### 方法 1：直接放项目内图片

把图片放到项目目录中，然后在后台填写相对路径，例如：

- `images/main-images/case1-main.png`
- `images/main-images/case1-selling-01.png`
- `images/main-images/case1-selling-02.png`
- `images/sku-images/case1-sku.png`
- `images/ai-scenes/case1-bedroom.png`
- `images/ai-scenes/case1-bathroom.png`
- `images/detail-pages/case1-detail.png`
- `images/video-covers/case1-cover.png`

### 方法 2：后台直接上传预览

在后台图片区域点击文件选择，本地图片会转成 base64 保存在浏览器本地，适合临时面试展示。

注意：
如果图片很多、体积很大，浏览器本地存储可能会有容量限制。

## 如何恢复默认内容

在 `admin.html` 中点击：

- `恢复默认数据`

即可回到默认作品集内容。

## 如何导出数据

在后台点击：

- `导出作品集数据`

会下载一个：

- `portfolio-data.json`

这个文件可以备份，也可以拿到别的电脑继续导入使用。

## 如何导入数据

在后台点击：

- `导入作品集数据`

选择之前导出的 `portfolio-data.json` 即可恢复。

## 当前默认案例

当前已经默认接入一个完整案例：

- `家居收纳产品跨境电商视觉设计`

并且已经连接以下图片资源：

- `images/main-images/case1-main.png`
- `images/main-images/case1-selling-01.png`
- `images/main-images/case1-selling-02.png`
- `images/sku-images/case1-sku.png`
- `images/ai-scenes/case1-bedroom.png`
- `images/ai-scenes/case1-bathroom.png`
- `images/detail-pages/case1-detail.png`
- `images/video-covers/case1-cover.png`

## 简历 PDF

把简历放到：

- `resume/resume.pdf`

前台页面中的 `下载简历 PDF` 按钮会自动读取这个文件。

## GitHub Pages 发布

1. 新建 GitHub 仓库
2. 上传整个项目文件
3. 确保首页文件名为 `index.html`
4. 进入仓库 `Settings`
5. 打开 `Pages`
6. 选择：
   - `Deploy from a branch`
   - `main`
   - `/root`
7. 保存后等待发布

## 说明

这个项目不依赖 React、Vue、后端或数据库。

只要浏览器支持本地 `localStorage`，就可以直接双击打开并使用。
