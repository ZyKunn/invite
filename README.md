# Invite

> 一个用 **Vibecoding** 做出来的约饭邀请页 —— 我的第一个 vibe coding 小项目。

没有后端、没有框架、没有打包工具。打开浏览器，像看电影一样走完一场邀约。

---

## 这是什么

一条发给对方的链接，点进去之后：

- 文字一句一句淡入，节奏很慢，留白很多
- 粒子背景一直在动，但不会抢戏
- 对方按引导选日期、时间、吃什么、要不要接
- 最后生成一份安排，一键复制发回微信
- 结尾有一段 quietly 的 Ending，然后留下 *That's all.*

整体气质参考 Apple 官网：**克制、安静、不煽情**。

---

## 功能一览

| 阶段 | 内容 |
|------|------|
| 开场 | 几句铺垫，慢慢进入正题 |
| 邀约 | 接受 / 「我再想想」（403 彩蛋） |
| 选日子 | 日历，仅可选下周；有事日期红色删除线标记 |
| 选时间 | 滚轮时间选择，默认 18:30 |
| 选吃的 | 预设选项 + 自定义输入 |
| 接不接送 | 好呀 / 我自己过去 |
| 总结 | 卡片汇总 + 💬 告诉我（复制安排） |
| Ending | 长文案逐句淡入 → 整体淡出 → *That's all.* |

---

## 技术栈

- HTML / CSS / JavaScript（原生，零依赖）
- Canvas 粒子背景
- 数据驱动的场景引擎（`scene.js` 配文案，`app.js` 跑逻辑）

---

## 项目结构

```
invite/
├── index.html          # 页面结构
├── css/
│   └── style.css       # 样式
├── js/
│   ├── scene.js        # 场景文案、动画配置、邀请数据
│   ├── app.js          # 播放引擎、交互、Ending
│   └── background.js   # 粒子背景
└── README.md
```

---

## 本地运行

任选一种即可：

### 方式一：直接打开

双击 `index.html`，或用浏览器打开本地文件。

> 注意：部分浏览器对 `file://` 协议下的剪贴板 API 有限制，复制功能可能不稳定。

### 方式二：VS Code Live Server（推荐开发）

1. 在 VS Code 安装扩展 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
2. 打开项目文件夹，右键 `index.html` → **Open with Live Server**
3. 默认会在 `http://127.0.0.1:5500` 启动，**保存文件后自动刷新**，改代码很方便

### 方式三：Nginx

把项目目录配成 Nginx 静态站点，例如：

```nginx
server {
    listen       8080;
    server_name  localhost;

    root   /path/to/invite;
    index  index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

启动 Nginx 后访问 `http://localhost:8080`。

> 部署到线上时同样适用，把 `root` 换成服务器上的实际路径即可。

---

## 自定义

主要改 `js/scene.js`：

| 配置 | 说明 |
|------|------|
| `scenes` | 各场景文案、emoji、动画时长 |
| `busyDates` | 你有事的日子（`YYYY-MM-DD`），日历红色删除线 |
| `endingLines` | Ending 逐句文案 |

交互逻辑和 Ending 节奏在 `js/app.js` 顶部常量里（`ENDING_*`）。

样式在 `css/style.css`，Ending 相关搜索 `.ending-`。

---

## 设计原则（写给自己看的）

- 一次只做一件事，大量留白
- 淡入 → 停留 → 淡出，不要打字机、不要弹跳
- Emoji 比文字晚一点出现
- 动画服务情绪，不制造焦虑

---

## Author

**ZyKun**

第一个 vibe coding 项目，2026-07 。

---

*如果觉得这种邀请方式比一句「出来吃个饭吗」更认真一点，那这个页面就达成目的了。* 🙂

Copyright © 2026 ZyKunn

Released under the MIT License.
