---
title: "How UX Designers Prototype in 2027 (Claude Code + Figma MCP Step-by-Step)"
summary: "Spec-to-Prototype Walkthrough"
date: "2026-12-18"
order: -8
---

Every time I talk about UX designers becoming ["Product Builders"](/writing/ai-is-turning-designers-into-product-builders) in 2027, the number one comment I get is: *"Okay, I agree with the shift, but what does this actually look like on a regular Tuesday? How do I go from an idea and a Figma file to a real working prototype without writing code from scratch?"*

And here’s why most designers try AI prototyping once and hate it: they paste a screenshot into a chat window, type *"build this"*, and get back generic design with broken spacing and fake interactions.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="A Claude chat box with a screenshot of a pet-sitter listing page attached and the prompt: build this!" src="/images/writing/how-ux-designers-prototype-in-2027/01.png"></div></figure>

That happens because you skipped the two things that actually make you a great designer: **a clean product spec** and **structured design context**.

In this walkthrough, I’m going to show you a quick setup and my exact four-step **Spec-to-Prototype workflow using Figma and Claude**—specifically connecting them with the **Figma MCP server** so Claude reads your actual tokens and Auto Layout rules instead of guessing from a flat screenshot.

Let’s build something real.

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/MJ1MMKzzNnI" title="How UX Designers Prototype in 2027 (Claude Code + Figma MCP Step-by-Step)" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

