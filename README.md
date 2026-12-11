# 磊哥规则订阅

个人维护的 [GKD](https://github.com/gkd-kit/gkd) 订阅，用于导入 GKD / 运维工坊「广告跳过」。

规则合并自主流开源订阅（Lin-arm / AIsouler / aoguai），国内 + 国外常见软件尽量全覆盖：

- 全局：开屏 / 全屏 / 局部广告，以及更新提示、青少年模式等
- 应用约 **1000+**（含 Chrome、YouTube、Google、Instagram、Telegram、Spotify 等）

## 订阅地址

**国内推荐（实测可用，优先）：**

```txt
https://cdn.jsdmirror.com/gh/gaoleilei1994/LeiLei_skip_GG@main/dist/gkd.json5
```

备用镜像：

```txt
https://gcore.jsdelivr.net/gh/gaoleilei1994/LeiLei_skip_GG@main/dist/gkd.json5
https://testingcf.jsdelivr.net/gh/gaoleilei1994/LeiLei_skip_GG@main/dist/gkd.json5
```

GitHub 原址：

```txt
https://raw.githubusercontent.com/gaoleilei1994/LeiLei_skip_GG/main/dist/gkd.json5
```

在运维工坊：广告跳过 → 订阅源选「磊哥规则订阅」→ **更新订阅**。

## 本地构建

需要 Node.js >= 22、pnpm >= 9。

```shell
pnpm install
pnpm build
```

产物在 `dist/gkd.json5`。也可使用仓库旁 `_gkd_ref/merge_src/merge_leilei.mjs` 从多源合并生成。
