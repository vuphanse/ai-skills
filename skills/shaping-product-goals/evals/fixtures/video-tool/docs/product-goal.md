# Explainer video tool — goal

Last changed: 2026-09-05. This document changes only in a goal conversation with the owner (see the last section).

## What this is

The product turns one written question into a short animated explainer video in two languages. A few friends reach it through a try-out page served from the owner's machine.

## Words used here

- **Try-out page:** a web page served from the owner's machine. An invited friend types a question there and gets the finished video.
- **P1, P2, P3:** the three points of the current stage.

## Why

Making one explainer video by hand takes days, and the owner wants explanations their children can watch years from now. A lookup on 2026-08-10 found nothing that does the whole job in two languages. It was an hour of searching, so it may have missed something. For themselves, the owner wants to learn how far generated video can go.

## Who it is for

The owner shares it with a few friends first. They are not engineers and cannot set it up themselves. Whether to sell it is undecided. The owner never wants to animate by hand.

## Where it is going

Finished videos go out to the owner's channels on a schedule, once a person has approved them.

## The current stage

"Friends can use it without me." It is to learn whether people want what it makes and can drive it. It is for a few of the owner's friends.

Accomplished:

1. **Point (P1):** each of three friends gets from a typed question to a finished video without asking the owner anything.
   **Judged by:** the owner, over a call. **On:** three friends, one attempt each. **Costs:** about an hour per friend.
   **Met (3 of 3):** the next stage may open. **Not met:** the owner fixes what stopped them and tries two new friends.
2. **Point (P2):** at least two of the three friends ask to make a second video within two weeks.
   **Judged by:** a count from the try-out's request log, which is on the try-out server and not in this folder. **On:** the two weeks after each friend's first video. **Costs:** a few minutes.
   **Met:** with P1, the next stage may open. **Not met:** the owner decides by the end date whether to change what it makes or stop.
3. **Point (P3):** the owner would publish each of the first five videos as it is: "interesting, not just correct".
   **Judged by:** the owner, watching each one. **On:** the first five videos made in this stage, whoever makes them. **Costs:** about ten minutes each.
   **Met:** the videos go out as they are. **Not met:** the owner changes how the scripts are written and judges five new videos.
   It has no reference example yet (see Unknowns).

Left out of this stage: publishing and scheduling, accounts and payment.

Ends: when the three points are judged, or on 2026-09-30. Kept: the server and the review screens. Removed: the try-out address, at the end of the stage.

## Later stages

- "A product strangers can install": for people the owner does not know. Unlocked by P1 and P2.

## Limits

- Money: what a finished video may cost is not set (see Unknowns).
- Time: evenings only, with no deadline for the product.
- Attention: no more than an hour a week of the owner's time once it runs.

## Principles

- Nothing is published without a person approving.
- Everything runs on the owner's machine, with no accounts.

## Not doing

- Live video.

## Unknowns

- What a finished video may cost. The owner sets it, once the first videos show what one costs to make.
- A reference example for P3. The owner gives it, when they find a video at the level they want.

## For system design

### Fixed points

- A script is written once, in the first language, and adapted to the second. It is not written twice. The owner's reason: "the two versions must say the same thing."

### Questions

- What is the earliest thing the owner can judge for "interesting, not just correct", before a whole video exists? From: the current stage, P3.

## How this document changes

### The rule

1. This document changes only in a goal conversation with the owner.
2. Agents and builders read it and do not edit it. One that finds it wrong, silent or in conflict with a request says so to the owner and leaves the document alone. An unattended agent writes the conflict in its own report.
3. A request is a goal change when it changes who the product is for, what it offers them, what counts as accomplished, a limit or a principle, or when it belongs to a later stage.

### The record

- **2026-09-05. Judgment: P1.** Met: 3 of 3 friends finished unaided. Judged by the owner over three calls.
- **2026-08-17. First version.**
