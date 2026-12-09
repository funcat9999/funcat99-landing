# FUNCAT99 Landing Page

粉色主题的单页网站，使用 HTML、CSS 和 JavaScript。网页在当前页打开平台的 HTTPS 链接，访客可以用浏览器的返回功能回到入口页。

## 本地预览

进入项目目录，运行：

```bash
python3 -m http.server 3000
```

打开 `http://localhost:3000/`。也可直接双击 `index.html` 查看页面。

## 修改资料和平台入口

在 `config.js` 中编辑以下字段，保存后刷新页面。

| 字段 | 内容 |
| --- | --- |
| `avatar` | 圆形头像的图片路径 |
| `background` | 背景图片路径 |
| `name` | 个人名称 |
| `bio` | 个人简介 |
| `headline` | 主标语 |
| `subheadline` | 副标语 |
| `links.funcat99` | FUNCAT99 网址 |
| `links.tiktok` | TikTok 主页网址 |
| `links.instagram` | Instagram 主页网址 |
| `links.telegram` | Telegram 频道或用户网址 |
| `links.facebook` | Facebook 专页或个人主页网址 |

内附猫咪头像、背景、标志和示例文案。替换图片时，可沿用原文件名，也可上传新图片后修改 `config.js` 路径。例如 `images/my-avatar.webp`。头像建议使用正方形图片。`images/logo.webp` 用于浏览器标签和 FUNCAT99 入口图标。

平台字段请填写完整的 `https://` 网址，例如 `https://example.com/`。留空的入口显示「待配置」。配置完成后，逐一验证页面跳转和返回行为。TikTok、Instagram、Facebook 内置浏览器按普通 HTTPS 链接处理，目标平台仍可能要求登录或提示在外部浏览器打开。

## 部署到 GitHub Pages

1. 登录 GitHub，创建独立仓库 `funcat99-landing`。以下步骤以支持免费 GitHub Pages 的公开仓库为例，仓库内容会对公众开放。
2. 将项目目录里的文件放在仓库根目录，保留 `images/` 和隐藏文件 `.nojekyll`。如果使用 Git，命令如下。请把 `OWNER` 换成自己的 GitHub 用户名或组织名。

   ```bash
   git init -b main
   git add .
   git commit -m "Create FUNCAT99 landing page"
   git remote add origin https://github.com/OWNER/funcat99-landing.git
   git push -u origin main
   ```

3. 在仓库进入 **Settings → Pages**。选择 **Deploy from a branch**，指定 **main** 和 **/(root)**，点击 **Save**。
4. 等待 **Actions** 中的 Pages 部署成功，再打开 Pages 设置中显示的网址。默认项目网址通常为 `https://OWNER.github.io/funcat99-landing/`。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 连接 GoDaddy 域名并启用 HTTPS

下面用 `example.com` 举例。实际操作时替换成自己的域名。

1. 在 GitHub 账号或组织的 **Settings → Pages** 添加域名验证。把 GitHub 给出的 TXT 名称和值加入权威 DNS 并完成验证。如果显示了完整记录名称，在 GoDaddy 的 **Name** 中通常只填去掉域名后缀的部分。
2. 在 FUNCAT99 仓库的 **Settings → Pages → Custom domain** 输入 `example.com` 并保存。分支发布模式下，GitHub 会在发布分支根目录添加 `CNAME` 文件。后续修改前先拉取 GitHub 上的更新，保留这个文件。
3. 在 GoDaddy 打开 **Domain Portfolio → 域名 → DNS / Manage DNS**。若域名的权威名称服务器由其他服务商托管，请在该服务商处修改 DNS。要同时支持裸域名和 `www`，使用下表记录。

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `OWNER.github.io` |

   TTL 可用默认值。将 `OWNER.github.io` 换成你的 GitHub Pages 账户主机名，值中省略协议和仓库路径。只调整对应主机名上与 Pages 冲突的停放、转发或地址记录，保留邮件所需的 MX、TXT 等记录。如果使用已经承载其他网站的根域名，可以在 Pages 填写 `links.example.com`，并单独添加 `links` 的 CNAME 指向 `OWNER.github.io`。
4. 等待 DNS 检查通过和 GitHub 签发证书。DNS 传播和证书准备可能需要数小时。**Enforce HTTPS** 可用后勾选，并打开域名的 HTTPS 地址验证页面、图片和平台链接。

[GitHub 自定义域名指南](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [GoDaddy DNS 管理](https://www.godaddy.com/help/manage-dns-records-680)

## 更新已上线的网站

可以在 GitHub 网页编辑 `config.js` 并提交到 `main`。使用本地 Git 时，先执行 `git pull --ff-only`，修改并预览后执行：

```bash
git add config.js images/
git commit -m "Update FUNCAT99 profile and links"
git push
```

在 **Actions** 确认部署成功后刷新网页。若替换后的图片仍显示旧版本，可给新图片换一个文件名，并在 `config.js` 更新路径。
