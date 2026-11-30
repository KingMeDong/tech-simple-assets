# Reel 014 · Ctrl+Z / undo — outline and production notes

**Status:** produced (2026-11-30), awaiting the batch review · **Backlog:** #24
(the owner's own idea) · **Length:** 36.5 s (narration 36.5 s, ~204 wpm at
Piper's natural pace, `LENGTH_SCALE` 1.05, no override) · **Slot fit:** share
topic · **Planned slot:** Sat 2026-12-05, 18:00 German time · **Ending:**
spoken + on-screen send CTA "Send this to the friend who spams Ctrl+Z" (keys
pressed over and over). **Caption CTA:** send.

Final narration is in `script.json`; visuals in `scene.js`; caption in
`caption.txt`; YouTube text in `youtube.txt` (video link still has the
`COMMIT_SHA` placeholder).

## Angle

Undo is not a time machine full of saved copies. Many apps keep a list (a
stack) of what you did, each step with a note on how to reverse it. Ctrl+Z
takes the newest step, runs it backwards and parks it on a second (redo)
stack. The second aha: type something new and the redo stack is usually
cleared. Closing fact: the list has a limit (Microsoft Office: last 100 steps
by default). The voice says "Control Z" so Piper pronounces it; the screen
shows "Ctrl+Z" and once "Cmd+Z on a Mac".

## Beat sheet (as produced)

| Beat | Voiceover | Visual |
|---|---|---|
| Hook | "How does Control Z know what you just did?" | Title = the question (Ctrl+Z in orange). From frame 0 "hello" is typed into a paper document; the Ctrl + Z keycaps press at 1.05 s, "undo!" pops and the word un-types. |
| Twist | "Many apps don't keep old copies of your work. They keep a list of what you did." | "Not copies. A list." Three fanned paper copies get a red ✗ on "copies"; three action cards (typed "hello", made it bold, deleted a line) drop in on "list". |
| Step 1 | "…every change goes on top of a stack, with a note on how to reverse it." | The document changes with each card: "hello" typed, made bold, "Meeting at 5" deleted; the cards stack up (newest on top) and each shows its undo note ("undo: put the line back"…) on "note". |
| Step 2 | "…press Control Z, or Command Z on a Mac, and the app takes the top step and runs it backwards." | Keycaps press on "Control" and "Command" ("Cmd+Z on a Mac"); the top card lifts on "takes", spins once on "runs" with a reverse arrow, and "Meeting at 5" comes back on "backwards". |
| Step 3 | "…that step isn't thrown away. It moves to a second stack, so redo can bring it back." | UNDO and REDO piles; the card arcs to REDO on "moves"; a green dashed arrow "redo brings it back" on "redo". |
| Payoff | "But here's the catch. Type something new, and the redo stack is usually cleared." | A new card typed "bye" lands on UNDO ("new change"); a bin appears on "redo", the REDO card drops into it on "cleared", red ✗ next to REDO. |
| Limit | "And the list has a limit. Microsoft Office, for example, keeps your last one hundred steps." | Mini cards pour in under a dashed "limit" line while the oldest drop off the bottom; a counter runs to 100 "steps · Microsoft Office default". |
| CTA | "Send this to the friend who spams Control Z." | Headline; Ctrl + Z keycaps pressed rapidly, little "undo" labels float up. |

## Facts and evidence

| Claim | Evidence | Status |
|---|---|---|
| Ctrl+Z undoes; Command-Z on a Mac | Microsoft Support "Undo, redo, or repeat an action": "To undo an action press Ctrl+Z"; Apple Support "Mac keyboard shortcuts" (support.apple.com/en-us/102650): "Command-Z: Undo the previous command." | **primary** |
| Apps keep a list/stack of operations, not copies | Apple Developer, Undo Architecture: "NSUndoManager is a general-purpose undo stack"; "Undo groups are stored on a stack, with the oldest groups at the bottom and the newest at the top"; UndoManager docs: "A general-purpose recorder of operations". Microsoft Support: Office shows the undo "list" of actions. | **primary**; worded "Many apps", because some apps (e.g. image editors) save states/snapshots instead |
| Each step carries how to reverse it | UndoManager docs: you register an undo operation and "provide a closure, method, or invocation to revert its state" | **primary** |
| Undo runs the step backwards and moves it to a second (redo) stack | Undo Architecture: "Redo operations and groups are simply undo operations stored on a separate stack"; while undoing, objects register operations "in the reverse direction ... it records these operations as redo operations on the redo stack"; UndoManager: undo "saves the operations you revert to so that you can call redo() automatically" | **primary** |
| A new change clears the redo stack | Undo Architecture: "as soon as a new undo operation is registered, any existing redo stack is cleared" | **primary** for Apple's framework; voiced as "usually" (apps may differ) |
| Microsoft Office keeps the last 100 steps by default | Microsoft Support: "By default Office saves the last 100 undoable actions"; "Excel and all other Office programs have a default undo/redo maximum of 100 actions" | **primary**; attributed to Office, "by default" in the caption, "for example" in the voice |

Left out: the origin story (Xerox PARC / Larry Tesler) — no primary source
checked in time; Apple's own default (unlimited unless an app sets a limit),
to keep the Reel short.

**What we learned while producing it:**
- Whisper writes "Control Z" as "Control-Z", so "Control"/"Z" show up as
  unheard words: a hyphenation false alarm, not a pronunciation problem
  (checked in the transcript). The captions use the script words.
- "stack," was heard as "a sec" in one take; the next takes were clean (L2:
  re-take before rewording).
- Pile labels and a hovering card need about 30 px clearance; the hover
  position was moved down to 690 so the UNDO pill stays readable.

## Reproduce

```bash
python3 tools/reel/tts.py reels/014-undo
python3 tools/reel/render.py reels/014-undo
python3 tools/reel/check.py reels/014-undo
```
