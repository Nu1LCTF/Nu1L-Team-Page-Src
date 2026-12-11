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

## 当前线上状态（2026-12-10）

- **nu1l.com / www.nu1l.com：旧版官网**（已回滚，ESA 站点回源 GitHub Pages 旧站）
- **preview.nu1l.com：新版预览**（ESA 路由 `preview.nu1l.com/*` → Pages 项目 production）
- 新版验收通过后：给 ESA 站点加回 `nu1l.com/*`、`www.nu1l.com/*` 两条路由即切换主页，
  无需改 DNS（`esa route add -r "nu1l.com/*" -s nu1l.com`）。

## 设计要点（v7）

- 背景全纯前端：canvas 星云/星野 + 旋转线框地球（`SpaceCanvas.svelte`），里程碑等高线 SVG，无视频文件
- **碳黑 + 磷光绿** security-ops 配色：`--acc #00e599` 主色、`--cy #00b3ff` 冷青辅色、
  `--amber #ffb454` 冠军/告警色；中性色为钢灰。旧 token 名（--blue/--ice/--teal/--violet/--warm）
  作为语义别名保留，组件一律走 token
- 高亮色只做**自身透明度**渐变（`color-mix`），禁止色相之间互渐
- 勾线（stroke-only）图形：线稿地球/等高线/`Icon.svelte` 图标集（无 emoji 图标）；
  卡片 HUD 四角括线。v5 移除 CRT 扫描线/巡扫光带/噪点纹理（评审反馈：马赛克感、累眼），
  hero 网格降至 3.5% 透明度，背景只保留星云/星野/线框地球等平滑图层
- 响应式覆盖 390 → 2560+（容器 1200/1440/1680/2000 断点，1920+ 字号与网格放大）
- 深色默认 + 浅色主题（导航右侧切换，localStorage 持久化，白色 logo 在浅色下自动反色）
- 视差滚动（GSAP 分层 scrub + 鼠标视差）、动态遮罩（`use:sweep` 标题扫光、地球径向遮罩、marquee 边缘遮罩）
- logo 出现于导航 / hero / 页脚（素材来自 `static/images/`）
- 战绩页不放趋势图/占比环（评审反馈移除），数据以时间线 + 年份 rail 呈现
- **v6 参照旧站重做里程碑/战绩**：里程碑 = 上升山脊折线（琥珀色自身透明度渐变描线，滚动 draw-on）
  叠灰度处理的雪山图（`static/images/bg/milestone-bg.jpg`），年份为脊上节点 + 竖茎 + 山顶旗；
  战绩页面板/年份 rail 去盒改开放布局
- **v7 战绩首页改 scrollytelling**（2025/26 编辑式 pinned-section 范式）：左列 sticky 巨型年份
  odometer 数字滚轮（ScrollTrigger 章节切换驱动）+ 战绩/冠军统计 + 可点击年份进度 rail；
  右列 editorial ledger：编号 + 赛事 + 名次的发丝线行列表，hover 单色扫光；移动端年份章节头 sticky。
  注意：祖先 `overflow:hidden` 会失效 sticky（用 `overflow:clip`）；Chromium 的
  `background-clip:text` 不绘制变换后代内的文字（渐变 clip 放在数字 glyph 自身）

## 数据维护

队员/战绩/里程碑均为 JSON（`src/lib/data/*.json`），改完提交即触发 CI 重新部署。
冠军数等统计由 `src/lib/data/index.ts` 自动计算，无需手改。