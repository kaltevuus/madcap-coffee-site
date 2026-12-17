---
version: alpha
name: Madcap Coffee Subscriptions
description: A design system for the Madcap Coffee subscription page, for shoppers who have been burned by a subscription before and need to see how to skip, pause or cancel before they sign up.

colors:
  neutral-0: "#FFFFFF"
  neutral-50: "#F6F6F6"
  neutral-200: "#DDDDDD"
  neutral-600: "#595959"
  neutral-700: "#444444"
  neutral-900: "#111111"
  neutral-1000: "#000000"
  cream-100: "#F4F2EB"
  cream-200: "#EEECE4"
  cream-300: "#E2DFD4"
  espresso-900: "#24211D"
  orchid-400: "#CF76F1"
  orchid-700: "#9B3FC0"
  red-700: "#D20000"
  black-alpha-60: "#14141499"
  white-alpha-10: "#FFFFFF1A"

  # Semantic: text
  text-primary: "{colors.neutral-1000}"
  text-secondary: "{colors.neutral-700}"
  text-tertiary: "{colors.neutral-600}"
  text-inverse: "{colors.neutral-0}"
  text-brand: "{colors.espresso-900}"
  text-danger: "{colors.red-700}"
  text-disabled: "{colors.neutral-600}"

  # Semantic: background
  background-primary: "{colors.neutral-0}"
  background-secondary: "{colors.neutral-50}"
  background-brand: "{colors.cream-200}"
  background-brand-subtle: "{colors.cream-100}"
  background-inverse: "{colors.neutral-900}"
  background-action-primary: "{colors.neutral-900}"
  background-action-primary-hover: "{colors.neutral-700}"
  background-action-secondary: "{colors.neutral-0}"
  background-action-secondary-hover: "{colors.neutral-50}"
  background-action-brand: "{colors.espresso-900}"
  background-option: "{colors.cream-200}"
  background-option-hover: "{colors.cream-300}"
  background-option-selected: "{colors.neutral-900}"
  background-option-selected-hover: "{colors.neutral-700}"
  background-disabled: "{colors.neutral-200}"
  background-overlay: "{colors.black-alpha-60}"

  # Semantic: border
  border-default: "{colors.neutral-200}"
  border-strong: "{colors.neutral-1000}"
  border-inverse: "{colors.white-alpha-10}"
  border-focus: "{colors.orchid-700}"
  border-danger: "{colors.red-700}"
  border-disabled: "{colors.neutral-200}"

  # Semantic: accent, feedback, icon
  accent-primary: "{colors.orchid-400}"
  feedback-danger: "{colors.red-700}"
  icon-primary: "{colors.neutral-1000}"
  icon-inverse: "{colors.neutral-0}"
  icon-disabled: "{colors.neutral-600}"

typography:
  display-page-title:
    fontFamily: Barlow
    fontSize: 40px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: 0.8px
  heading-section:
    fontFamily: Barlow
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0.56px
  heading-subsection:
    fontFamily: Barlow
    fontSize: 20px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.4px
  body-default:
    fontFamily: Barlow
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0.32px
  body-small:
    fontFamily: Barlow
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.28px
  label-button:
    fontFamily: Barlow
    fontSize: 14px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1px
    textTransform: uppercase
  label-tab:
    fontFamily: Barlow
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.32px
    textTransform: uppercase
  label-nav:
    fontFamily: Barlow
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.28px
    textTransform: uppercase
  label-product:
    fontFamily: Barlow
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.28px
    textTransform: uppercase
  label-eyebrow:
    fontFamily: Barlow
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.44px
    textTransform: uppercase
  caption:
    fontFamily: Barlow
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.24px

rounded:
  "0": 0px
  "999": 999px
  control: "{rounded.0}"
  card: "{rounded.0}"
  round: "{rounded.999}"

spacing:
  # Primitives
  "5": 5px
  "10": 10px
  "15": 15px
  "20": 20px
  "24": 24px
  "30": 30px
  "55": 55px
  "72": 72px
  # Semantic
  gap-xs: "{spacing.5}"
  gap-sm: "{spacing.10}"
  inset-sm: "{spacing.10}"
  inset-md: "{spacing.15}"
  inset-lg: "{spacing.20}"
  button-x: "{spacing.24}"
  button-y: "{spacing.15}"
  field-inset: "{spacing.15}"
  grid-gutter: "{spacing.30}"
  section-gap: "{spacing.30}"
  page-margin: "{spacing.55}"
  promo-inset: "{spacing.72}"

border-width:
  "1": 1px
  "2": 2px
  default: "{border-width.1}"
  emphasis: "{border-width.2}"

