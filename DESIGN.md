# Fitness Buddy: design rules

Direction: The Doorbell + The Living Room. Demo by BSX Agency.

## The idea
The visitor rings a doorbell. The door opens and the buddy appears. Scrolling
takes them through the door into a 3D living room, where they pick a goal.
Two big moments only: the doorbell and the living room. Everything else is calm.

## Colours
| Token | Hex | Use |
|---|---|---|
| violet | #5A14C8 | Main brand colour, hero, primary buttons on light |
| violet-bright | #7A2BF0 | Door, hover, shapes |
| lilac | #9A5BFF | Highlights and edges, never body text |
| deep | #24064F | Text on light, dark sections, floor |
| lime | #B9F51D | Accent: main button, bell, active state |
| lime-edge | #6D9A00 | Bottom edge of lime buttons |
| mist | #F1EBFF | Light section background |
| white | #FFFFFF | Text on violet, cards |

Balance: about 60% violet and white, 30% deep and mist, 10% lime.
Purple leads. Lime never fills a whole section.

Contrast checked (WCAG AA body text needs 4.5):
- White on violet 8.9, white on violet-bright 6.1
- Lime on violet 6.8, deep on lime 13.3
- Deep on mist 14.9, violet on mist 7.6
- Never put lime on white, or white on lime (1.3)
- Never fade lime over violet with opacity. It turns muddy. Change its size instead.

## Type
| Role | Font | Size | Line height |
|---|---|---|---|
| Hero | Baloo Bhai 2, 800 | clamp(44px, 7.1vw, 112px) | 0.88 |
| Section title | Baloo Bhai 2, 800 | clamp(32px, 4vw, 56px) | 1.0 |
| Card title | Baloo Bhai 2, 700 | 24px | 1.1 |
| Lead | Figtree, 500 | clamp(17px, 1.5vw, 21px) | 1.45 |
| Body | Figtree, 400 | 17px | 1.55 |
| Small | Figtree, 500 | 14px minimum | 1.4 |

Both fonts are free under the SIL Open Font License. Sentence case everywhere.
Lines stay under 65 characters. Gujarati words use Baloo Bhai 2.

## Spacing and shape
- Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Section gap: clamp(72px, 10vw, 140px)
- Side padding: clamp(16px, 4vw, 56px). Content up to 1240px wide
- Corners: 8 small, 14 inputs, 18 buttons, 28 large panels
- Depth comes from solid bottom edges, not grey blurred shadows
- Touch targets at least 48px

## Motion
| Name | Use | Time | Easing |
|---|---|---|---|
| Press | Buttons, bell | 120ms | ease-out |
| Swap | Tabs, goal picker, menus | 200ms | cubic-bezier(.16,1,.3,1) |
| Pop in | Mascot, speech bubble | 500 to 950ms | cubic-bezier(.2,1.5,.4,1) |
| Swing | Door | 900ms | cubic-bezier(.3,1.35,.5,1) |
| Walk in | Door to living room | tied to scroll | none |
| Clock | One tick per minute in the 60-minute story | tied to scroll | none |
| Lift doors | Moving between pages | 480ms | cubic-bezier(.16,1,.3,1) |
| Badge swing | Trainer badges, once | 1500ms | ease-out |

- Bounce belongs to the mascot, door, bell and trainer badges only. Menus and forms never bounce.
- Move with transform and opacity only.
- No fade-up on every section.
- Reduced motion: door is already open, room is a still picture.

## Words
Friendly, encouraging, honest, local. No body shaming, no fake urgency,
no promised results, no invented reviews.
