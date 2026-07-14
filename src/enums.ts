export enum ProgressBarType {
    /**
     * Shows a progress bar in this format: [███████████]
     */
    SIMPLE,
    /**
     * Shows a progress bar in this format: [🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜]
     */
    EMOJI,
    /**
     * A custom progress bar, requires a function to be passed through to the UiClient.
     */
    CUSTOM,
}
