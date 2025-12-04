import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runDay(day: number): Promise<void> {
  const dayPadded = String(day).padStart(2, "0");
  const inputPath = path.join(__dirname, "..", "inputs", `${dayPadded}.txt`);
  const solutionPath = path.join(__dirname, "days", `day${dayPadded}.js`);

  if (!fs.existsSync(inputPath)) {
    console.error(`❌ Input file not found: inputs/${dayPadded}.txt`);
    process.exit(1);
  }

  if (!fs.existsSync(solutionPath)) {
    console.error(`❌ Solution file not found: src/days/day${dayPadded}.ts`);
    process.exit(1);
  }

  const input = fs.readFileSync(inputPath, "utf-8");

  try {
    const solution = await import(`./days/day${dayPadded}.js`);
    
    console.log(`🎄 Day ${day} - Advent of Code 2025\n`);
    
    if (solution.part1) {
      const result1 = solution.part1(input);
      console.log(`Part 1: ${result1}`);
    } else {
      console.log("Part 1: Not implemented");
    }

    if (solution.part2) {
      const result2 = solution.part2(input);
      console.log(`Part 2: ${result2}`);
    } else {
      console.log("Part 2: Not implemented");
    }
  } catch (error) {
    console.error(`❌ Error running day ${day}:`, error);
    process.exit(1);
  }
}

const day = process.argv[2]
  ? parseInt(process.argv[2], 10)
  : new Date().getDate();

if (isNaN(day) || day < 1 || day > 25) {
  console.error("❌ Please provide a valid day (1-25) or run without arguments to use today's date");
  console.error("Usage: npm start [day]");
  process.exit(1);
}

runDay(day).catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
