/**
 * A second instance of an app must activate the first one and exit. Run it on
 * a private bus: `deno task test:second-instance`.
 */
import process from "node:process";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { EventLoop } from "../src/high/eventloop.ts";
import { Application, ApplicationFlags } from "../src/high/gtk4.ts";

const second = process.argv[2] === "second";
const app = new Application("com.example.Second", ApplicationFlags.NONE);
const loop = new EventLoop();
let activations = 0;
app.onActivate(() => {
  if (second) throw new Error("The second instance activated itself");
  activations++;
  if (activations === 1) setTimeout(launch);
});

function launch() {
  const runtime = "Deno" in globalThis && Deno.version?.deno
    ? ["run", "--allow-all"]
    : [];
  const child = spawn(
    process.execPath,
    [...runtime, fileURLToPath(import.meta.url), "second"],
    { stdio: "inherit" },
  );
  const timer = setTimeout(() => child.kill(), 20000);
  child.on("exit", (code) => {
    clearTimeout(timer);
    // The message may arrive just after the process is gone.
    setTimeout(() => {
      loop.stop();
      if (code !== 0 || activations !== 2) {
        console.error(`second exited with ${code}, ${activations} activations`);
        process.exit(1);
      }
      console.log("ok a second instance activates the first and exits");
    }, 300);
  });
}

await loop.start(app);
