import {GatewayClient, GatewayOpCode, GatewayPayload, HelloPayload, MessageCreatePayload, StartGatewayInput} from "./types.ts";
import WebSocket from "ws";

function startGateway({
    token,
    intents,
    onMessageCreate = async () => {},
    onOp2 = () => {},
    onEvent = () => {}
}: StartGatewayInput): GatewayClient {

    const GATEWAY_URL = "wss://gateway.discord.gg/?v=10&encoding=json";

    let ws: WebSocket;
    let seq: number | null = null;
    let heartbeatTimer: NodeJS.Timeout | null = null;

    function send(payload: GatewayPayload): void {
        if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify(payload));
        }
    }

    function startHeartbeat(interval: number): void {
        if (heartbeatTimer) clearInterval(heartbeatTimer);

        heartbeatTimer = setInterval(() => {
            send({
                op: 1,
                d: seq
            });
        }, interval);
    }

    function identify(): void {
        send({
            op: 2,
            d: {
                token,
                intents,
                properties: {
                    os: "linux",
                    browser: "custom",
                    device: "custom"
                }
            }
        });

        onOp2();
    }

    function connect(): void {
        ws = new WebSocket(GATEWAY_URL);

        ws.on("message", (raw) => {
            const payload = JSON.parse(raw.toString()) as GatewayPayload;

          const { op, t, d, s } = payload;

            if (typeof s === "number") {
                seq = s;
            }

            onEvent(payload);

            switch (op) {
                case 10: { // HELLO
                    const hello = d as HelloPayload;
                    startHeartbeat(hello.heartbeat_interval);
                    identify();
                    break;
                }

                case 11: // HEARTBEAT_ACK
                    break;
            }

          if (t === "MESSAGE_CREATE" || t === "MESSAGE_UPDATE") {
                onMessageCreate(d as MessageCreatePayload);
            }
        });

        ws.on("close", () => {
            if (heartbeatTimer) clearInterval(heartbeatTimer);
        });

        ws.on("error", (err) => {
            console.error("WS error:", err.message);
        });
    }

    connect();

    return {
        send,
        close: () => {
            if (heartbeatTimer) clearInterval(heartbeatTimer);
            ws?.close();
        }
    };
}

export default startGateway;
