# LaunchLab Data

[![Validate data](https://github.com/StevenJeow/launchlab-data/actions/workflows/validate.yml/badge.svg)](https://github.com/StevenJeow/launchlab-data/actions/workflows/validate.yml)
[![Rockets](https://img.shields.io/badge/rockets-49-orange)](data/rockets.json)
[![Launches](https://img.shields.io/badge/launches-1877-blue)](data/rockets.json)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[中文](README.md) | [English](README.en.md)

**LaunchLab 火箭与航天知识 App 的开放数据仓库** —— 49 枚中外运载火箭、1877 条逐次发射记录、每枚火箭的长篇百科正文（构型演变、技术细节、配图）。

> Open dataset for [LaunchLab](https://github.com/StevenJeow/LaunchLab), a HarmonyOS rocket encyclopedia app.

## ⚠️ 数据由 AI 整理，欢迎找茬

这些数据是 AI 整理 + 人工校对的，**一定有错**：参数可能过时、日期可能偏差、构型演变可能漏版本、文字可能有张冠李戴。

**发现错误请直接提 Issue** —— 这是这个仓库最有价值的用法：

- [报数据错误](../../issues/new?template=data-error.yml)
- [补充缺少的型号 / 构型](../../issues/new?template=new-rocket.yml)
- [文字描述有误](../../issues/new?template=text-error.yml)

写清楚「哪枚火箭 + 哪里错 + 正确内容 + 出处」就够了，不用写得专业。想直接改代码看 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 目录

```
data/
  rockets.json            49 枚火箭的完整数据（含 detail 正文、launches 发射记录）
  detail-overrides/*.md   长篇详情的源文件（按型号 id 命名）
images/                   火箭图片（3:4 比例）
scripts/validate.js       数据校验脚本
```

## 访问方式

| 方式 | 地址 |
| --- | --- |
| GitHub Pages | https://stevenjeow.github.io/launchlab-data/data/rockets.json |
| 自有域名 | https://data.launchlab.stevenjeow.com/data/rockets.json |
| jsDelivr CDN | https://cdn.jsdelivr.net/gh/StevenJeow/launchlab-data@main/data/rockets.json |

## 数据结构

```json
{
  "rockets": [
    {
      "id": "long-march-5",
      "name": "长征五号",
      "nameEn": "Long March 5",
      "country": "中国",
      "status": "在役",
      "height": 57,
      "diameter": 5,
      "launchMass": 869,
      "leo": 25000,
      "gto": 14000,
      "stages": 2,
      "maidenFlight": "2016-11-03",
      "images": ["https://data.launchlab.stevenjeow.com/images/long-march-5.jpg"],
      "launches": [
        { "date": "2016-11-03", "name": "实践十七号", "orbit": "GTO", "status": "Success" }
      ],
      "detail": "## 概述\n..."
    }
  ]
}
```

### 主要字段

| 字段 | 说明 |
| --- | --- |
| id | 唯一标识（英文小写 + 连字符） |
| name / nameEn | 中文名 / 英文名 |
| country / status | 国家 / 在役·退役·研制中 |
| height / diameter / launchMass | 高度（米）/ 直径（米）/ 起飞质量（吨） |
| leo / gto / sso | 近地轨道 / 地球同步转移轨道 / 太阳同步轨道运力（千克） |
| stages / maidenFlight | 级数 / 首飞日期 |
| images | 图片地址数组 |
| launches | 逐次发射记录：date、name、orbit、status |
| detail | 长篇百科正文（Markdown） |
| relatedModels | 同系列型号 |
| dataNote / officialData / inferredData | 数据来源说明（官方口径 / 推测值） |

## detail 正文结构

每枚火箭的正文统一为：

1. 概述（多段）
2. 配图
3. 基本参数（表）
4. 研制背景
5. 各构型 / 各版本（每个版本单独一小节 + 单独一张参数表）
6. 技术特点、技术难点（表）
7. 发射记录（表）
8. 大事记（表）
9. 任务定位

排版约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 数据来源

- **发射记录、基本参数**：[Launch Library 2](https://ll.thespacedevs.com/)（The Space Devs 开放 API）
- **构型演变、研制背景**：中国航天科技集团、国家航天局、NASA、ESA、SpaceX 等官方通稿，以及公开报道
- **说明**：AI 整理的数据仅供参考，关键参数以官方发布为准；`inferredData` 字段标注了推测值

## 许可

采用 [MIT](LICENSE) 许可，数据与脚本均可自由使用、修改、再分发，引用请注明来源 `StevenJeow/launchlab-data`。

## 联系与反馈

| 想做什么 | 去哪 |
| --- | --- |
| 数据写错、参数过时、文字张冠李戴 | [提 Issue](https://github.com/StevenJeow/launchlab-data/issues/new/choose)（最快） |
| 想补型号 / 补构型 | [提 Issue](https://github.com/StevenJeow/launchlab-data/issues/new/choose) 或直接 PR |
| 有更好的火箭图片源 | 提 Issue 或发邮件，注明来源与授权 |
| App 界面 / 功能问题 | 提到 [LaunchLab 应用仓库](https://github.com/StevenJeow/LaunchLab/issues) |
| 其他任何事 | 邮箱：stevenjeow@gmail.com |

一个人维护，回复可能慢，但**每条都会看**。

## 相关仓库

- [LaunchLab](https://github.com/StevenJeow/LaunchLab) —— 鸿蒙 App 源码
- [StevenJeow.github.io](https://github.com/StevenJeow/StevenJeow.github.io) —— 个人主页
