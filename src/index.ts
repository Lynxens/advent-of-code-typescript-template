import {Puzzle} from "./types";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Please provide a day number as an argument. Example: npm run day 1');
  process.exit(1);
}

const dayNumber = parseInt(args[0]);
if (Number.isNaN(dayNumber) || !Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 25) {
  console.error('Invalid day number. Should be between 1 and 25.');
  process.exit(1);
}

const dayDirectory = `day${dayNumber.toString().padStart(2, '0')}`;

(async () => {
  console.log(`Solving puzzle in ${dayDirectory}`);
  const puzzle: Puzzle = (await import(`./days/${dayDirectory}`)).default;

  console.group('\nPart 1');
  console.time('Part 1 time');
  const part1Result = puzzle.part1(puzzle.input_file_path);
  console.log('Result:', part1Result);
  console.timeEnd('Part 1 time');
  console.groupEnd();

  console.group('\nPart 2');
  console.time('Part 2 time');
  const part2Result = puzzle.part2(puzzle.input_file_path);
  console.log('Result:', part2Result);
  console.timeEnd('Part 2 time');
  console.groupEnd();
})();

