# You can quote a cable assembly without a finished drawing. You cannot quote one from a vibe.

Every other month someone writes, “We don’t have a drawing yet, can you still quote?”

Yes. With limits.

The limit is not attitude. It is physics. A cable has a length, two ends, and a set of parts that either exist or they do not. If none of those are known, what you want is a conversation, not a price. If two of them are known, we can usually put a number on paper and mark the assumptions in plain English.

This is for the U.S. OEM teams who are still in prototype, or who inherited a cable from a vendor that never released a print.

## What “no drawing” usually means

It rarely means nothing. It means one of these:

The mechanical guy has a sketch in a notebook. Purchasing has last year’s PO and a blurry photo. The EE has a pinout in a spreadsheet named FINAL_v3. The sample is in a desk drawer in Folsom and nobody wants to cut the tie wraps.

Any one of those is a start. All four is a real RFQ. Zero of them is a request for us to invent your product.

## The minimum we can work from

Pick a path. Do not send all four half-finished and hope we merge them.

**Path A: a sample.** Ship it, or photograph both ends on a table with a ruler in the frame. We can identify a surprising number of housings from a decent photo. We cannot see a 28 AWG vs 26 AWG argument in a dark iPhone shot. If the cable is long, fold it and show the tape measure. If there are branches, shoot the breakout, not just the pretty connector.

**Path B: a pinout plus a target length.** “J1 is a 12-position Deutsch, J2 is a 6-position Molex, 800 mm, 18 AWG red/black plus two twisted pairs.” That is quotable. We will call out every part we assumed.

**Path C: a mating-connector list.** You already bought the board-side headers. Send those manufacturer part numbers. The cable end has to love those parts. A lot of “just quote a cable” jobs die here because the housing on the drawing does not exist in the gender you think it does.

If you only have a paragraph, write the paragraph like a tech, not like a brochure. What does it connect. What voltage. Does it move. How many do you need this month.

## What we will mark as an assumption

This is the part buyers skip and then get mad about later.

If you did not specify the jacket, we will pick a commercial one that matches the environment you described, and we will write that on the quote. If you did not specify gold vs tin, we will follow the connector series default, and we will write that down too. If length is “about a meter,” we will quote 1000 mm ± a tolerance we state.

Assumptions are not a trick. They are the only way a first number exists. Read them. If one is wrong, the price should move before the PO, not after first article.

We will not invent a shield scheme, an overmold tool, or a medical material callout because it “sounds like that kind of product.” Those wait for you.

## Prototype is allowed to be ugly

First articles are allowed to come from a sketch. Production is not.

If you are at 5 pieces and the housing might change next week, say that. We will quote a hand-build path and keep the documentation loose enough that Rev B does not feel like a new company. If you are at 500 and still sending a sketch, that is a different conversation. The cost is not the wire. The cost is building the same thing twice.

Same drawings, same test setup, same traveler: that only works if someone eventually freezes a revision. The sketch can start the program. It should not still be the program in six months.

## Do not use the quote to hide a missing decision

A few requests look like RFQs and are actually design questions:

- Should this be a jacketed cable or a branched harness?
- Can we drop this connector for one we can actually buy?
- Is 22 AWG enough?

Those are fair questions. They are not a price. We can walk them on a call, or mark them as open items on a budgetary quote. What we will not do is pick a construction, hide the choice, and let purchasing compare us to a shop that picked the other one.

If you already know it is a harness because it branches three ways behind a panel, say harness. If it is point-to-point with a jacket and strain relief, say cable assembly. Mixing the words in the email is how you get two quotes for two products.

## Tests still belong to you

No drawing does not mean “test whatever.” It means the test list is even more important, because there is no note block on a print.

If you only need continuity and a visual check, say that. If your customer later wants hipot or a pull test, that is a new line, not something we should have telepathically added. Write the tests you will accept the lot against. Short is fine.

## How to send it without looking disorganized

One email or one form upload. Subject line with your company and the assembly name. Files named with a date. If something is a guess, put GUESS in the filename. That sounds dumb and it saves a day.

Use the [RFQ form](https://vezewire.us/rfq) if you have files. If all you have is a photo and a paragraph, that is still enough to start. We will tell you the next missing piece instead of sitting on a silent thread.

The finished drawing can come later. The first honest list of what you know cannot.