components:
  # Button (state entries list only what changes from the default)
  button-primary:
    backgroundColor: "{colors.background-action-primary}"
    textColor: "{colors.text-inverse}"
    typography: "{typography.label-button}"
    rounded: "{rounded.control}"
    padding: "{spacing.button-y} {spacing.button-x}"
    gap: "{spacing.gap-sm}"
  button-primary-hover:
    backgroundColor: "{colors.background-action-primary-hover}"
  button-primary-focus:
    outlineColor: "{colors.border-focus}"
    outlineWidth: "{border-width.emphasis}"
  button-primary-disabled:
    backgroundColor: "{colors.background-disabled}"
    textColor: "{colors.text-disabled}"
  button-primary-loading:
    iconColor: "{colors.icon-inverse}"
  button-secondary:
    backgroundColor: "{colors.background-action-secondary}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    typography: "{typography.label-button}"
    rounded: "{rounded.control}"
    padding: "{spacing.button-y} {spacing.button-x}"
    gap: "{spacing.gap-sm}"
  button-secondary-hover:
    backgroundColor: "{colors.background-action-secondary-hover}"
  button-secondary-focus:
    outlineColor: "{colors.border-focus}"
    outlineWidth: "{border-width.emphasis}"
  button-secondary-disabled:
    backgroundColor: "{colors.background-disabled}"
    textColor: "{colors.text-disabled}"
    borderColor: "{colors.border-disabled}"

  # Option chip
  option-chip:
    backgroundColor: "{colors.background-option}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label-product}"
    rounded: "{rounded.control}"
    padding: "{spacing.inset-sm} {spacing.inset-lg}"
    minHeight: 44px
  option-chip-hover:
    backgroundColor: "{colors.background-option-hover}"
  option-chip-focus:
    outlineColor: "{colors.border-focus}"
    outlineWidth: "{border-width.emphasis}"
  option-chip-disabled:
    backgroundColor: "{colors.background-disabled}"
    textColor: "{colors.text-disabled}"
  option-chip-selected:
    backgroundColor: "{colors.background-option-selected}"
    textColor: "{colors.text-inverse}"
  option-chip-selected-hover:
    backgroundColor: "{colors.background-option-selected-hover}"
  option-chip-selected-focus:
    outlineColor: "{colors.border-focus}"
    outlineWidth: "{border-width.emphasis}"

  # Text input
  text-input:
    labelColor: "{colors.text-primary}"
    labelTypography: "{typography.body-small}"
    backgroundColor: "{colors.background-primary}"
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    textColor: "{colors.text-primary}"
    placeholderColor: "{colors.text-tertiary}"
    typography: "{typography.body-default}"
    helperColor: "{colors.text-tertiary}"
    helperTypography: "{typography.caption}"
    rounded: "{rounded.control}"
    padding: "{spacing.field-inset}"
    gap: "{spacing.gap-sm}"
  text-input-hover:
    backgroundColor: "{colors.background-secondary}"
  text-input-focus:
    borderColor: "{colors.accent-primary}"
    borderWidth: "{border-width.emphasis}"
  text-input-filled:
    textColor: "{colors.text-primary}"
  text-input-error:
    borderColor: "{colors.border-danger}"
    borderWidth: "{border-width.emphasis}"
    helperColor: "{colors.text-danger}"
  text-input-disabled:
    labelColor: "{colors.text-disabled}"
    backgroundColor: "{colors.background-disabled}"
    borderColor: "{colors.border-disabled}"
    textColor: "{colors.text-disabled}"
    helperColor: "{colors.text-disabled}"

  # Text link
  text-link:
    textColor: "{colors.text-primary}"
    typography: "{typography.label-button}"
    iconColor: "{colors.icon-primary}"
    gap: "{spacing.gap-sm}"
  text-link-hover:
    underlineColor: "{colors.accent-primary}"
    underlineWidth: "{border-width.emphasis}"
  text-link-focus:
    outlineColor: "{colors.border-focus}"
    outlineWidth: "{border-width.emphasis}"
  text-link-disabled:
    textColor: "{colors.text-disabled}"
    iconColor: "{colors.icon-disabled}"

  # Tag (Lab 17)
  tag:
    textColor: "{colors.text-primary}"
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.control}"
    padding: "{spacing.gap-xs} {spacing.gap-sm}"

  # Info note (Lab 17)
  info-note:
    backgroundColor: "{colors.background-primary}"
    borderColor: "{colors.border-default}"
    borderWidth: "{border-width.default}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-small}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset-sm} {spacing.inset-md}"

  # Next-bag panel (Lab 18)
  next-bag-panel:
    backgroundColor: "{colors.background-brand}"
    textColor: "{colors.text-brand}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset-lg}"
    gap: "{spacing.inset-md}"

  # Status message (Lab 18)
  status-message:
    backgroundColor: "{colors.background-primary}"
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    textColor: "{colors.text-primary}"
    iconColor: "{colors.icon-primary}"
    typography: "{typography.body-small}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset-sm} {spacing.inset-md}"
    gap: "{spacing.gap-sm}"

  # Order step (Lab 18)
  order-step:
    markerSize: 32px
    markerBackgroundColor: "{colors.background-primary}"
    markerBorderColor: "{colors.border-default}"
    markerTextColor: "{colors.text-tertiary}"
    markerTypography: "{typography.label-button}"
    lineColor: "{colors.border-default}"
    lineWidth: "{border-width.emphasis}"
    gap: "{spacing.inset-md}"
  order-step-done:
    markerBackgroundColor: "{colors.background-inverse}"
    markerTextColor: "{colors.text-inverse}"
    lineColor: "{colors.background-inverse}"
  order-step-current:
    markerBackgroundColor: "{colors.background-brand}"
    markerBorderColor: "{colors.border-strong}"
    markerBorderWidth: "{border-width.emphasis}"
    markerTextColor: "{colors.text-brand}"
  order-step-skipped:
    markerBackgroundColor: "{colors.background-disabled}"
    markerTextColor: "{colors.text-disabled}"

  # Mini cart and cart (Lab 18)
  cart-badge:
    backgroundColor: "{colors.accent-primary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.round}"
    size: 18px
  mini-cart:
    backgroundColor: "{colors.background-primary}"
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset-lg}"
    gap: "{spacing.inset-md}"
    width: 380px
  quantity-stepper:
    borderColor: "{colors.border-strong}"
    borderWidth: "{border-width.default}"
    buttonSize: 44px
    iconColor: "{colors.icon-primary}"
    typography: "{typography.body-default}"
    rounded: "{rounded.control}"
  quantity-stepper-hover:
    backgroundColor: "{colors.background-secondary}"
  quantity-stepper-disabled:
    backgroundColor: "{colors.background-disabled}"
    iconColor: "{colors.icon-disabled}"
