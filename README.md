# Arya ile Gözde Hala'nın Maceraları

A Turkish, phone-friendly adventure game for Arya: 10 episodes, 4–5 mini-games each,
and a different setting and set of questions on every replay.

## ⚠️ Privacy first

A GitHub Pages site is **public**. Anyone who has the link can open it, even when the
repository is private. Before you publish:

- Leave out surnames, her school, home address, and exact city.
- Only add photos you'd be fine with a stranger seeing.
- Share the link only with family.

## Make it yours (no coding needed)

Everything personal is in **`js/content.js`**. Open it in any text editor and change the
text between the quotes. Lines marked `ÖRNEK` are my guesses, so replace them first.

| What | Where in `js/content.js` | Files |
|---|---|---|
| Facts about you (quiz) | `C.banks.hala` | — |
| Where you live, flag, time difference | `C.auntPlace`, `C.auntFlag`, `C.timeDiff` | — |
| Shared memories (timeline) | `C.memories` | photos → `assets/photos/` |
| Your recipe | `C.recipe` | — |
| Your letter at the end | `C.letter` | — |
| Arya's drawings | `C.drawings` → set `file: "kedi.png"` | drawings → `assets/drawings/` |
| Avatars | `C.people` | — |
| Hala or Teyze | `C.auntName` and `C.people.hala.name` | — |

**Your voice:** record a short greeting for each episode and save it as
`assets/voice/ep1.mp3` … `assets/voice/ep10.mp3`, then set `C.useMyVoice = true` in
`js/content.js`. Your recording then plays at the start of each episode in place of the phone's voice.
If an episode's file is missing, the phone's voice reads that line.

**Photos and drawings:** use `.jpg` or `.png`, ideally under 500 KB each. Take a straight photo of
the drawing on white paper. If a file is missing, the game shows the emoji instead.

## Publish on GitHub Pages

1. Create a GitHub account if you don't have one, then click **New repository**.
   Name it, for example, `arya-oyun`.
2. Click **uploading an existing file** and drag in **everything inside the `arya-game`
   folder** (`index.html`, `css`, `js`, `assets`, `manifest.json`). You can leave out
   `design`, `tests`, and `.superpowers`.
3. Click **Commit changes**.
4. Go to **Settings → Pages**, under *Build and deployment* choose **Deploy from a branch**,
   branch **main**, folder **/ (root)**, then click **Save**.
5. After a minute or two, your link appears at the top of that page:
   `https://<your-username>.github.io/arya-oyun/`

To update later, upload the changed files again in the same repository. Phones may keep showing
the old version for about 10 minutes; closing and reopening the game fixes it.

## On Arya's parents' phones

- **iPhone (Safari):** open the link, tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** open the link, tap **⋮** → **Add to Home screen**.

An app icon with Arya's face appears. Each phone keeps its own progress. To continue on
another phone, open **⚙️ Ayarlar**, copy the code (like `ARYA-3210-0000-00-7`) and enter
it on the other phone.

## For developers

- No build step: plain HTML, CSS, and JavaScript. Open `index.html` directly or serve the folder.
- Tests: `node --test tests`
- Mini-game types live in `js/games.js` and are configured per episode in `js/content.js`.
