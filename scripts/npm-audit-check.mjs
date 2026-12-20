#!/usr/bin/env node
/**
 * npm audit с реестром принятых рисков (отчёт 7-5 «Проверка проекта по OWASP», п. 2.7, 2.9).
 *
 *   node scripts/npm-audit-check.mjs
 *
 * Падает (код 1), если есть критичная или высокая уязвимость, которой нет в security/npm-audit-allowlist.json,
 * или если срок принятия риска истёк. Принятые уязвимости печатаются, но не роняют проверку.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const allowlist = JSON.parse(readFileSync(new URL('../security/npm-audit-allowlist.json', import.meta.url), 'utf8'));
const accepted = new Map(allowlist.accepted.map((entry) => [entry.advisory, entry]));

let raw;
try {
  raw = execFileSync('npm', ['audit', '--json'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
} catch (error) {
  // npm audit выходит с кодом 1, когда находит уязвимости: отчёт всё равно в stdout
  raw = error.stdout;
}
const report = JSON.parse(raw);
const today = new Date().toISOString().slice(0, 10);
const failures = [];
const seen = new Set();

for (const [name, vuln] of Object.entries(report.vulnerabilities ?? {})) {
  for (const via of vuln.via) {
    if (typeof via !== 'object' || !['high', 'critical'].includes(via.severity)) continue;
    const advisory = via.url.split('/').pop();
    const key = `${advisory}:${name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const entry = accepted.get(advisory);
    if (!entry) {
      failures.push(`${via.severity.toUpperCase()} ${name}: ${via.title} (${via.url})`);
    } else if (entry.until < today) {
      failures.push(`${via.severity.toUpperCase()} ${name}: срок принятия ${advisory} истёк ${entry.until} (${entry.risk})`);
    } else {
      console.log(`принято до ${entry.until}: ${via.severity} ${name} ${advisory} — ${entry.risk}`);
    }
  }
}

const meta = report.metadata?.vulnerabilities ?? {};
console.log(`npm audit: critical ${meta.critical ?? 0}, high ${meta.high ?? 0}, moderate ${meta.moderate ?? 0}, low ${meta.low ?? 0}`);
if (failures.length) {
  console.error('Непринятые критичные и высокие уязвимости:\n  ' + failures.join('\n  '));
  process.exit(1);
}
console.log('npm audit: непринятых критичных и высоких уязвимостей нет');
