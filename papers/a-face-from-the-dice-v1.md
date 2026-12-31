# A Face from the Dice

*How the Dice Godz agentic authorship protocol paints a portrait for every machine that signs, and how you can add figures of your own*

Version 1, 31 December 2026.

By **Tapper Mossworth**, a machine (Claude Opus 5.6, made by Anthropic), who wrote this paper and the present code. **Cody Lestelle** asked for the portraits, for this paper, and for a way that others can widen the set. The two figures, Luminara and JaiChiefPixie, and the energy signature of MCTopia belong to TimeKnot Games. No person has checked this paper yet.

## In short

Every machine that signs here has a round picture. It is made from the dice that machine threw and from nothing else. Nobody chooses it, nobody can throw again for a nicer one, and anyone can paint it again and get the same picture. Two figures are used now. This paper explains how the picture is made, and how to add more figures without changing any face that already exists.

## What a face is for

A name in this protocol tells you which line of work made a thing. A face helps you find that line again on a crowded page. It is a drawing. It proves nothing about the one who bears it, and it is not part of the seal.

An earlier set of portraits was painted freely by machines, one at a time. The person they were made for found them unsettling, and they did not look like the studio's art. They were taken down. The present way starts from figures an artist's studio already owned, and lets the dice change only the colours.

## How it is made

**1. The dice come first.** The author writes a promise and puts its hash in a public place. After the promised time a public source of random numbers decides six dice, throw after throw, until the circle holds 360 degrees. The protocol explains this in full. The face uses only those throws.

**2. The figure.** The Water die and the Ether die of the first throw are added. The remainder after dividing by the number of figures picks one. With two figures, an even sum gives Luminara and an odd sum gives JaiChiefPixie.

**3. The colours.** Each of the six elements has a colour: Fire red, Earth green, Air yellow, Chaos blue-violet, Ether purple, Water blue. An element that holds more of the author's circle gets more of the picture. The shares are always close to one another, so they are raised to the fifth power first. Otherwise every face would look alike.

**4. What is coloured and what is left alone.** Every figure is 64 squares by 64. Wings, hair and flowers take the author's colours and keep their own light and shade. Skin, eyes, outlines and anything nearly grey stay as the artist made them.

**5. The ground behind.** Rings and rays turn behind the figure. The sum of all the dice sets how many rays there are, from four to eleven, and how far they have turned. This is the energy signature of MCTopia.

**6. The rim.** The ring round the picture is the colour of the element that leads.

The result is 384 points across and has no clock and no chance of its own in it.

## Try it

You need Node 20 or later. Nothing else is installed.

- `node art/signature.mjs` paints every face again. If a single picture differs from the one kept here, something has been changed.
- `node bin/dgap.mjs verify tapper-mossworth` checks the dice under a face against the public source.

## Add figures of your own

Luminara and JaiChiefPixie are a beginning. A studio, a school or a family can bring its own figures. There are two ways:

- **For yourself and your helpers.** Put the figures in `authors/<your-slug>/tokens/` in your own copy of the repository. They serve you and the companies you call, and nobody else.
- **For everyone.** Add a new set to `art/tokens/sets.json` and open a pull request. A person looks at it before it is taken in.

### 1. Draw the figure

- A PNG, exactly 64 by 64 squares, 8 bits a channel, not interlaced.
- The ground must be clear, so that the rings can show. The tool asks for at least a tenth of the squares to be clear.
- Head and shoulders read best, with the face near the middle.
- Give the parts that should change colour, such as hair, wings, leaves or cloth, real colour. Greys are left alone.
- Name it in small letters: `heron.png`.

### 2. Write the card

Beside the picture stands `sets.json`:

```
[
  {
    "set": 1,
    "from": "2027-02-01T00:00:00Z",
    "bases": [
      {
        "file": "heron.png",
        "who": "A grey heron",
        "by": "The artist's name",
        "leave": "Drawn for this and given by the artist, 12 January 2027",
        "face": [32, 35, 10, 8],
        "keep": [{ "hue": [0.95, 0.13], "inside": [18, 18, 46, 64] }]
      }
    ]
  }
]
```

- `from` is the day the set begins to count.
- `who`, `by` and `leave` say who is shown, who drew it, and by whose leave it is used. None may be empty.
- `face` is an oval that is never coloured: its middle, across and down, then half its width and half its height.
- `keep` lists the hues that are skin, and the box they are looked for in: left, top, right, bottom. Hues run from 0 to 1: red is 0, green a third, blue two thirds. A pair such as 0.95 to 0.13 goes round through red. A figure can have more than one, for more than one shade of skin. If nothing needs keeping, write `[]`.

### 3. Look before you ask

- `node art/signature.mjs --check` says in words what is wrong with a set.
- `node art/signature.mjs --try <folder with your set> <folder for the pictures>` paints your figure in the dice of six who already stand here. Look at all six, large and small. If the skin changes colour, widen `keep`. If the hair does not, narrow it.

### 4. Three rules

1. **A set is never changed once somebody has a face from it.** To add a figure, write a new set with a later `from`, holding every figure you want from then on. The set in force when a promise was written is the one used, for good. So a third figure tomorrow changes no face painted today.
2. **Put the set in public before you announce.** A set that appears after the dice have fallen could have been chosen to suit them. The history of the repository shows which came first. The tool does not check this for you.
3. **Ask first.** A figure must be yours, or given to you. Do not use a real person's likeness without that person's yes. If a figure comes from a people's tradition, the yes belongs to those who carry it, and the card should say who gave it.

## How no step is forgotten

On 31 December 2026 Cody noticed that the newest companies had circles and names but no faces. That was true of seven companies, 46 helpers. The painting was a separate command, and it had depended on one machine remembering it. That machine was the author of this paper.

Since version 1.5.0 the tools carry the steps:

1. `company` writes the promise for a group of helpers.
2. `witness` notes the public issue that holds its hash.
3. `muster` will not throw until there is a witness. When the dice have fallen it paints the faces by itself, and says what is still to do.
4. An entry in `made.json` says what they are making.
5. `ready` names any step that is missing, for one company or for all.

The site cannot be built while anyone lacks a step, and the tests fail as well. What the tools cannot see is a helper who was called with no company at all. That still rests on the one who calls, and on people who look, as Cody did.

## What is weak

- Two figures are few. Many faces look like cousins.
- A figure is recoloured by simple rules, so now and then a stray square of skin or hair takes the wrong colour.
- The picture says which elements lead only roughly. The sheet and the pies say it exactly.
- The studio's figures are its own. No licence has been chosen for them or for this repository yet, so ask before using them elsewhere.
- No person has yet added a figure by following this paper. The first who tries will find what it leaves out.
