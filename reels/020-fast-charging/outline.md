# Reel 020 · Fast charging (USB Power Delivery) — outline and production notes

**Status:** produced (2026-12-03), awaiting the batch review · **Backlog:** #20
· **Length:** 45.5 s (narration 45.4 s, ~176 wpm at Piper's natural pace,
`LENGTH_SCALE` 1.05, no override) · **Slot fit:** search topic · **Planned
slot:** Fri 2026-12-11, 18:00 German time · **Ending:** spoken + on-screen save
CTA "Save this for your next charger" (1.5 s, a bookmark pops). **Caption
CTA:** save.

Final narration is in `script.json`; visuals in `scene.js`; caption in
`caption.txt`; YouTube text in `youtube.txt` (video link still has the
`<commit>` placeholder).

## Angle

Fast charging isn't the charger pushing as hard as it can. Over USB Power
Delivery the charger and the phone negotiate first: everything starts at a
safe 5 V, the charger (the "Source") sends a menu of voltages over the
cable's signal (CC) wire, the phone (the "Sink") requests one, the charger
accepts and only then raises the voltage. Second aha: the cable has a say too:
a charger that could offer more than 3 A first asks the chip in the cable's
plug what the cable can carry. Payoff worth saving: no handshake, no step-up;
it stays at 5 V. Separate from Reel 015 (wireless charging): no coils, no
fields.

## Beat sheet (as produced)

| Beat | Voiceover | Visual |
|---|---|---|
| Hook | "How does fast charging know how much power to send?" | Title = the question. From frame 0 the cable's plug snaps up into a generic phone (rings flash), a wobbling "? W" badge pops between charger brick and phone. |
| Twist | "Your charger and your phone talk before the power flows." | "Charger and phone talk first": typing-dot speech bubbles over brick and phone, blue packets run along the signal wire; "power: waiting" under the cable. |
| Step 1 | "…plug in, and the charger only gives five volts. That's the safe default." | STEP 1 "Plug in: just 5 V". A 0–20 V dial appears on "plug" and settles at 5 V, the power wire glows faintly, the battery turns blue; a "safe default ✓" tag pops on "safe". |
| Step 2 | "…over a separate signal wire in the USB-C cable, the charger sends its menu. Five, nine, fifteen, or twenty volts." | STEP 2 "The charger sends its menu". A cross-section of the cable: "power" (orange) and "signal (CC wire)" (blue, pulsing on "signal"). Then a speech bubble from the charger: "I can do:" with 5 V / 9 V / 15 V / 20 V chips popping on each number; packets run charger → phone. |
| Step 3 | "…the phone picks one. Nine volts, please. The charger says OK, and only then does the voltage go up." | STEP 3 "The phone picks one". Packets run phone → charger, "9 V, please" bubble, the 9 V chip turns orange, the others fade; on "OK" the charger bubble turns blue "OK: 9 V ✓"; on "voltage go up" the dial needle swings 5 → 9 V, the power wire and battery turn orange. |
| Watts | "Nine volts at three amps is twenty-seven watts. At five volts, the same current gives just fifteen." | "Volts × amps = watts": "9 V × 3 A = 27 W" with a full orange bar on "twenty-seven"; "5 V × 3 A = 15 W" with a 15/27 blue bar on "fifteen". |
| Cable | "Even the cable has a say. Before offering more than three amps, the charger asks the cable what it can handle." | "The cable has a say": small charger, cable and a big USB-C plug. "Over 3 A?" bubble on "Before"; a packet runs to the chip in the plug on "asks", the chip glows ("chip in the plug"); the chip answers "Rated 5 A ✓" on "handle" (an example answer of a 5 A cable). |
| No handshake | "Without a handshake, it stays at five volts. Safe, but slower." | "No handshake? Stays at 5 V": the charger's bubble shows grey dots with a red ✗, no packets on the signal wire, the dial stays at 5 V, "safe, but slower". |
| CTA | "Save this for your next charger." | "Save this for your next charger"; the scene dims and an orange bookmark pops. |

## Facts and evidence

| Claim | Evidence | Status |
|---|---|---|
| On plug-in the charger gives 5 V, the safe default | USB PD R3.3 §1.4: "Default Contract – A non-Negotiated power Contract established at the initial connection, as defined in [USB-C], with a default voltage of 5V." §1.5.1: "The Source provides a Default Contract at the advertised Rp current at 5V upon connection." (vSafe5V is the spec's name for the default.) | verified |
| The charger (Source) sends its menu: 5, 9, 15 or 20 V | §1.5.1 Power Discovery: "The Source advertises its available power options through its Source Capabilities. These messages define voltage (e.g., 5V, 9V, 15V, 20V) and current levels the Source can supply." §1.3.1: Sources are "typically associated with devices like chargers"; §1.3.2: Sinks "like smartphones". | verified |
| …over a separate signal wire in the USB-C cable | §2.3: PHY Layer "responsible for sending and receiving Messages across the USB Type-C CC wire"; §1.5.1: Rp/Rd are asserted "on the CC line". Figure 1.1 shows separate CC and VBUS pins. | verified |
| The phone picks one; the charger says OK; only then the voltage goes up | §1.5.1: "The Sink requests the preferred power option based on its requirements." "The Source accepts the Request to establish the Explicit Contract." "The Source then indicates that it is supplying the agreed power level." §1.4: "A Source offers power contracts to a Sink using USB PD messaging, and the Sink requests a Contract, which is then accepted by the Source." | verified |
| 9 V at 3 A = 27 W; 5 V at the same 3 A = 15 W | Arithmetic (P = V × I). Spec Table 3.1: a port of 15 < PDP ≤ 27 W offers 5 V at 3 A and 9 V at PDP ÷ 9 (3 A at 27 W), so the example is a real configuration. | verified |
| Before offering more than 3 A, the charger asks the cable what it can handle | §8.6.1.2.2: "Standard USB Type-C cable assemblies are rated for PD voltages higher than vSafe5V and current levels of at least 3A"; "A Source capable of offering more than 3A Shall discover the Attached cable via the SOP' Discover Identity Command and limit its Source Capabilities based on the maximum current supported by the cable." §1.3.8: the cable plug's "embedded electronic marker (e-marker) chip"; "The Source or Sink communicates with the Cable Plug circuitry to retrieve information about the Attached cable or accessory, such as current-carrying capability". On screen "Rated 5 A" is labelled as the chip's answer in our example (USB-IF: 100 W PD used "USB Type-C cables rated at 5A"). | verified |
| Without a handshake it stays at 5 V; safe but slower | §1.4: "The Source remains in the Default Contract until the Sink disconnects or both ports Negotiate and establish an Explicit Contract." (Default Contract = 5 V.) "Slower" = less power than a negotiated higher voltage at the same current (the watts beat). Apple Support: fast charging an iPhone needs "a comparable third-party USB-C power adapter that supports USB-PD". | verified (kept general: no claim about other fast-charge schemes) |

Not said on purpose: proprietary fast-charge schemes, brand advice, 240 W
EPR, PPS/AVS details, battery-temperature behaviour (no primary source that
ties it to PD renegotiation), any specific charger or phone model.

## Lessons

- Piper's "No handshake?" came out as "No, hunch" in Whisper twice; "Without
  a handshake," is heard cleanly. "the USB-C" was once heard as "a USB-C";
  a re-run fixed it (non-deterministic).
- The CTA was cut from "Save this before you buy your next charger" (2.1 s)
  to "Save this for your next charger" (1.5 s) to stay within the 2 s rule (C5).
- The dial only appears on "plug" so it never shows "0 V" while the cable is
  already connected.
