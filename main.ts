import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A seven-day desk-break plan: one routine a day, 5 minutes or less, no equipment.
const LIMIT = 1000;
const text = [
  "7-Day Desk Break (5 min a day, seated or standing, no equipment; stop if anything hurts)",
  "Mon 10:30: Neck tilts, ear to shoulder, 15 s each side x2. Shoulder rolls 10 back. Eyes: look 6 m away 20 s x3.",
  "Tue 11:00: Chin tucks 10 (hold 3 s). Seated twist, hand on chair back, 15 s each side x2. Box breath 4-4-4-4 x4.",
  "Wed 14:00: Stand. Calf raises 15. Hands on desk edge, step back, hip hinge chest stretch 20 s x2. Palm-cover eyes 30 s.",
  "Thu 15:00: Wrist circles 10 each way. Prayer stretch 20 s. Shoulder blade squeeze 10 (hold 3 s). 20-20-20 eye rest x3.",
  "Fri 11:30: Sit tall, feet flat, ears over shoulders 30 s. Seated cat-cow 8 slow. Exhale-longer breath 4 in, 6 out x5.",
  "Sat (any time): Stand, overhead reach 20 s x2. Gentle side bend 15 s each side. Walk 2 min. Blink slowly 10.",
  "Sun (evening): Neck tilts 15 s each side, shoulder rolls 10, then 1 min of slow nose breathing, eyes closed.",
].join("\n");

const n = [...text].length;
if (n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
