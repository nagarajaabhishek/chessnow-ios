# ChessNow for iPhone and iPad

The iPhone app and Home Screen widgets for ChessNow: free chess analysis that stays on your device.

One app for iPhone and iPad. On an iPad it can be held any way round: upright, the moves are under the board; sideways, beside it.

The product name is always **ChessNow**. The bundle ID `com.abhisheknagaraja.chesslens` is permanent and must never change.

## Build

Needs Xcode 27 and Node 24.

```bash
git clone --recurse-submodules https://github.com/nagarajaabhishek/chessnow-ios.git
cd chessnow-ios
npm install
npm run sync        # after every change to web/ or to a package
npx cap open ios
```

`npm test` checks the Capacitor versions and the names shared with the web pages.

## Home screen widgets (iOS 17+)

Four WidgetKit widgets: **ChessNow buttons** (medium, with Record a game, My games and Analyze latest Chess.com game), **Record a game**, **My games** and **Chess.com analysis**. The app itself still runs on iOS 15.

| File | Job |
|------|-----|
| `web/client/static/js/widgets.js` | Sends saved games and the last Chess.com review to the widgets; handles widget taps. Does nothing outside the iPhone app |
| `ios/App/App/BridgeViewController.swift` | Capacitor plugin: stores the data, reloads the widgets, checks incoming links |
| `ios/App/Shared/WidgetData.swift` | Data format and the accepted links (`chessnow://record`, `games`, `game/<id>`, `review`, `latest`, `analysis`) |
| `ios/App/Widgets/` | The widget extension, `com.abhisheknagaraja.chesslens.widgets` |

- Data goes through the App Group `group.com.abhisheknagaraja.chesslens` and stays on the device. Widgets make no network requests. **Analyze latest** opens the app, which then gets the newest finished game from Chess.com.
- When you change the format in `WidgetData.swift`, also raise the number in `KEY` in `widgets.js`.
- Widgets show the last data the app wrote. "Not reviewed yet" is only as fresh as the last time games were loaded in the app.
- First build for a real iPhone: in Xcode, open **Signing & Capabilities** for both the **App** and **ChessNowWidgets** targets, so Xcode can register the App Group and the widget's ID with the team.

## How the screens get here

The app shows the web pages in `web/client/static`. `web/` is a link (git submodule) to one exact version of [chess-analyzer](https://github.com/nagarajaabhishek/chess-analyzer.git).

- **To change a screen,** change it in chess-analyzer, not here.
- Dependabot then opens a pull request here that moves `web/` to the new version and builds the app. Merge it to take the change.
- To move `web/` by hand: `git submodule update --remote web`, then `npm run sync`, test and commit.
- **A feature that needs both screens and native code:** merge the web part first, written so it does nothing when the native part is missing.

## Releases

1. Raise the version number and commit.
2. Push a tag, for example `v1.1`. A draft release appears with the full source attached: this repository, the website version and the Stockfish source.
3. Publish the draft when that version goes to the store. The GPL requires the source to be available with the app.

## License

Copyright (C) 2026 Abhishek Nagaraja. ChessNow is free software under the [GNU General Public License v3.0](LICENSE). It includes [Stockfish.js](https://github.com/nmrugg/stockfish.js), also under GPLv3.
