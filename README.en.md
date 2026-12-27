# LaunchLab Data

[中文](README.md) | [English](README.en.md)

[![Validate data](https://github.com/StevenJeow/launchlab-data/actions/workflows/validate.yml/badge.svg)](https://github.com/StevenJeow/launchlab-data/actions/workflows/validate.yml)
[![Rockets](https://img.shields.io/badge/rockets-49-orange)](data/rockets.json)
[![Launches](https://img.shields.io/badge/launches-1877-blue)](data/rockets.json)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Open dataset behind LaunchLab, a HarmonyOS rocket encyclopedia app** — 49 Chinese and foreign launch vehicles, 1,877 launch records, and a long-form encyclopedia entry for each rocket (variant history, technical details, images).

> 中文说明见 [README.md](README.md)。

## ⚠️ Data is AI-compiled — please prove us wrong

The data is compiled by AI and manually proofread, so **there will be mistakes**: outdated specs, off-by-one dates, missing variants, text attached to the wrong rocket.

**Found an error? Open an Issue — that is the most valuable way to use this repo:**

- [Report a data error](../../issues/new?template=data-error.yml)
- [Suggest a missing rocket / variant](../../issues/new?template=new-rocket.yml)
- [Report a text error](../../issues/new?template=text-error.yml)

All you need is: which rocket + what is wrong + the correct value + a source. No need to write it professionally. If you want to edit files directly, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Layout

```
data/
  rockets.json            Full data for 49 rockets (detail text + launch records)
  detail-overrides/*.md   Source files for long-form detail text (named by rocket id)
images/                   Rocket images (3:4)
scripts/validate.js       Data validation script
```

## How to fetch

| Method | URL |
| --- | --- |
| GitHub Pages | https://stevenjeow.github.io/launchlab-data/data/rockets.json |
| Custom domain | https://data.launchlab.stevenjeow.com/data/rockets.json |
| jsDelivr CDN | https://cdn.jsdelivr.net/gh/StevenJeow/launchlab-data@main/data/rockets.json |

## Data format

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

### Main fields

| Field | Meaning |
| --- | --- |
| id | Unique id (lowercase English + hyphens) |
| name / nameEn | Chinese / English name |
| country / status | Country / active · retired · in development |
| height / diameter / launchMass | Height (m) / diameter (m) / liftoff mass (t) |
| leo / gto / sso | Payload capacity to LEO / GTO / SSO (kg) |
| stages / maidenFlight | Number of stages / maiden flight date |
| images | Array of image URLs |
| launches | Per-launch records: date, name, orbit, status |
| detail | Long-form encyclopedia text (Markdown, Chinese) |
| relatedModels | Models in the same family |
| dataNote / officialData / inferredData | Source notes (official figures / inferred values) |

## detail text structure

Each rocket's detail text follows the same order:

1. Overview (multiple paragraphs)
2. Images
3. Basic specs (table)
4. Development background
5. Variants / versions (one section + one spec table each)
6. Technical features and challenges (table)
7. Launch record (table)
8. Timeline (table)
9. Mission role

Formatting rules: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Data sources

- **Launch records and basic specs**: [Launch Library 2](https://ll.thespacedevs.com/) (The Space Devs open API)
- **Variant history and development background**: official releases from CASC, CNSA, NASA, ESA, SpaceX, plus public reporting
- **Note**: AI-compiled data is for reference only; defer to official sources for critical figures. Fields marked `inferredData` are estimates.

## Contact & feedback

| I want to... | Where |
| --- | --- |
| Report a data error, outdated spec, or wrong text | [Open an Issue](https://github.com/StevenJeow/launchlab-data/issues/new/choose) (fastest) |
| Add a missing rocket / variant | [Open an Issue](https://github.com/StevenJeow/launchlab-data/issues/new/choose) or send a PR |
| Share a better image source | Open an Issue or email me, with the source and license |
| Report an app UI / feature issue | [LaunchLab app repo](https://github.com/StevenJeow/LaunchLab/issues) |
| Anything else | Email: stevenjeow@gmail.com |

Maintained by one person — replies may be slow, but **every message is read**.

## License

[MIT](LICENSE). Data and scripts are free to use, modify and redistribute; please credit `StevenJeow/launchlab-data`.

## Related repositories

- [LaunchLab](https://github.com/StevenJeow/LaunchLab) — the HarmonyOS app source
- [StevenJeow.github.io](https://github.com/StevenJeow/StevenJeow.github.io) — personal site