<strong>👉 [Click to watch the video on YouTube!](https://youtu.be/MJ1MMKzzNnI)</strong>

## STEP 0: The setup - why & how MCP changes everything

First, let’s talk about the setup so you don’t get lost in jargon.

Until recently, getting a design into code meant exporting screenshots and praying the AI guessed your padding, font weights, and colours.

Now, Figma has an official **MCP server** (Model Context Protocol). Think of [MCP](https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server) as a live USB cable between your Figma file and Claude.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Figma's help page: Get started with the Figma MCP server" src="/images/writing/how-ux-designers-prototype-in-2027/02.png"></div></figure>

Instead of looking at a flat picture, Claude reads your actual Figma frame hierarchy: Auto Layout rules, spacing gaps, typography scales, colour variables, and component states.

To connect it in **Claude Code** (or Claude Desktop), it’s literally one command in your terminal:

`claude mcp add --transport http figma https://mcp.figma.com/mcp`

*(If you prefer to run it locally, Figma also has a desktop MCP server: open a design file in the Figma desktop app, switch to Dev Mode and enable it in the MCP server section of the right sidebar.)*

Once that connection is authorised, you never have to manually describe "16-pixel padding with #111827 text" to an AI ever again.

## STEP 1: Write a 1-page product spec first

Before we touch a single component or write a line of code, we start with a **one-page product spec**.

Why? Because in 2027, **writing clear specs is design**. AI coding agents don’t handle ambiguity gracefully, so when your requirements are vague, the AI invents random UX decisions for you.

For today’s demo, let’s build an Airbnb for pets. We’re gonna call it "PawStay". It’s a modern sitter & home-boarding finder where pet parents find a trusted local host in under 60 seconds.

Here are the only things I put in my `spec.md`:

- **User Goal:** What single job is the user trying to get done in under 60 seconds?
- **Core Happy Path:** Step 1 → Step 2 → Step 3.
- **The 3 Real States:** Empty state, loading/AI-thinking state, and error/edge-case state.
- **Constraints:** No backend database yet. Use local storage or realistic mock JSON, so it actually persists when someone tests it in the browser.
- **What’s Out of Scope:** Explicitly list what we are *not* building today so Claude doesn’t bloat the app with fake settings pages.

Here’s what that looks like for PawStay:

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The PawStay product spec: user goal, core happy path, the three real states, constraints and what is out of scope" src="/images/writing/how-ux-designers-prototype-in-2027/spec.webp"></div><figcaption>My one-page spec.md for PawStay</figcaption></figure>

Notice what just happened: you didn’t write a line of code, yet you already solved 80% of the UX failures that usually happen during engineering handoff.

## STEP 2: Prepare a clean Figma frame

Now let’s look at Figma. And here’s the honest truth about using Figma MCP: **Claude reads what you designed in Figma.**

If your frame is full of `Frame 482`, detached text styles, absolute-positioned rectangles, and no Auto Layout, the generated code will be messy and fragile.

You don’t need a 40-screen Figma prototype anymore. You just need **one clean anchor screen** (plus key component variants) following simple rules:

- **Auto Layout everywhere**, because Auto Layout maps almost 1-to-1 to Flexbox and CSS Grid.
- **Use Figma Variables / Tokens** for your core colours, radii, and spacing scale.
- **Semantic layer names**, name it `PrimaryActionButton` or `EmptyStateCard`, not `Group 19`.

Right-click your anchor frame and click **Copy link to selection**. That URL is all Claude needs.

For demonstration purposes, I’m using the Material 3 Design Kit Figma library: [https://www.figma.com/community/file/1035203688168086460/material-3-design-kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)

## STEP 3: Add CLAUDE.md guardrails & generate the first build

Before I paste my Figma link into Claude, I drop a tiny file called `CLAUDE.md` into the root of my project folder. Think of `CLAUDE.md` as your design system guardrails. Mine is only a few lines long:

- *Use React + Tailwind CSS.*
- *Strictly follow the Figma spacing, typography, and colour tokens from the MCP payload.*
- *Never invent extra marketing copy, gradients, or unrequested modals.*
- *Ask me before installing new libraries.*

Now I open Claude Code and give it a single structured prompt referencing both `spec.md` and my Figma URL:

> *"Read **spec.md** for behaviour and edge cases. Inspect this Figma frame via the Figma MCP server: **[paste Figma URL]**. First, summarise the layout hierarchy, design tokens, and interactive states you see - don't write code yet. Wait for my approval."*

That last sentence *"summarise first, don't write code yet"* is the single biggest time-saver in AI prototyping. It forces Claude to prove it understood your spacing, hierarchy, and edge cases *before* generating files.

Once the summary looks right, I reply *"Looks good, build it"*, and Claude generates the files.

Then I open the first pass in the browser. It’s already matching our Figma typography, spacing, and tokens - and unlike a Figma clickable prototype, I can actually type real text, filter sitters, and trigger the empty state.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="PawStay's first build in the browser: a search bar with dates, filters for pet type, care type, price and needs, and a grid of sitter cards with pet photos" src="/images/writing/how-ux-designers-prototype-in-2027/first-build.webp"></div><figcaption>The first build of PawStay, straight from the Figma frame and the spec</figcaption></figure>

## STEP 4: Design in the browser - the conversation with Claude

Now comes the part where you stop acting like a static mockup maker and start acting like a **Product Builder**.

Once it’s live in the browser, you immediately feel things you *never* notice in Figma. In my PawStay build, two things jumped out:

- First, when I shrink the window to mobile width, the filter bar feels cramped.
- Second, when I trigger an error state, the transition feels jarring and doesn't explain how to recover.

Instead of going back to Figma to draw six new static frames, I talk directly to Claude while looking at the live app:

> *"On screens under 768px, collapse the filters into a bottom drawer. And for the empty/error state, add a clear recovery action button that resets the filter with a subtle 150ms fade."*

And if your team still reviews designs in Figma, the newer bidirectional Figma MCP workflows even let you capture updated live UI states back onto the canvas, so Figma and code stop drifting out of sync.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="PawStay's final build: the same search and filters, with sitter cards that now show the sitters' own photos" src="/images/writing/how-ux-designers-prototype-in-2027/final-build.webp"></div><figcaption>The final build of PawStay</figcaption></figure>

When you’re happy with it, push it to GitHub and deploy a free preview link on Vercel in two minutes. Now you can drop a **live URL** into Slack for stakeholders or straight into your 2027 portfolio.

## Wrapping up

That’s the whole workflow: a one-page spec, one clean Figma frame, a short `CLAUDE.md`, and a conversation with Claude in the browser. Notice that the AI didn’t make the design decisions - you did, in the spec and in the frame. Claude turned them into something people can actually click, type into and break.

Try it on one small flow this week, and tell me in the video comments what you built and where it fell apart.
