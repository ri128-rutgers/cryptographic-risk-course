// Rebuilds content/samples.js from labs/sample-data. Run: node tools-build-samples.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const dir = "labs/sample-data";
const items = readdirSync(dir).sort().map(n => ({ name: n, text: readFileSync(`${dir}/${n}`, "utf8") }));
writeFileSync("content/samples.js", "/* Generated from labs/sample-data by tools-build-samples.mjs. Real OpenSSL output; lab fixtures only. */\nwindow.CRM = window.CRM || {};\nCRM.samples = " + JSON.stringify(items) + ";\n");
console.log(items.length + " samples written");
