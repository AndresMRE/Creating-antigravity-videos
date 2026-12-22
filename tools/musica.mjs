import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const buscarPython = () => {
  if (process.platform !== "win32") return "python3";
  const local = process.env.LOCALAPPDATA ?? "";
  const candidatos = [
    path.join(local, "Programs", "Python", "Python312", "python.exe"),
    path.join(local, "Programs", "Python", "Python311", "python.exe"),
    path.join(local, "Programs", "Python", "Python313", "python.exe"),
    "python",
    "py",
  ];
  for (const c of candidatos) {
    if (c.includes(path.sep) && !fs.existsSync(c)) continue;
    const probe = spawnSync(c, ["--version"], { encoding: "utf8" });
    if (probe.status === 0 && /Python 3\./i.test((probe.stdout ?? "") + (probe.stderr ?? ""))) return c;
  }
  return "python";
};

const pyCmd = buscarPython();
const args = process.argv.slice(2);
const r = spawnSync(pyCmd, ["tools/musica.py", ...args], { stdio: "inherit" });
process.exit(r.status ?? 1);
