# dsh-plugins

`melo7up` 自维护的 DeepSeek Harness（DSH）插件索引目录仓库。

## 在 DSH 中使用

1. 打开 DSH **「插件」** → 左侧「实验性插件」开启 **「自定义插件索引」**。
2. 打开顶部 **「发现」** 标签页 → **「添加索引源」** → 粘贴以下地址保存：

```text
https://github.com/melo7up/dsh-plugins
```

3. 列表中会同时显示所有已收录插件，有新版本时直接点击 **「更新」** 即可。

## 新增插件

1. 编辑 `plugins.json`，追加新插件的 `name`、`repoUrl`、`cloneUrl` 和 `author`。
2. 运行：

```sh
npm run build && npm test
```

3. 提交并推送 `main`。GitHub Actions 也会每 6 小时自动兜底刷新一次 `index.json`。
