# LaunchLab Data

LaunchLab（火箭与航天知识 App）的静态数据仓库。

## 目录

```
data/
  rockets.json     火箭型号列表（搜索页数据源）
```

## 访问方式

- GitHub Pages: https://stevenjeow.github.io/launchlab-data/data/rockets.json
- jsDelivr CDN（国内更快）: https://cdn.jsdelivr.net/gh/StevenJeow/launchlab-data@main/data/rockets.json

## 数据来源

- 主源：Launch Library 2 API (https://ll.thespacedevs.com/2.2.0/)
- 说明：AI 整理的数据仅供参考，关键参数以官方发布为准

## 字段说明

| 字段 | 说明 |
|---|---|
| id | 唯一标识 |
| name | 中文名 |
| nameEn | 英文名 |
| status | 在役 / 退役 / 研制中 |
| height | 高度（米） |
| diameter | 直径（米） |
| launchMass | 起飞质量（吨） |
| leo | 近地轨道运力（kg） |
| gto | 地球同步转移轨道运力（kg） |
| stages | 级数 |
| maidenFlight | 首飞日期 |
| totalLaunches | 总发射次数 |
| successLaunches | 成功次数 |
| failLaunches | 失败次数 |
| description | 简介 |
| imageUrl | 图片 |
| wikiUrl | 维基链接 |
