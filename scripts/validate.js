// 数据校验：字段完整性 + 结构一致性
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'rockets.json');
const raw = fs.readFileSync(file, 'utf8');
let db;
try {
  db = JSON.parse(raw);
} catch (e) {
  console.error('❌ JSON 解析失败：' + e.message);
  process.exit(1);
}

const errors = [];
const warn = [];
const rockets = db.rockets || [];

const REQUIRED = ['id', 'name', 'nameEn', 'country', 'status', 'description', 'detail'];
const SECTIONS = ['## 概述', '## 基本参数', '## 发射记录'];
const STATUS = new Set(['成功', '失败', '部分成功', 'Success', 'Failure', 'Partial Failure']);
const seen = new Set();

if (!Array.isArray(rockets) || rockets.length === 0) errors.push('rockets 为空或不是数组');

rockets.forEach((r, i) => {
  const tag = (r && (r.id || r.name)) || ('#' + i);
  if (!r || typeof r !== 'object') { errors.push(tag + ': 不是对象'); return; }
  REQUIRED.forEach(k => {
    if (r[k] === undefined || r[k] === null || r[k] === '') errors.push(tag + ': 缺少字段 ' + k);
  });
  if (r.id && seen.has(r.id)) errors.push(tag + ': id 重复');
  if (r.id) seen.add(r.id);

  if (r.detail) {
    SECTIONS.forEach(s => {
      if (r.detail.indexOf(s) < 0) errors.push(tag + ': detail 缺少小节 ' + s);
    });
    if (/!\[[^\]]*\]\(\s*\)/.test(r.detail)) errors.push(tag + ': 存在空图片链接');
    if (/^\s*[-*]\s+/m.test(r.detail)) warn.push(tag + ': detail 中存在项目符号列表（建议用表格）');
  }

  (r.launches || []).forEach((l, j) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(l.date || '')) errors.push(tag + ': 第 ' + (j + 1) + ' 条发射记录日期格式错误 ' + l.date);
    if (l.status && !STATUS.has(l.status)) errors.push(tag + ': 发射记录状态未知 ' + l.status);
  });

  ['leo', 'gto', 'height', 'diameter', 'launchMass'].forEach(k => {
    if (r[k] !== null && r[k] !== undefined && typeof r[k] !== 'number') errors.push(tag + ': ' + k + ' 应为数字');
  });
});

console.log('型号数：' + rockets.length + '，发射记录数：' + rockets.reduce((n, r) => n + ((r.launches || []).length), 0));
if (warn.length) console.log('⚠️ 提示 ' + warn.length + ' 条：\n  ' + warn.slice(0, 20).join('\n  '));
if (errors.length) {
  console.error('❌ 发现 ' + errors.length + ' 个错误：\n  ' + errors.slice(0, 50).join('\n  '));
  process.exit(1);
}
console.log('✅ 数据校验通过');
