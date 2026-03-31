
import { checkEnv } from './checks/env.js';
import { checkPackage } from './checks/package.js';
import { checkSecrets } from './checks/secrets.js';

export async function runChecks() {
  let score = 100;

  const results = [
    checkEnv(),
    checkPackage(),
    checkSecrets()
  ];

  results.forEach(r => {
    if (!r.ok) score -= r.penalty;
    console.log(r.message);
  });

  return { score };
}
