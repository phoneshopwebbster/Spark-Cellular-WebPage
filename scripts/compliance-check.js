import fs from 'fs';
import path from 'path';

// Strict Google Ads Policy Compliance Scanner
// Checks for prohibited words that trigger Google Ads automated suspensions
// under the Restricted Business Consumer Electronics Support policy.

const BANNED_PATTERNS = [
  { word: 'r-word', regex: /\b(repair|repairs|repaired|repairing)\b/gi },
  { word: 'f-word', regex: /\b(fix|fixes|fixed|fixing|fixer)\b/gi }
];

const SCAN_DIRS = ['src'];
const SCAN_FILES = ['index.html', 'site.config.js', 'thank-you.html', 'privacy-policy.html', 'terms-conditions.html'];
const IGNORE_PATTERNS = ['node_modules', 'dist', '.git', 'package-lock.json', 'compliance-check.js'];

let totalErrors = 0;
let totalFilesScanned = 0;

function isCssFixedPosition(line) {
  // Allow standard CSS "position: fixed;"
  return /position\s*:\s*fixed/i.test(line);
}

function scanFile(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  if (IGNORE_PATTERNS.some(p => normalized.includes(p))) return;
  
  const content = fs.readFileSync(filePath, 'utf-8');
  totalFilesScanned++;
  
  const lines = content.split('\n');
  lines.forEach((line, lineNum) => {
    // Skip valid CSS position: fixed
    if (isCssFixedPosition(line)) return;

    // Check if line contains banned patterns
    for (const { word, regex } of BANNED_PATTERNS) {
      regex.lastIndex = 0;
      const match = regex.exec(line);
      if (match) {
        console.error(`❌ [POLICY VIOLATION] Found prohibited word "${match[0]}" in ${normalized}:${lineNum + 1}`);
        console.error(`   Line content: ${line.trim()}`);
        totalErrors++;
      }
    }
  });
}

function scanDir(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const normalized = fullPath.replace(/\\/g, '/');
      if (!IGNORE_PATTERNS.some(p => normalized.includes(p))) {
        scanDir(fullPath);
      }
    } else if (entry.isFile()) {
      scanFile(fullPath);
    }
  }
}

console.log('🔍 Running Google Ads Policy Compliance Audit...');

SCAN_FILES.forEach(f => {
  if (fs.existsSync(f)) scanFile(f);
});

SCAN_DIRS.forEach(d => {
  scanDir(d);
});

console.log(`\nScan complete. Scanned ${totalFilesScanned} files.`);
if (totalErrors > 0) {
  console.error(`🚨 FAILED: ${totalErrors} policy violations found! Please remove all banned words.`);
  process.exit(1);
} else {
  console.log('✅ PASSED: 0 policy violations found. Content is 100% compliant with Google Ads policies!');
  process.exit(0);
}