---


## Overview

This is for people shopping on madcapcoffee.com who like the idea of a coffee subscription but have been burned by one before. My persona, the "Once-Burned Subscriber," came from two interviews. Both people had quit a subscription because more showed up than they could use, and both had been stuck with a bag they didn't like. As one of them put it: "I got burned. I need to know the exit before I go in."

So the subscription page has to feel clear, calm and honest. Before anyone is asked to commit, they should be able to see what they'll get, how often it ships, and how to skip, pause or cancel. Right now those answers are hidden: people had to scroll to find the delivery frequency, couldn't find skip or pause, and found that the pause info sat behind a login.

It must not feel pushy, fancy or like a trap. Names like "Single Origin" and "Blends" didn't tell people what they'd get, and a newer coffee drinker wanted a plain starting point, like "if you like normal coffee, start here."

The look stays close to Madcap's own site: white, black, a warm cream and square corners. I'm not reinventing the brand. I'm making the subscription part of it easier to trust.

**Principles**

1. Show the exit first. Skip, pause and cancel are visible before Subscribe.
2. Say it plainly. Labels describe what you get, not what it's called internally.
3. Match the pace. Delivery frequency is a choice right up front, not something you scroll to find.
4. Cream means subscription.
5. Orchid is a spark, not a voice. It marks things, it never carries words.

## Colors

The primitives at the top of the header are the raw values I found on the live site (plus three I added in Lab 13: cream-300, orchid-700 and the 2px border). Don't use primitives directly. Always use a semantic color, so a role can change without hunting through every screen.

**Text**

- **text-primary**: headings, product names, nav, prices and field labels. Not on dark fills; use text-inverse there.
- **text-secondary**: paragraphs, long copy and unselected chip labels. Not for headings, where it looks washed out next to black.
- **text-tertiary**: captions, placeholders, helper text and struck-through prices. Not for the price someone will actually pay, since it reads as an old price.
- **text-inverse**: text on near-black buttons, bands and selected chips. Not on white or cream, where it disappears.
- **text-brand**: headings on cream subscription panels. Not for body copy on white, where it just looks like a slightly wrong black.
- **text-danger**: error and validation messages. Not for sale prices or promos, because red should always mean something went wrong.
- **text-disabled**: labels inside disabled controls. Not as a lighter text style, because it means "you can't use this."

**Background**

- **background-primary**: the page, cards and text fields. Not behind subscription promos; that's background-brand.
- **background-secondary**: product image wells and text field hover. Not as a section band, since it's too close to white to separate sections.
- **background-brand**: subscription promo panels and subscription moments. Not for sections that have nothing to do with subscriptions.
- **background-brand-subtle**: large cream areas where background-brand feels heavy. Not behind option chips, which are cream too and would vanish.
- **background-inverse**: the footer and announcement bar. Not for buttons; use background-action-primary so buttons can change on their own.
- **background-action-primary**: the primary button. Not on more than one button per screen or panel.
- **background-action-primary-hover**: the primary button under the pointer. Not as a resting fill.
- **background-action-secondary**: the secondary button fill. Not without its border-strong outline, or the button disappears on white.
- **background-action-secondary-hover**: the secondary button under the pointer. Not as a resting fill.
- **background-action-brand**: the subscription call to action on cream. Not on white, where espresso next to black looks like a mistake.
- **background-option**: unselected option chips. Not as the panel color behind a chip row, or the chips vanish.
- **background-option-hover**: an unselected chip under the pointer. Not as a resting fill.
- **background-option-selected**: the one selected chip in a row. Not on more than one chip per row.
- **background-option-selected-hover**: the selected chip under the pointer. Not as a resting fill.
- **background-disabled**: disabled buttons, chips and fields. Not as a decorative grey, because it signals "unavailable."
- **background-overlay**: the scrim behind menus and popups. Not for tinting photos.

