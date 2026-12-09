// 72-Hour Zero-Capital $500 Playbook — make.fun entry program.
//
// A solo developer with $0 upfront capital and a free AI coding assistant
// earns a first $500 within 72 hours, paid on completion. The program writes
// the whole playbook as one short text to <output>/entry.txt (1-1000 chars,
// the competition gate). Node 22+, standard library only, deterministic:
// the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The playbook: 993 characters. Every step names the exact platform, the
// exact buyer and their pain point, the exact deliverable, the exact price,
// and the exact outreach script — nothing generic, nothing left to research.
const PLAYBOOK =
  "GOAL: $500 in 72 hours, $0 spent. BUYER: solo dental practices on Google Maps with no online booking -- 30% of after-hours calls go unanswered, and each lost new patient is worth ~$150. HOUR 0-4: free ChatGPT builds a one-page missed-call booking page (pick service + time, form texts the front desk); host free on Cloudflare Pages. PRICE: $250 per page, paid on delivery via Stripe payment link. HOUR 4-24: email 40 practices (addresses from their websites). SCRIPT: \"Hi Dr [Name], I built a booking page for [Practice]: patients book in 30 seconds instead of phoning. Demo: [link]. $250 once, live today -- pay only if you keep it. Shall I switch it on?\" HOUR 24-48: send each replier their demo pre-filled with their name, logo and opening hours. HOUR 48-72: phone every warm lead and close; follow up once after 24h of silence, and send the Stripe link live on the call. MATH: 40 emails -> 8 replies -> 4 demos -> 2 sales x $250 = $500. COST: $0 -- free AI, free hosting, free Stripe link.";

const chars = [...PLAYBOOK].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`playbook must be 1-1000 characters, got ${chars}`);
}

const outDir =
  process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAYBOOK, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
