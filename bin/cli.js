
#!/usr/bin/env node
import { Command } from 'commander';
import { runChecks } from '../src/core.js';

const program = new Command();

program
  .name('devdoctor')
  .description('🩺 Project health audit CLI')
  .version('2.0.0');

program
  .option('-v, --verbose', 'Verbose output')
  .action(async (opts) => {
    console.log("🩺 Running DevDoctor...");
    const result = await runChecks(opts);

    console.log("\n📊 Health Score:", result.score + "/100");
  });

program.parse();
