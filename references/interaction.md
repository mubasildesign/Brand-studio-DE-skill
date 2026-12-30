# Interaction and motion
Sketch each journey as places, controls and resulting changes. For each control record who can use it, what it reads or writes, the visible result and recovery path. Trace one complete journey before adding polish.

Prototype uncertain behavior with a small working slice and clearly identified sample data. Include back navigation, repeat actions, loading, empty results, errors and successful completion where applicable. Keep prototypes disconnected from real transactions unless explicitly requested.

## A campaign as a state machine

| State | Trigger | Response | Recovery |
|---|---|---|---|
| Ready | Start button or keyboard activation | Acknowledge input immediately | Direct link to destination |
| Playing | Completion or skip | Reveal destination once | Cancel stale callbacks on navigation |
| Exploring | Choose topic | Update copy, art and accessible selection together | Previous, next, reset |
| Inquiry | Open and close | Move focus to dialog, preserve typed work | Escape restores trigger |
| Complete | Confirmed response | Show what happened | Offer a safe next step |

Build the destination before the spectacle. Pick a visual metaphor from the customer's task. Sketch three stills showing the transformation. Anchor one stable element across them. Choose a deliberate curve and align peak motion with the state change. Prefer a short transform for interface feedback. Use time deltas for canvas work, cap pixel density, stop offscreen loops, clean up listeners and reserve geometry before the first paint.

Provide pause for continuous motion. Respect system preferences on entry and during the session. Reduced motion must land on a complete usable state even halfway through playback. Avoid global shortcuts in editable fields. Keep audio opt-in with a visible mute. Test loading failure, slow frame rates, repeated input, orientation changes and back navigation.
