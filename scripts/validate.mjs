// CLI: npm run validate — fails on errors, prints warnings.
import { loadData, validate } from "./lib.mjs";

const data = loadData();
const { errors, warnings } = validate(data);

for (const w of warnings) console.warn(`warning: ${w}`);
for (const e of errors) console.error(`error: ${e}`);

console.log(
  `Checked ${data.tools.length} tools, ${data.migrations.length} migrations, ${data.categories.length} categories: ` +
    `${errors.length} error(s), ${warnings.length} warning(s).`
);

if (errors.length) process.exit(1);
