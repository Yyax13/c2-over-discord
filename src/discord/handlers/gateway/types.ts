export type GatewayOpCode =
    | 1   // HEARTBEAT
    | 2   // IDENTIFY
    | 10  // HELLO
    | 11; // HEARTBEAT_ACK

    export type GatewayPayload<T = unknown> = {
    op: GatewayOpCode;
    d: T;
    s?: number | null;
    t?: string | null;
};

export type HelloPayload = {
    heartbeat_interval: number;
};

export type MessageCreatePayload = {
    id: string;
    channel_id: string;
    guild_id: string;
    content: string;
    author: {
        id: string;
        username: string;
    };
};

export type StartGatewayInput = {
    token: string;
    intents: number;

    onMessageCreate?: (msg: MessageCreatePayload) => Promise<void> | void;
    onOp2?: () => void;
    onEvent?: (payload: GatewayPayload) => void;
};

export type GatewayClient = {
    send: (payload: GatewayPayload) => void;
    close: () => void;
};