**Border**

- **border-default**: decorative dividers. Not for field edges; at 1.36:1 it's too faint to see.
- **border-strong**: text field outlines and the secondary button edge. Not for outlining cards, since the design is flat and cards separate by color.
- **border-inverse**: dividers on dark backgrounds. Not on light backgrounds, where it's invisible.
- **border-focus**: the 2px focus ring on every control. Never remove it and never swap in accent-primary. Keyboard users rely on it, and it's the only orchid that passes 3:1.
- **border-danger**: the border of a field with an error. Not for decoration.
- **border-disabled**: borders on disabled buttons and fields. Not on anything that can be used.

**Accent, feedback and icons**

- **accent-primary**: the active tab underline, the link hover underline and badges. Never for text; it's only 2.79:1 on white.
- **feedback-danger**: error icons and alert fills. Not as a brand color.
- **icon-primary**: icons on light backgrounds. Not on dark fills.
- **icon-inverse**: icons on dark buttons and bands, like the loading spinner. Not on light backgrounds.
- **icon-disabled**: icons inside disabled controls. Not on active controls.

**Contrast I checked:** text-primary on white is 21:1, text-secondary 9.7:1, text-tertiary 7:1, text-disabled on background-disabled 5.2:1, text-danger 5.6:1. The focus ring passes 3:1 on white (5.4:1), cream (4.6:1) and near-black (3.5:1).

## Typography

Everything uses one family, Barlow, which stands in for Madcap's licensed font, Blender Medium. In Figma it's bound to font/family/brand, so swapping the font is one change. I only use two weights: Medium (500) and SemiBold (600). Every style has light tracking, and labels are uppercase. The scale has six sizes: 12, 14, 16, 20, 28 and 40.

- **display-page-title**: page titles and the big subscription promo heading.
- **heading-section**: the product page title and section headings.
- **heading-subsection**: card titles, prices and small headings.
- **body-default**: paragraphs, descriptions and the text people type into fields.
- **body-small**: field labels, the footer, price ranges and benefit lists.
- **label-button**: button labels and text links.
- **label-tab**: tab labels.
- **label-nav**: header nav and dropdown links.
- **label-product**: product names on cards and option chip labels.
- **label-eyebrow**: the small kicker above a heading.
- **caption**: helper text, error messages, discount lines and badges.

Headlines are always live text, never baked into a photo.

## Layout

Desktop uses a 1440px frame with a 12-column grid, a 30px gutter (spacing-grid-gutter) and a 55px margin (spacing-page-margin). On mobile the page margin drops to 15px (spacing-inset-md).

