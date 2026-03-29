import tmi from 'tmi.js';

export class ChatService {
    client: tmi.Client;

    constructor(channel: string) {
        this.client = new tmi.Client({
            channels: [channel],
            options: { debug: true },
        });

        this.client.connect().catch(console.error);
    }

    onCommand(command: string, callback: (tags: tmi.ChatUserstate) => void) {
        this.client.on('message', (channel, tags, message, self) => {
            if (self) return;

            if (message.toLocaleLowerCase() === `!${command}`) {
                callback(tags);
            }
        });
    }
}
