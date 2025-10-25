import { describe, test, expect } from 'vitest'
import {readdirSync} from "fs";
import path from "path";
import {Puzzle} from "./types";

describe('Run all tests', async () => {
  const days = readdirSync(path.join(__dirname, 'days'), { withFileTypes: true })
    .filter(dirent => dirent.isDirectory() && dirent.name.match(/^day\d{2}$/))
    .map(dirent => dirent.name)
    .sort((a, b) => {
      const dayA = parseInt(a.replace('day', ''), 10);
      const dayB = parseInt(b.replace('day', ''), 10);
      return dayA - dayB;

    });

  for (const day of days) {
    const puzzle: Puzzle = (await import(`./days/${day}/index.ts`)).default;

    if (puzzle.part1_tests.length) {
      test(`${day} - part 1`, () => {
        puzzle.part1_tests.forEach(testCase => {
          expect(puzzle.part1(testCase.input_file_path, ...(testCase.extra_args ?? [])).toString()).toBe(
            testCase.expected_output.toString()
          );
        });
      });
    }

    if (puzzle.part2_tests.length) {
      test(`${day} - part 2`, () => {
        puzzle.part2_tests.forEach(testCase => {
          expect(puzzle.part2(testCase.input_file_path, ...(testCase.extra_args ?? [])).toString()).toBe(
            testCase.expected_output.toString()
          );
        });
      });
    }
  }
});