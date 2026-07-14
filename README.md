# @vorasion-dev/discord-ui-kit

A UI Kit for Discord that saves boilerplate!
This contains methods for buttons, modals, select menus and more, while still being highly customizable!

## Usage

This package is very simple to use, just set up a `UIClient` in the same folder where you initialize your bot:

```typescript
import { Client, GatewayIntentBits } from 'discord.js';
import { UIClient } from '@vorasion-dev/discord-ui-kit';

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const uiClient = new UIClient();

// ...
```

Then use it for whatever, for example:

### A very simple success button

```typescript
// ...

client.on("message", async (message) => {
    if (message.content === "!confirm") {
        const button = uiClient.buttons.success("Confirm")
        const row = uiClient.actionRows.singleComponent(button)

        await message.reply({ content: "Are you sure you want to do this?", components: [row] })
    }
})

// ...
```