**Frequency above the fold (Lab 17).** On the product page, the frequency chips sit fully above the fold at 1440×900 and 390×844. The Lab 17 info note, who-picks sentence and "Tastes like" line pushed them below the fold on phones, so the product image well shortens under 640px. Shorten the image before cutting the who-picks or taste lines. **(Lab 18)** The image is now 360:130 on phones, and 360:60 (a strip showing the bag's label) when the "You came from" note shows. Before this, the chips ended at 913px on a 390×844 phone when someone came from a coffee card. Now they end at 838px.

The spacing scale comes straight from the site's 5px rhythm: 5, 10, 15, 20, 24, 30, 55 and 72.

Gaps are the space between things and insets are the space inside things:

- **gap-xs (5px)**: between chips in a row.
- **gap-sm (10px)**: label to field, label to icon in a button, heading to chip row.
- **inset-sm, inset-md, inset-lg (10, 15, 20px)**: padding inside chips, cards and panels.
- **button-y and button-x (15, 24px)**: button padding, which makes a 46px tall button.
- **field-inset (15px)**: padding on all sides of a text field.
- **section-gap (30px)**: space between page sections.
- **promo-inset (72px)**: padding inside big promo panels.

**Account, Checkout and Status (Lab 18).** These pages are one column on phones, with the most important block first. From 1025px, the block you act on moves into a 420px rail on the right that stays in view as you scroll (sticky, 30px from the top), with a 60px gap to the main column. On Account and Status the rail is the next-bag panel. On Checkout it's the order total, the cream note and the Pay button. On phones, Checkout keeps the rail at the end, so you review everything before you see Pay.

**Phones (Lab 18 mobile audit).**
- **Tap areas are at least 44×44px.** Where something looks smaller (header icons, nav links, the logo, text links, breadcrumbs, the drawer's close X), an invisible area around it takes the tap, so the look and the focus ring don't change. Header icons and the logo reach further up than down, so they don't overlap the nav row below.
- **The nav wraps onto a second row under 640px** instead of hiding Journal off-screen.
- **The student notice uses a shorter sentence under 640px** (2 lines instead of 4), with the same meaning.
- **On the cart page**, a Checkout bar with the total stays at the bottom of the screen until the real Checkout button scrolls into view. There's only ever one Checkout on screen.

## Elevation & Depth

The design is flat with no shadows. Hierarchy comes from color blocks (white, the grey image well, cream and near-black), type size and weight, and 1px black borders.

## Shapes

- **rounded-control (0)**: every button, chip and text field is square.
- **rounded-card (0)**: cards and panels are square too.
- **rounded-round (fully round)**: only circular things, like carousel arrows and the cart count badge.

Square corners are part of Madcap's look. The current Recharge subscription widget uses 8px corners, which is one reason it feels like a different brand.

## Components

Every component shares the same state recipe. Hover steps the fill one shade darker (or adds the orchid underline on links). Focus adds the 2px border-focus ring. Disabled uses background-disabled with text-disabled. In the header, each state lists only what changes from the default.

### Button

**Use it** for the action that moves someone forward: Subscribe, Choose or Manage subscription.
**Don't use it** to open help or browse. Use Text link.
**Rule:** one Primary per screen or panel, and the label is 25 characters or fewer.

- **Primary** is the main action. **Secondary** is the quieter choice next to it.
- **Hover** means it's under the pointer.
- **Focus** is the orchid ring a keyboard user sees.
- **Disabled** means it can't be used yet, like before a frequency is picked.
- **Loading** means the order is processing, with a spinner so it can't be pressed twice.

### Option chip

**Use it** to pick one answer from a short set people can see all at once, like how often it ships or bag size.
**Don't use it** for actions. Use Button.
**Rule:** 2 to 5 chips in a row, exactly one selected per row, and labels of 15 characters or fewer, like "Every 4 weeks." (Lab 18) Chips are at least 44px tall, so they're easy to tap on a phone.

- **Selected** is the current choice.
- **Hover** and **Focus** work like the button.
- **Disabled** means that option isn't available for this coffee, like a sold-out size.

This one chip replaces both the site's size swatches and the off-brand frequency tiles, so every choice on the page looks the same.

**Helper line (Lab 17).** Under the bag size chips, a body-small text-tertiary line turns the chosen size and frequency into cups a week, because people judge a bag by how long it lasts, not by ounces (Lab 16 [T2-8, T2-7]). Example: "8 oz makes about 11 to 15 cups. Every 3 weeks, that's about 4 to 5 cups a week." It updates whenever either chip row changes and is read out politely to screen readers. The math assumes 15 to 20 g of coffee per cup.

### Text input

**Use it** when someone has to type something we can't offer as a choice, like an email.
**Don't use it** for a short fixed list. Use Option chip.
**Rule:** the label always stays visible above the field. The placeholder is only a hint, never the label.

- **Hover** turns the field light grey.
- **Focus** gives the field a 2px orchid border.
- **Filled** means someone typed something.
- **Error** turns the border red and shows a message that says how to fix it in plain words, never just "Invalid."
- **Disabled** means the field can't be used.

### Text link

**Use it** to learn more or go somewhere without committing, like "How skipping works."
**Don't use it** for Subscribe or anything that changes an order. Use Button.
**Rule:** one text link per block of text, and the label says where it goes, never "click here."

- **Hover** shows the orchid underline.
- **Focus** shows the ring, 10px out from the link.
- **Disabled** greys out the label and arrow.
- Turn on the arrow when the link opens a new page or panel.
- **(Lab 17)** On coffee cards, the link names the subscription it opens: "In the Blends subscription" or "In the Single Origin subscription", never "Also on a subscription." It carries the coffee's name to the product page so the info note can say where they came from (Lab 16 [T2-2]).

### Tag (Lab 17)

**Use it** to point out one option as a good starting place, like "Good place to start" on the Blends subscription.
**Don't use it** for prices, sales or status. It's a pointer, not a badge.
**Rule:** one tag per page, always outlined in border-strong with no fill, so it never competes with the Primary button.

### Info note (Lab 17)

**Use it** for one plain sentence that answers a question before someone asks it: where they came from ("You came from Harbor Blend. It's one of the coffees in this subscription.") or who picks the coffee ("Who picks the coffee? We do, from the subscription you choose...").
**Don't use it** for skip, pause or cancel. That stays in the cream note, because cream means subscription.
**Rule:** one sentence, white with a border-default edge. The context version shows only when someone arrives from a coffee card.

### Subscription option card (Lab 17)

- Blends comes first, with the "Good place to start" tag, because a newer drinker needed help choosing (Lab 16 [T2-5, T2-6], Lab 8 [P1-16]).
- A "Which one is for me?" heading-section line sits above the cards and points newer drinkers to Blends.
- Each card has a plain description and a "Tastes like" line in body-small text-primary, three notes separated by " · ".
- An info note under the cards says who picks the coffee and when you find out.

### Next-bag panel (Lab 18)

**Use it** at the top of Account and Status to say what's coming next and when, with the way out in the same box: "Bolt ships Fri, Dec 18. Skip it by Thursday at 11:59 pm and you won't be charged."
**Don't use it** for anything that isn't about the subscription. It's cream because cream means subscription.
**Rule:** one panel per page. Eyebrow, heading-section title and one body-small line, then the actions: one Primary (Skip this bag, or Resume) and Secondary buttons below it. Its title changes with the state: next bag, skipped, paused or cancelled.

### Status message (Lab 18)

**Use it** right after someone skips, pauses, resumes or cancels, to say what just happened in plain words: "You skipped the Fri, Dec 18 bag. You won't be charged for it."
**Don't use it** for errors. Those stay with the field or button that caused them.
**Rule:** a black check icon and one sentence in a white box with a border-strong edge. Skips and cancels always come with an Undo text link, on every page, for as long as that state lasts. It's announced to screen readers, and focus moves to it, because the button that was pressed may have just disappeared.

### Order steps (Lab 18)

**Use it** on the Status page to show where the next bag is: Reminder email sent, Skip window, Roasted, Ships, Arrives.
**Don't use it** for setup flows or forms. It shows progress, it isn't a stepper you click.
**Rule:** a 32px square marker joined by a 2px line. Each state changes more than color:
- **Done:** near-black marker with a check, and a "Done" label for screen readers.
- **Now:** cream marker with a 2px black edge, and the step is marked as the current one.
- **Next:** white marker with the step number.
- **Skipped:** grey marker and a struck-through title that says "Won't happen. Not charged."

Every step has a date line, and the Ships step says you're charged when it ships, not before.

### Confirm drawer (Lab 18)

Pause and Cancel reuse the "How skipping works" drawer, with the same size, focus trap and Esc to close. Cancel is one honest step:
- It lists exactly what happens (what stops, that there's no fee, what stays in the account).
- It offers Pause as an equal choice, not a guilt trip.
- It has three buttons: Cancel subscription (Primary), Pause instead and Keep my subscription.

### Demo card (Lab 18)

Checkout shows the saved card as text ("Visa ending 4242") with a Tag that says "Demo card", plus a body-small line saying nothing is charged. There are no card, password or address fields anywhere, and nothing is sent.

### Cart (Lab 18)

The cart holds one subscription and any number of single 8 oz bags (up to 9 of each coffee).

- **Count badge:** an 18px round orchid badge on the header cart icon, with the number in black. It's hidden when the cart is empty. Orchid marks it, it never carries the text color, and the icon's label says the count for screen readers ("Cart, 3 items").
- **Mini cart:** a 380px white box with a 1px border-strong edge under the cart icon. It floats over the page, so it needs a real edge even though cards don't get one. It lists each item with a 56px thumbnail, the total due today, then Checkout (Primary) and View cart (Secondary).
  - **On a computer** it opens when you hover over the icon or tab to it, and closes when you move away, press Esc or click the close button.
  - **After adding something** it opens on its own with a status message ("Added a bag of Bolt."), on any screen size.
  - **On phones** the icon just goes to the cart page, because there's no hover and a tiny popup is hard to use.
- **Cart page:** one column on phones, with the order summary in the right rail from 1025px. Each item has a 96px thumbnail, an eyebrow that says what kind of thing it is (Subscription or Single bag), the name, plain details, and its actions. The subscription shows what it costs later, has Edit (back to the product page with the same size and schedule) and Remove. Single bags get a quantity stepper and Remove. The cream skip note sits above Checkout whenever a subscription is in the cart.
- **Quantity stepper:** two 44px square buttons around the number, inside a 1px border-strong box. Minus is disabled at 1 (use Remove instead) and plus is disabled at 9.
- **Empty cart:** says so plainly, then offers Explore subscriptions (Primary) and Shop coffee (Secondary).
- **Add to cart:** each coffee card on the home page has a Secondary "Add to cart" button for a single bag. Subscribe on the product page now adds the subscription to the cart and opens the mini cart, instead of going straight to checkout.
- **Checkout** lists everything in the cart: the subscription, the single bags, and one total. With only single bags, the Pay button just says the amount, and the confirmation says "Your coffee is on its way" instead of "You're subscribed."

## Do's and Don'ts

**Do**

- Show skip, pause and cancel on the subscription page, before the Subscribe button.
- Put delivery frequency up front as option chips.
- Use cream for subscription moments so they're easy to spot.
- Keep every button, chip and field square.
- Write labels that say what you'll get, in plain words.
- Keep the focus ring on every control.
- (Lab 17) Say when and where: "We email you 3 days before each bag ships. Skip it right from that email, or from Account › Subscription."
- (Lab 17) Say who picks the coffee and what it tastes like, anywhere someone commits.
- (Lab 18) Put the way out in the same box as the next bag, so skipping never takes a search.
- (Lab 18) Make skip and cancel undoable, and say what happens before someone cancels.

**Don't**

- Don't hide pause or cancel info behind a login. It's exactly what made people want to leave and buy coffee at the store.
- Don't use orchid for text. It's 2.79:1 on white and fails contrast.
- Don't use border-default as a field edge. At 1.36:1 nobody can see where the field is.
- Don't put two Primary buttons in one panel. Then neither one is the main action.
- Don't add type sizes between the six steps. Sizes 1px apart are what made the current site feel messy.
- Don't use red for sales or promos. Red should only ever mean something went wrong.
- (Lab 18) Don't guilt-trip on cancel or hide it behind extra screens. One honest confirm step, with Pause offered beside it.
- (Lab 17) Don't put a bracket placeholder like "[X days]" in copy meant to reassure. In testing it read as broken (Lab 16 [T1-5]). Use a proposed value and flag it as a known gap instead.

## Known Gaps

- **Text input focus color.** In Figma, text-input-focus uses accent-primary (2.79:1), while every other component uses border-focus (5.4:1). I need to decide whether to switch it to border-focus to match.
- **Secondary button height.** Its 1px border sits outside the padding, so it's 48px next to the 46px primary. I need to set the border inside or trim the padding so paired buttons line up.
- **No Button for background-action-brand.** The espresso subscription button exists as a color but not as a Button type yet.
- **No success color.** I'll need one for "subscription confirmed" or "skip saved" messages.
- **Which frequencies to offer.** Only one interview named a rhythm ("every 3 maybe"). I need more research before I pick the chip options.
- ~~**One starting point or two.**~~ Answered in Lab 16: a newer drinker needed help choosing ("which one is normal coffee" [T2-5, T2-6]), so the Subscriptions page now points newer drinkers to Blends with one line and a tag.
- **Hover underline on links.** orchid-400 falls under 3:1, so I need to test whether the underline is visible enough or should use orchid-700.
- **5px spacing vs 4px line heights.** I need to check in the wireframes whether the mismatch shows.
- **Font.** Barlow is standing in for Blender Medium. I need to confirm the real font's sizes match before final specs.
- **(Lab 17) Reminder timing.** "3 days" is a proposal. Confirm with Madcap.
- **(Lab 17) Who picks each bag.** The site assumes Madcap picks and the reminder email names it. Confirm.
- **(Lab 17) Subscribing to one coffee.** Can someone subscribe to just Harbor Blend? If yes, the coffee card link and info note change.
- **(Lab 17) Tasting notes and prices.** The "Tastes like" notes and per-bag prices are stand-ins. Check them against Madcap's real lineup.
- **(Lab 17) Sharing before buying.** One person wanted to screenshot the order for a friend. Not enough for a share feature yet; keep the confirmation summary compact.

- **(Lab 18) Success color.** Still none. Status messages and done steps use a black check, so the words carry the meaning. Decide whether "confirmed" moments need a green.
- **(Lab 18) Tag on the demo card.** The Tag rule says it's a pointer, not a status. Checkout bends that to label the demo card. Decide whether this needs its own small label style.
- **(Lab 18) Remove uses the Text link style.** The Text link rule says not to use it for anything that changes an order. A full button on every cart row felt too heavy. Decide whether Remove needs its own quiet button style.
- **(Lab 18) Single-bag sizes.** The cart only sells 8 oz single bags, at the prices on the home page cards. Real sizes and prices are still to come.
- **(Lab 18) Is one more step worth it?** Subscribe used to go straight to checkout. Now it adds to the cart first, which is one more step for someone who's already nervous. Test whether people notice the mini cart and find Checkout.
- **(Lab 18) Made up, not researched:** free shipping, being charged when each bag ships (and never for skipped bags), pause lengths of 2, 4 or 8 weeks, a skip window that closes at 11:59 pm the night before shipping, arrival two to three weekdays after shipping, the brew-method grind copy, and every name, address and order on these pages. Managing a subscription after signup still has no research behind it.
- **(Lab 18) Next coffee after signup.** Account shows a longtime subscriber, so its next bag isn't the first coffee picked at checkout. Fine for the demo, but a real account would follow on from the order.

## Lab 17 changes (30 Nov 2026)

From the Lab 16 fix-now findings. No color, type, spacing or shape tokens changed.

1. Needed help choosing: "Which one is for me?" line, Blends first, new Tag component.
2. Descriptions: plain descriptions plus a "Tastes like" line on both options.
3. Coffee card link lost the coffee: link names its subscription; new Info note shows where they came from.
4. Who picks and taste: Info note on the Subscriptions page; who-picks sentence and "Tastes like" on the product page; "First coffee" row on the confirmation.
5. "[X days]": every reminder mention says 3 days; new Don't against bracket placeholders in reassurance copy.
6. Where to skip: the cream note, drawer step 2 and confirmation name both places, the reminder email and Account › Subscription.
7. Reminder only in the drawer: the "Skip a delivery" item now says "We email you 3 days before each bag."
8. 8 oz meant nothing: Option chip helper line converts size and frequency into cups a week.

## Lab 18 changes (16 Dec 2026)

Added three pages people need after they sign up, built phone first from this system. No color, type, spacing or shape tokens changed.

1. Checkout: review the subscription, saved demo card, order total, the cream note and Pay. It sits between Subscribe and "You're subscribed."
2. Account: the next-bag panel first, then schedule and size chips, past bags, saved coffees and brew method, details and Sign out.
3. Order status: the skip window, order steps, details, and a way to change or cancel.
4. New components: Next-bag panel, Status message, Order steps, plus the drawer reused as the Pause and Cancel confirm step.
5. Layout: one column on phones, with a sticky right rail from 1025px.
6. Links: the header Account icon to Account, and Manage subscription to Account.
7. Confirmation now shows the tasting notes from the coffee's own bag when someone came from one coffee.
8. Cart: a count badge on the cart icon, a mini cart on hover (and after adding something), a cart page, Add to cart on the home page coffee cards, and Subscribe now adds to the cart. Checkout and the confirmation handle single bags.
9. Mobile audit fixes:
   - 44px tap areas everywhere and 44px chips.
   - The nav wraps on phones, and the student notice is shorter there.
   - The product photo is shorter on phones, so the frequency chips stay above the fold again.
   - Cart prices sit beside item names, with a Checkout bar on phones.
   - Long values wrap evenly.
   - A lighter 1200px home photo for phones and tablets.
   - A favicon and a description on every page.

   Checked at 320, 375 and 390 wide: no sideways scrolling, no text under 12px, and 0 violations in an automated WCAG 2.2 AA scan.

---

## Little Amps remix (branch `little-amps-remix`, Dec 2026)

A side experiment, not part of the graded labs. It borrows **patterns** from [littleampscoffee.com](https://littleampscoffee.com/) (no artwork, logos or illustrations) and keeps Madcap's black, cream, orchid and square edges. Everything lives in `css/remix.css` and `js/remix.js`, loaded last on every page, so `main` is untouched.

| Borrowed from Little Amps | How it shows up here |
|---|---|
| Typewriter-style labels | IBM Plex Mono (OFL, bundled) for nav, buttons, eyebrows, chips, breadcrumbs, prices, table labels and order numbers. Headings and body stay Barlow |
| Header split into cells | 1px `line` rules either side of the nav. Current page keeps the 3px orchid underline |
| Hairline product grid | Coffee cards sit in columns divided by 1px rules, with a tinted image well (#E8E5DE, the bag photos' own backdrop) |
| Taste icons on cards | Three dials: **sweetness, acidity, body**, rated 1 to 5. These come straight from Madcap's own bag labels. Each has a visible label and screen-reader text ("Acidity: 2 of 5") |
| Roast bar | 6px bar from `cream-300` to `espresso` with a round marker, plus a text label ("Light roast"), so it never relies on the bar alone. *Roast levels are a guess. Confirm with Madcap* |
| Framed hero, header underneath | Home only: 12px `cream-200` frame (8px on phones) around the box photo, white headline on a dark scrim (sub line measured at 4.6:1 or better), featured Blends card bottom right. The header comes after the hero and sticks once you scroll |
| Multi-color intro sentence | One big sentence with phrases in `espresso` on a `cream-300` marker, or with a 2px ink underline |
| Plan cards floating on a band | Home: two plan cards on an `espresso` band. Subscriptions: the same cards on the box photo with a 72% dark scrim, as the page hero. Each card carries its own reminder line, so the way out stays next to the way in |
| Small colored tag buttons | Mono tag buttons. "Add to cart" on each coffee uses that coffee's bag label color (Bolt yellow, Day Dream pink, Hunapu purple, Karinga lilac), all 5.9:1 or better. 44px tap area kept with an invisible `::after` |
| Round sticker | One charcoal "House blend" sticker on Bolt (true to its label) |

**Also new:** the product page lists the coffees in that subscription right now, with dials and roast bars, below Subscribe (so the chips still sit above the fold on phones). The coffee someone came from is highlighted. Saved coffees on the Account page get their dials too.

**Rules this branch bends on purpose:** a gradient (roast bar, hero scrim), round shapes beyond the cart badge (dials, sticker, roast marker), and colors outside the palette (bag label colors, tag fills only).

*(17 Dec)* Toned down the pink: the hero frame, intro highlights and sticker moved from orchid to cream and charcoal. Orchid is back to its original job, the current-page nav underline only.
