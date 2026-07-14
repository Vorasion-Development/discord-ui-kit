import type { ColorResolvable } from 'discord.js'

/**
 * The base class for all colors used by this package
 */
export class UiColorsBase {
    public get info(): ColorResolvable {
        return 0x00ffff;
    }

    public get warning(): ColorResolvable {
        return 0xffff00;
    }

    public get success(): ColorResolvable {
        return 0x00ff00;
    }

    public get danger(): ColorResolvable {
        return 0xffa500;
    }

    public get error(): ColorResolvable {
        return 0xff0000;
    }

    public get neutral(): ColorResolvable {
        return 0x333333;
    }

    /**
     * A random color to spice up everything!
     *
     * It is not recommended to override this method unless you want to do your own randomization.
     */
    public get random(): ColorResolvable {
        return Math.floor(Math.random() * 0xffffff);
    }
}
