import fs from "node:fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync(
  "/output/" + file.replace(".in", ".out"),
  text.replace(/([^\n])([^\n])/ug, "$2$1")
);
