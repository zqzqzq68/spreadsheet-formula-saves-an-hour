// One Spreadsheet Formula That Saves an Hour
// Writes the entry text (<= 1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Ranked customer totals from raw orders, one cell (Google Sheets).
Paste in E2, data in A:C = Customer | Date | Amount:
=SORT(QUERY(A2:C,"select A,sum(C),count(C) where A<>'' group by A label sum(C) '',count(C) ''",0),2,FALSE)

Example input (A:C):
Ana | 2026-01-03 | 120
Bo | 2026-01-04 | 80
Ana | 2026-01-09 | 30
Cy | 2026-01-10 | 200
Bo | 2026-01-11 | 20
Spills from E2 (Customer | Total | Orders):
Cy | 200 | 1
Ana | 150 | 2
Bo | 100 | 2

When to use: instead of re-pivoting hundreds of order rows weekly, paste once; totals rebuild as rows land, no drag-down, no pivot refresh.

Error checklist:
- Blank totals/#VALUE!: Amount is text. Select C, Format > Number; check =SUM(C2:C) > 0.
- Customer missing: capped A2:C500 drops row 501+. Keep open-ended A2:C.
- #REF! spill blocked: clear cells right of/below E2; result needs 3 free columns.
- Wrong grouping: groups by A, sums C; keep Customer|Date|Amount order.
- Blank rows counted: where A<>'' drops them; do not delete it.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} chars)`);
