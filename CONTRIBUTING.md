# 贡献指南 · Contributing

LaunchLab 的火箭数据是 AI 整理 + 人工校对的结果，**难免有错**。发现错误、缺漏、过时信息，欢迎直接提 Issue 或 PR——这正是这个仓库存在的意义。

## 怎么报错（最快）

1. 打开 [Issues](../../issues/new/choose)，选模板：
   - **数据错误**：参数写错、日期不对、状态过时
   - **缺少型号 / 缺少版本**：想补一枚火箭或一个构型
   - **文字描述有误**：百科文字写错、张冠李戴
2. 写清楚：**哪枚火箭（id 或名称）+ 哪个字段/哪一段 + 正确内容 + 出处链接**
3. 不用怕写得不专业，能指出问题就够了。

## 直接改（推荐）

1. Fork 仓库
2. 改 `data/rockets.json`（或 `data/detail-overrides/<id>.md`）
3. 本地跑校验：`node scripts/validate.js`
4. 提 PR，说明改了什么、依据是什么

## 数据格式

`data/rockets.json` 结构：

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

### 字段约定

| 字段 | 单位 / 取值 | 说明 |
| --- | --- | --- |
| height / diameter | 米 | 数字 |
| launchMass | 吨 | 数字 |
| leo / gto / sso | 千克 | 数字，未知填 `null` |
| stages | 数字 | 级数 |
| status | 在役 / 退役 / 研制中 | 中文 |
| maidenFlight | YYYY-MM-DD | 首飞日期 |
| launches[].status | Success / Failure / Partial Failure | 英文 |
| detail | Markdown | 详情正文，小节用 `## ` |

### detail 排版约定

- 小节顺序：概述 → 基本参数 → 研制背景 → 各构型/版本 → 技术特点 → 发射记录 → 大事记 → 任务定位
- **表格优先**，尽量不用项目符号列表
- 每个构型/版本单独一小节 + 单独一张参数表
- 配图用 `![说明](https://...)`，图片放 `images/` 目录
- 数字要有出处，不确定的写"约"或标注"待核实"

## 数据来源

- Launch Library 2（https://ll.thespacedevs.com/）——发射记录、基本参数
- 官方通稿：中国航天科技集团、国家航天局、NASA、ESA、SpaceX 等
- 公开报道与百科条目——背景、构型演变

引用非官方来源时请在 PR 里注明来源和可信度。

## 提交前检查

```bash
node scripts/validate.js
```

CI 也会自动跑这个脚本，不通过会被拦下来。
