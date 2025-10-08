// main.js — Частина 1 + Частина 2 (варіант 7)
import { Command } from "commander";
import fs from "fs";

const program = new Command();

program
  // НЕ required, щоб вивести власний текст помилки з ТЗ
  .option("-i, --input <path>", "Input JSON file path")
  .option("-o, --output <path>", "Output file path")
  .option("-d, --display", "Display result in console")
  // Варіант 7:
  .option("-h, --humidity", "Include Humidity3pm in output")
  .option("-r, --rainfall <num>", "Show records with Rainfall greater than the given number");

program.parse(process.argv);
const opt = program.opts();

/* --- Частина 1: валідaція аргументів --- */
if (!opt.input) {
  console.error("Please, specify input file");       // точний текст з ТЗ
  process.exit(1);
}
if (!fs.existsSync(opt.input)) {
  console.error("Cannot find input file");            // точний текст з ТЗ
  process.exit(1);
}

/* --- Частина 2: читання/обробка/вивід --- */
// 1) Читання JSON (readFileSync за вимогою)
let data;
try {
  const raw = fs.readFileSync(opt.input, "utf-8");    // readFileSync
  data = JSON.parse(raw);
} catch {
  // якщо файл зіпсований — поводимось як з "не знайдено"
  console.error("Cannot find input file");
  process.exit(1);
}

// 2) Нормалізація джерела: очікуємо масив записів
if (!Array.isArray(data)) data = [];

// 3) Фільтр -r/--rainfall (Rainfall > поріг)
let result = data;
if (opt.rainfall !== undefined) {
  const limit = Number(opt.rainfall);
  result = result.filter(r => Number(r?.Rainfall) > limit);
}

// 4) Формування рядків виводу:
// формат: Rainfall Pressure3pm [Humidity3pm якщо -h]
const lines = result.map(r => {
  const rain = r?.Rainfall ?? "N/A";
  const press = r?.Pressure3pm ?? "N/A";
  const row = [`${rain}`, `${press}`];
  if (opt.humidity) row.push(`${r?.Humidity3pm ?? "N/A"}`);
  return row.join(" ");
}).join("\n");

// 5) Вивід згідно з Частиною 1:
// - якщо немає -o і -d — нічого не друкуємо;
// - якщо є -o — запис у файл (writeFileSync за вимогою);
// - якщо є -d — друк у консоль;
// - якщо обидва — і файл, і консоль.
if (opt.output) fs.writeFileSync(opt.output, lines);  // writeFileSync
if (opt.display) console.log(lines);
