#!/usr/bin/env node

/**
 * SHKOPA Secret Shield Scanner
 * Scans staged git files for accidental credential leaks before commit.
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

// Known secret pattern signatures
const SECRET_PATTERNS = [
  { name: 'Stripe Live Secret Key', regex: /sk_live_[0-9a-zA-Z]{24,}/ },
  { name: 'SendGrid API Key', regex: /SG\.[a-zA-Z0-9_-]{22}\.[a-zA-Z0-9_-]{43}/ },
  { name: 'AWS Access Key ID', regex: /AKIA[0-9A-Z]{16}/ },
  { name: 'GitHub Personal Access Token', regex: /ghp_[a-zA-Z0-9]{36}/ },
  { name: 'Private Key Block', regex: /-----BEGIN PRIVATE KEY-----/ },
  { name: 'Hardcoded Secret Assignment', regex: /(?:api[_-]?key|secret[_-]?key|auth[_-]?token|private[_-]?key)\s*[:=]\s*["'](?!your_|YOUR_|env\b|\${)[a-zA-Z0-9_\-\.]{16,}["']/i }
];

function getStagedFiles() {
  try {
    const output = execSync('git diff --cached --name-only', { encoding: 'utf-8' });
    return output.split('\n').map(f => f.trim()).filter(Boolean);
  } catch (err) {
    return [];
  }
}

function runScan() {
  const stagedFiles = getStagedFiles();
  let violationsFound = false;

  console.log(`${YELLOW}🛡️ Running SHKOPA Pre-Commit Secret Shield...${RESET}`);

  if (stagedFiles.length === 0) {
    console.log(`${GREEN}✔ No staged files to scan.${RESET}`);
    process.exit(0);
  }

  for (const file of stagedFiles) {
    // Block direct .env commits
    if (file === '.env' || file.startsWith('.env.') && !file.endsWith('.example')) {
      console.error(`${RED}[FATAL SECURITY ALERT] Attempted commit of sensitive environment file: ${file}${RESET}`);
      violationsFound = true;
      continue;
    }

    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) continue;
    
    // Ignore binaries, lockfiles, and scanner definition script
    if (file.endsWith('.pdf') || file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.lock') || file === 'scripts/secret-scan.js') continue;

    const content = fs.readFileSync(file, 'utf-8');

    for (const pattern of SECRET_PATTERNS) {
      if (pattern.regex.test(content)) {
        console.error(`${RED}[SECURITY VULNERABILITY DETECTED] ${pattern.name} found in file: ${file}${RESET}`);
        violationsFound = true;
      }
    }
  }

  if (violationsFound) {
    console.error(`\n${RED}❌ COMMIT REJECTED! Please remove hardcoded secrets or .env files before committing.${RESET}\n`);
    process.exit(1);
  } else {
    console.log(`${GREEN}✔ Secret scan passed cleanly. No exposed credentials detected.${RESET}\n`);
    process.exit(0);
  }
}

runScan();
