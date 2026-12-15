const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// public/scripts/date-check.js is a browser ES module; jest here is CommonJS, so run it in a plain Node child.
test("checkTypedDate accepts real DD/MM/YYYY dates only", () => {
  const src = fs.readFileSync(path.join(__dirname, "../public/scripts/date-check.js"), "utf8");
  const cases = ["26/04/2022", "29/02/2024", "29/02/2023", "31/04/2023", "00/01/2023", "01/00/2023", "15/08/23", "01/01/0050", "01/01/0500", "5/4/2022", "", "26/04/2022 "];
  const code = `const { checkTypedDate } = await import("data:text/javascript," + encodeURIComponent(process.env.SRC));
console.log(JSON.stringify(${JSON.stringify(cases)}.map((c) => checkTypedDate(c))));`;
  const out = execFileSync(process.execPath, ["--input-type=module", "-e", code], { env: { ...process.env, SRC: src }, encoding: "utf8" });
  expect(JSON.parse(out)).toEqual(["26/04/2022", "29/02/2024", null, null, null, null, null, null, null, null, null, null]);
});
