# Copilot Instructions for kuma-bento-user

## 项目架构概览

- 本项目基于 Vue 3 + Vite，采用单页面应用（SPA）架构。
- 主要目录结构：
  - `src/`：核心源码，包括页面、组件、路由、状态管理、API 封装等。
    - `views/`：页面组件（如 Cart、Home、Login、Order、Register）。
    - `components/`：通用组件和工具（如 showToast.js）。
    - `api/`：接口请求封装（如 http.js）。
    - `router/`：路由配置（index.js）。
    - `store/`：Pinia 状态管理（shopStore.js）。
    - `assets/`：静态资源。
  - `public/`：静态文件（如 vite.svg）。
  - `index.html`：入口 HTML。

## 关键开发流程

- 启动开发环境：
  ```sh
  pnpm install
  pnpm dev
  ```
- 构建生产包：
  ```sh
  pnpm build
  ```
- 推荐使用 pnpm 管理依赖。

## 约定与模式

- 页面组件统一放在 `src/views/`，路由在 `src/router/index.js` 配置。
- 状态管理采用 Pinia，所有 store 放在 `src/store/`。
- API 请求统一通过 `src/api/http.js` 封装，便于全局拦截和错误处理。
- UI 组件建议使用 Tailwind CSS，相关配置在 `tailwind.config.js` 和 `postcss.config.js`。
- 通用弹窗提示使用 `showToast.js`，支持多种类型和动画方向。

## 组件/页面开发示例

- 新页面：在 `src/views/` 新建 Vue 文件，并在 `src/router/index.js` 注册路由。
- 新组件：在 `src/components/` 新建 JS/Vue 文件，按需引入。
- API 调用：
  ```js
  import http from '@/api/http'
  http.get('/api/path')
  ```
- 状态管理：
  ```js
  import { useShopStore } from '@/store/shopStore'
  const store = useShopStore()
  ```

## 依赖与集成

- 主要依赖：Vue 3、Vite、Pinia、Tailwind CSS。
- 通过 `vite.config.js` 配置构建和插件。
- 通过 `pnpm-workspace.yaml` 管理多包。

## 其它说明

- 若需自定义弹窗动画或样式，建议直接修改 `showToast.js`。
- 代码风格建议遵循 Vue 官方 SFC `<script setup>` 规范。

---

如有不清楚或遗漏的部分，请反馈以便补充完善。
