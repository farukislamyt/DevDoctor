
import fs from 'fs';
import chalk from 'chalk';

export function checkSecrets() {
  const files = fs.readdirSync('.');
  const suspicious = files.find(f => f.includes('key') || f.includes('secret'));

  if (suspicious) {
    return {
      ok:false,
      penalty:30,
      message:chalk.yellow("⚠️ Possible secret file detected: " + suspicious)
    };
  }

  return { ok:true, penalty:0, message:chalk.green("✅ No obvious secrets found") };
}
