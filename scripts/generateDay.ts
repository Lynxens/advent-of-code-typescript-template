import { existsSync, mkdirSync, copyFileSync, writeFileSync } from "fs"
import path from "path";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Please provide a day number as an argument. Example: npm run new-day 1');
  process.exit(1);
}

const dayNumber = parseInt(args[0]);
if (Number.isNaN(dayNumber) || !Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 25) {
  console.error('Invalid day number. Should be between 1 and 25.');
  process.exit(1);
}

const dayString = `day${dayNumber.toString().padStart(2, '0')}`;
const dayDirectory = path.join(__dirname, `../src/days/${dayString}`);

if (existsSync(dayDirectory)) {
  console.error(`${dayDirectory} already exists.`);
  process.exit(1);
}

console.log(`Generating ${dayDirectory}`);
mkdirSync(dayDirectory);
copyFileSync(path.join(__dirname, 'template.ts.tpl'), path.join(dayDirectory, 'index.ts'));
writeFileSync(path.join(dayDirectory, 'input.txt'), '');
writeFileSync(path.join(dayDirectory, 'input_test_1.txt'), '');
writeFileSync(path.join(dayDirectory, 'input_test_2.txt'), '');



