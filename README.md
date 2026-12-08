# 磊磊跳过GG

个人维护的 [GKD](https://github.com/gkd-kit/gkd) 订阅，用于导入 GKD / 运维工坊「广告跳过」。

规则基于开源订阅整理与同步，包含：

- 全局规则：`开屏广告-全局`、`更新提示-全局`、`青少年模式-全局`
- 约 1000+ 常见应用规则

## 订阅地址

```txt
https://raw.githubusercontent.com/gaoleilei1994/LeiLei_skip_GG/main/dist/gkd.json5
```

镜像（国内可试）：

```txt
https://cdn.jsdelivr.net/gh/gaoleilei1994/LeiLei_skip_GG@main/dist/gkd.json5
https://ghfast.top/https://raw.githubusercontent.com/gaoleilei1994/LeiLei_skip_GG/main/dist/gkd.json5
```

在运维工坊：广告跳过 → 订阅源选「自定义」→ 粘贴上面地址 → 导入。

## 本地构建

需要 Node.js >= 22、pnpm >= 9。

```shell
pnpm install
pnpm build
```

产物在 `dist/gkd.json5`。
