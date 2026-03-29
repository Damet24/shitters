import { Scene } from 'phaser';
import { ChatService } from '../lib/chat-service';

export class Game extends Scene {
    chat: ChatService;
    shitsGroup: Phaser.Physics.Arcade.Group;

    constructor() {
        super({
            key: 'Game',
            physics: {
                arcade: {
                    gravity: { y: 400, x: 0 },
                    debug: false
                }
            }
        });
    }

    preload() {
        this.load.setPath('assets');
        this.load.image('popo', 'popo.png');
    }

    create() {
        this.chat = new ChatService('tractomula24');

        this.shitsGroup = this.physics.add.group({
            bounceX: 0.3,
            bounceY: 0.3,
            collideWorldBounds: true
        });

        this.physics.add.collider(this.shitsGroup, this.shitsGroup);

        this.chat.onCommand('shit', (_tags) => {
            this.addNewShit();
        });
    }

    addNewShit() {
        const randomX = Phaser.Math.Between(50, this.scale.width - 50);
        const startY = -50;
        const newShit = this.shitsGroup.create(randomX, startY, 'popo');

        if (newShit) {
            newShit.setScale(0.3);
            newShit.body.setCircle(newShit.width / 2); 
            newShit.setAngularVelocity(Phaser.Math.Between(-150, 150));
            newShit.setVelocityX(Phaser.Math.Between(-100, 100));
        }
    }
}