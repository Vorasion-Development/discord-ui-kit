export * from './core/index'
export * from './enums'

// Builders
import { ActionRowBuilders } from './builders/actionRows'
import { ButtonBuilders } from './builders/buttons'
import { EmbedBuilders } from './builders/embeds'
import { ModalBuilders } from './builders/modals'
import { SelectMenuBuilders } from './builders/selectMenus'
// Other stuff
import { UiColorsBase, UiCore, UiEmojiBase, type UiCoreOptions } from './core/index'
import { ProgressBarType } from './enums'

export interface ProgressBarOptions {
  type: ProgressBarType
  custom?: (current: number, max: number) => string
}

export interface UiClientOptions<
  C extends UiColorsBase = UiColorsBase,
  E extends UiEmojiBase = UiEmojiBase,
> extends Partial<UiCoreOptions<C, E>> {
  progressBar?: ProgressBarOptions
}

export class UiClient<C extends UiColorsBase = UiColorsBase, E extends UiEmojiBase = UiEmojiBase> {
  public readonly options: UiClientOptions<C, E>
  public readonly core: UiCore<C, E>

  private _actionRowBuilders: ActionRowBuilders
  private _buttonBuilders: ButtonBuilders
  private _embedBuilders: EmbedBuilders
  private _modalBuilders: ModalBuilders
  private _selectMenuBuilders: SelectMenuBuilders

  /**
   * The action row builders
   */
  public get actionRows(): ActionRowBuilders {
    return this._actionRowBuilders
  }

  /**
   * The button builders. This will throw if Buttons is not part of the includes.
   */
  public get buttons(): ButtonBuilders {
    return this._buttonBuilders
  }

  /**
   * The embed builders. This will throw if Embeds is not part of the includes.
   */
  public get embeds(): EmbedBuilders {
    return this._embedBuilders
  }

  /**
   * The modal builders. This will throw if Modals is not part of the includes.
   */
  public get modals(): ModalBuilders {
    return this._modalBuilders
  }

  /**
   * The select menu builders. This will throw if SelectMenus is not part of the includes.
   */
  public get selectMenus(): SelectMenuBuilders {
    return this._selectMenuBuilders
  }

  /**
   * Creates a new progress bar, this also uses the options provided to the UiClient.
   */
  public progressBar(current: number, max: number): string {
    const type = this.options.progressBar?.type ?? ProgressBarType.SIMPLE

    if (type === ProgressBarType.CUSTOM) {
      if (!this.options.progressBar?.custom)
        throw new Error('Custom progress bar type requires a custom function to be provided.')

      return this.options.progressBar.custom(current, max)
    }

    const percentage = current / max
    const filled = Math.round(percentage * 10)
    const empty = 10 - filled

    switch (type) {
      case ProgressBarType.SIMPLE:
        return `[${'█'.repeat(filled)}${'░'.repeat(empty)}]`
      case ProgressBarType.EMOJI:
        return `[${this.core.emojis.progressBarActive.repeat(filled)}${this.core.emojis.progressBarInactive.repeat(empty)}]`
    }
  }

  constructor(options?: UiClientOptions<C, E>) {
    const defaultProgressBarOptions: ProgressBarOptions = {
      type: ProgressBarType.SIMPLE,
    }

    this.options = {
      progressBar: defaultProgressBarOptions,
      ...options,
    }

    this.core = new UiCore(this.options)

    this._actionRowBuilders = new ActionRowBuilders(this)
    this._buttonBuilders = new ButtonBuilders(this)
    this._embedBuilders = new EmbedBuilders(this)
    this._modalBuilders = new ModalBuilders(this)
    this._selectMenuBuilders = new SelectMenuBuilders()
  }
}
