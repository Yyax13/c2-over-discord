export type SendMessageInput = {
    token: string;
    channelId: string;
    content: string;
    replyTo?: string | null;
    maxRetries?: number;
};

export type DiscordMessage = {
    id: string;
    channel_id: string;
    content: string;
    author: {
        id: string;
        username: string;
        discriminator: string;
        bot?: boolean;
    };
    timestamp: string;
    edited_timestamp: string | null;
};
