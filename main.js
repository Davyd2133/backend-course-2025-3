// main.js (Частина 1 виконана повністю)
import { Command } from "commander";
import fs from "fs";

const program = new Command();

program
  // робимо НЕ required, щоб вивести ВЛАСНИЙ текст помилки як в ТЗ
  .option("-i, --input <path>", "Input JSON file path")
  .option("-o, --output <path>", "Output file path")
  .option("-d, --display", "Display result in console");

program.parse(process.argv);
const opt = program.opts();

/* 1) Помилка, якщо не задано -i */
if (!opt.input) {
  console.error("Please, specify input file"); // точний текст з ТЗ
  process.exit(1);
}

/* 2) Помилка, якщо файлу не існує */
if (!fs.existsSync(opt.input)) {
  console.error("Cannot find input file"); // точний текст з ТЗ
  process.exit(1);
}

/* 3) Плейсхолдер результату (в Частині 2 тут буде реальний вивід) */
const result = "OK";

/* 4) Правила виводу:
   - якщо НЕ задано ні -o, ні -d — нічого не виводимо
   - якщо задано -o — пишемо у файл
   - якщо задано -d — друкуємо в консоль
   - якщо обидва — робимо і те, і те
*/
if (opt.output) fs.writeFileSync(opt.output, result);
if (opt.display) console.log(result);
