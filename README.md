# spotify-rmpc

A dark, keyboard-friendly Spotify desktop interface inspired by [rmpc](https://github.com/mierak/rmpc). Built for Windows with [Spicetify](https://spicetify.app/).

![Queue with album art, the track list and a frequency spectrum](rmpc/Queue.png)

## Try it without installing

[Download the ZIP](https://github.com/albertz7/spotify-rmpc/archive/refs/heads/main.zip), extract it, and open **rmpc/Compare.html** in Chrome. Press **3** to explore the custom tabs. This demo uses sample data and plays no audio.

On **Vinyl**, pull the record out to see lyrics. Drag it back to return to the sleeve, or turn the record to seek.

![Vinyl playback mode](rmpc/Vinyl.png)

## Test Jam with a friend

Both listeners need the current Jam build (pairing protocol v2). Join the same Jam in Spotify first, then open **Jam** in the custom interface. Choose **Create invite** and send the code privately. Your friend selects **Join room**, pastes the code and sends back the reply. Paste that reply and select **Connect**.

Draw over scrolling lyrics or in the margins. Click a word to seek. **Looks synced** estimates the gap between the two players. It cannot confirm audio timing at your headphones. Codes can reveal network addresses, so only pair with someone you trust. See [connection settings and privacy](rmpc/README.md#jam-with-a-friend).

![Jam with a shared underline on the current lyric](rmpc/Jam.png)

### Testing a macOS port

Keep your platform changes and merge the updated sources before rebuilding with `node rmpc/build.cjs`. Jam uses the desktop client's WebRTC support. It does not require the Windows helper. The Windows installation scripts don't apply to macOS. Cross-platform pairing is unverified.

## Install on Windows

1. Set up [Spicetify](https://spicetify.app/docs/getting-started/) for the Spotify desktop client. The installer expects Spotify and Spicetify under `%APPDATA%`.
2. Open PowerShell in the extracted folder containing this README. Review and run `.\rmpc\Enable.ps1`. It backs up your Spicetify configuration, enables the bundled extension and can restart Spotify.
3. Press **Alt + Shift + R** to switch between the custom interface and Spotify.

The spectrum is optional. Run `.\rmpc\spectrum\Install.ps1` to compile a local Windows helper and start it at sign-in. It measures Spotify audio levels in memory. The rest of the interface works without it.

To remove the helper, run `.\rmpc\spectrum\Install.ps1 -Remove`. To disable the extension, run `.\rmpc\Enable.ps1 -Disable`.

## Explore

- **Playlists** lets you play from a cover, reorder songs and edit the queue. Right-click a track to choose a playlist.
- **Search** brings together artists, playlists, albums and songs. Artist pages include your most-played tracks.
- **More → Audio** checks Windows playback outputs. Reinstall the optional spectrum helper to enable the new controls.
- **More → Listening stats** ranks music by plays and listening time. Counts start locally when you run the extension. Clearing client storage can erase them.

See the [controls, build instructions and credits](rmpc/README.md). Tested with Spicetify 2.46.7 and Spotify 1.3.13.2972. This independent project uses internal desktop APIs that can change with Spotify updates.
