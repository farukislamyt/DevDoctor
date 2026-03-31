
import fs from 'fs';
import chalk from 'chalk';

export function checkEnv() {
  if (!fs.existsSync('.env')) {
    return { ok:false, penalty:20, message:chalk.red("❌ Missing .env file") };
  }
  return { ok:true, penalty:0, message:chalk.green("✅ .env found") };
}
