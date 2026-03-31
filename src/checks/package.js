
import fs from 'fs';
import chalk from 'chalk';

export function checkPackage() {
  if (!fs.existsSync('package.json')) {
    return { ok:false, penalty:20, message:chalk.red("❌ Missing package.json") };
  }
  return { ok:true, penalty:0, message:chalk.green("✅ package.json found") };
}
