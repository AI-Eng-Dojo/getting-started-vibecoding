// wrangler deploy の前に、コミットしていない変更が無いかを確かめる
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

// if の条件は目安なので、別のコマンド（$() を含むコミットなど）で起動することがある。そのときは何もしない
let command;
try { command = JSON.parse(readFileSync(0, "utf8")).tool_input.command; } catch { /* 読めなければ確認を続ける */ }
if (typeof command === "string" && !/\bnpx\s+wrangler\s+deploy\b/.test(command)) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const r = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" });
if (r.error || r.status !== 0) {
  process.stderr.write("git status を実行できなかったため、デプロイを止めました。\n");
  process.exit(2);
}
if (r.stdout.trim() !== "") {
  process.stderr.write(
    "コミットしていない変更があるため、デプロイを止めました。\n" +
    r.stdout +
    "先にコミットして、コミット前のレビューを通してください。\n",
  );
  process.exit(2);
}
