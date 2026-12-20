import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
const checks = [
  ["dark bg", html.includes("#0f1115")],
  ["card", html.includes("#1a1f2a")],
  ["purple", html.includes("#7c3aed")],
  ["light theme", html.includes("body.light") && html.includes("#f8fafc")],
  ["brand", html.includes("TypeLite")],
  ["modes", html.includes("Time") && html.includes("Words")],
  ["difficulty", html.includes("Beginner") && html.includes("Standard") && html.includes("Expert")],
  ["durations", html.includes("30s") && html.includes("60s") && html.includes("120s")],
  ["word counts", html.includes('data-words="25"') && html.includes('data-words="100"')],
  ["restart", html.includes("Restart")],
  ["music demo", html.includes("Electronic") && html.includes("Lo-Fi") && html.includes("Upbeat")],
  ["live wpm", html.includes('id="statWpm"')],
  ["accuracy", html.includes('id="statAcc"')],
  ["timer", html.includes('id="statTime"')],
  ["world record", html.includes("Barbara Blackburn") && html.includes("216 WPM")],
  ["leaderboard filters", html.includes("All-time") && html.includes("Weekly XP") && html.includes("Daily") && html.includes("My Time")],
  ["profile xp", html.includes("XP") && html.includes("Best time based")],
  ["login demo", html.includes("Demo login only")],
  ["register demo", html.includes("minimum 12 characters")],
  ["premium demo", html.includes("Premium demo") && html.includes("no payment form")],
  ["premium price benefits", html.includes("Upgrade to Premium") && html.includes("$9.99/month") && html.includes("Expert Mode") && html.includes("Background Music") && html.includes("Ad-Free Experience") && html.includes("Priority Support")],
  ["premium starts locked", html.includes("premium:false") && html.includes('id="expertPro"') && html.includes('id="musicPro"')],
  ["premium activation removes badges", html.includes("Premium activated (demo)") && html.includes("PRO badges removed") && html.includes('expertPro").style.display') && html.includes('musicPro").style.display')],
  ["back home", html.includes("Back to Home")],
  ["no voiceflow", !/voiceflow/i.test(html)],
  ["no card fields", !/cvv|card number|payment_confirmed/i.test(html)],
  ["no comments", !html.includes("<!--") && !/^\s*\/\//m.test(html)],
  ["paste blocked", html.includes("paste")],
  ["iife scope", html.includes("(function(){")],
  ["static label", html.includes("Static demo with sample data")]
];
let failed = 0;
for (const [name, ok] of checks) {
  if (!ok) { console.log("FAIL " + name); failed++; }
}
console.log(checks.length + " checks, " + failed + " failures");
process.exit(failed ? 1 : 0);
