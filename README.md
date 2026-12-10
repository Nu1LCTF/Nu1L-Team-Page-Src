# Nu1L Team Homepage

Nu1L Team 官网（[nu1l.com](https://nu1l.com)）源码。SvelteKit 5 + Svelte 5 runes 重写版，
保留原站全部数据与文案（91 位队员、2016–2025 全部战绩、里程碑、导航、书籍、赛事、联系方式、备案信息）。

## 技术栈

- **SvelteKit 3 / Svelte 5**（runes、snippets）+ `adapter-static` 全静态预渲染
- **GSAP ScrollTrigger**：hero 多层滚动视差、里程碑横向 pin 滚动、鼠标视差（quickTo）
- **Lenis** 平滑滚动（与 GSAP ticker 同步）
- Canvas 星空、CSS marquee、玻璃拟态、3D tilt 卡片、`prefers-reduced-motion` 降级
- 字体：Space Grotesk / Inter / JetBrains Mono（@fontsource-variable，自托管）

## 目录

```
src/
  lib/data/         原站提取的全部数据（members/achievements/milestones/site）
  lib/components/   Nav / Footer / JoinModal / Starfield / MemberCard …
  lib/sections/     Hero / Intro / Milestones / Records / MembersPreview / Games / Business
  routes/           / （首页） /members/ /achievements/ + 404
static/images/      原站全部图片与视频素材
esa.toml            ESA Pages 项目配置（nu1l-homepage）
```

## 本地开发 / 预览

```bash
npm install
npm run dev        # 开发服务器 http://localhost:5173
npm run build      # 静态构建到 build/
npm run preview    # 预览生产构建 http://localhost:4173
```

## 部署（阿里云 ESA Pages，免费额度）

线上架构（全程 CNAME，DNS 仍在万网/alidns，未切换 NS）：

```
alidns @ / www CNAME → *.a1.initnn.com（ESA 站点 nu1l.com，CNAME 接入）
  → ESA 路由 nu1l.com/* 、www.nu1l.com/* → Pages 项目 nu1l-homepage（production）
```

手动部署：

```bash
npm i -g esa-cli
esa login --ak <AccessKeyId> --sk <AccessKeySecret>   # 或 --sts-token AK,SK,Token
npm run build
esa deploy -e production                              # 读取 esa.toml
```

部署后的临时预览地址（1 小时有效）见 `esa deploy` 输出的 debug URL。

### CI 自动部署

`.github/workflows/main.yml`：push 到 master 自动 build + deploy。
需在仓库 Secrets 配置 `ESA_ACCESS_KEY_ID` / `ESA_ACCESS_KEY_SECRET`
（建议 RAM 用户，仅授予 ESA 相关权限）。未配置时 CI 只 build 不 deploy。

## 数据维护

队员/战绩/里程碑均为 JSON（`src/lib/data/*.json`），改完提交即触发 CI 重新部署。
冠军数等统计由 `src/lib/data/index.ts` 自动计算，无需手改。