# Top Bins

A football trivia game in the style of Krillion. Seven prompts, 25 seconds each. Any correct answer counts, but the rarer it is, the better your player strikes the ball.

**Play it:** https://khadranero.github.io/top-bins/

## Features
- 3D stadium with weather (sun, night, rain, snow) and a kick-off intro
- 60+ shot animations, several for every score, shuffled so they don't repeat
- 500+ prompts that rotate so you rarely see the same one twice
- Daily match, unlimited friendlies, two-player mode
- Career mode: from Sunday League to the World Cup final, with transfers, skills and defending
- Customise your player: kit, number, hair, extras, ball and shot trail
- Graphics setting (Auto / High / Low) for slower devices

## Run locally
It is plain HTML and JavaScript. Open `index.html` through any static server, for example `python3 -m http.server`.

Built with [three.js](https://threejs.org/).

## New in this update
- 28 more answer lists (managers, captains, World Cup final scorers, club nicknames, goalkeepers who scored and more): over 530 prompts in all.
- Four new shot animations: stuck in the mud, catching dive, rebound tap-in and giant mode.
- Sticker book: 18 achievements to unlock, shown in the lobby.
- Ultra graphics: supersampled resolution, 4096 shadows, 8x anti-aliasing and extra sharpening. All post-processing levels also get an anamorphic light streak, a sun lens flare, depth of field in slow-mo and replays, and light film grain.

## Play on your phone
Open https://khadranero.github.io/top-bins/ on your phone. To install it like an app, tap Share and then Add to Home Screen on iPhone, or the menu and then Install app on Android. After the first visit it also works offline. Portrait and landscape both work, and goals vibrate on Android.

## Online 1v1
Tap **Create room** in the lobby and send your friend the 5-letter code or the invite link. You both answer the same seven prompts at the same time and see each other's answers live. Most goals wins and points break ties. Send emoji reactions mid-match. It runs peer-to-peer over WebRTC (PeerJS), so you don't need to be on the same network and there's no server to run.
