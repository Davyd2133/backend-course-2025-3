import { Command } from "commander";

const program = new Command();

program
  .requiredOption("-i, --input <path>", "Input JSON file path")
  .option("-o, --output <path>", "Output file path")
  .option("-d, --display", "Display result in console");

program.parse(process.argv);
const opts = program.opts();

// Поки що просто перевірка, що аргументи читаються:
if (!opts.input) {
  console.error("Please, specify input file");
  process.exit(1);
}
if (opts.display) {
  console.log("CLI OK. Got options:", opts);
}
