import {DiscordMessage, SendMessageInput} from "./types.ts"

async function sendMessage({
    token,
    channelId,
    content,
    replyTo = null,
    maxRetries = 5
}: SendMessageInput): Promise<DiscordMessage> {

    const url = `https://discord.com/api/v10/channels/${channelId}/messages`;

    const body: {
        content: string;
        message_reference?: {
            message_id: string;
        };
    } = {
        content
    };

    if (replyTo) {
        body.message_reference = {
            message_id: replyTo
        };
    }

    for (let attempt = 0; attempt < maxRetries; attempt++) {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        if (res.status === 429) {
            const data: { retry_after?: number } = await res.json();
            const retryAfter = data.retry_after ?? 1;

            await new Promise<void>(resolve =>
                setTimeout(resolve, retryAfter * 1000)
            );
            continue;
        }

        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Erro ${res.status}: ${err}`);
        }

        return await res.json() as DiscordMessage;
    }

    throw new Error("Rate-limit excedido (maxRetries)");
}

export default sendMessage;
