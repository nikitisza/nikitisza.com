---
title: "Your next user isn't human"
summary: "One $182 dinner, three expense screens, and what changes when the user is an AI agent"
date: "2026-12-24"
order: -10
---

This is the story of a $182 dinner, and I designed the expense screen for it three times: once as a normal form, once with AI, and once for a user who isn't a person at all. An AI agent.

Nobody taught us how to do that last one.

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/8QLxPsvVfZg" title="Future of UX: designing for AI agents | AX vs UX explained for product designers with 3 examples" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

<strong>👉 [Click to watch the video on YouTube!](https://youtu.be/8QLxPsvVfZg)</strong>

Here's the short version.

## The story

Maya and her teammate Sam took two clients out to dinner. Her company has two rules: a meal can't cost more than $150, and for anything over $75, you have to list who was there.

This dinner was $182. That's $32 over, and it's going to cause trouble.

## Version 1: The form

Seven things to fill in, and four of the answers are already on the receipt. Maya is just copying information from paper into boxes.

She hits submit and gets "Please check the form." Check what? She finds the empty field and sends it again. Three days later it comes back, because she was over the limit and nobody told her.

Then the boss says, "We need AI," so the team puts a sparkle button in the corner. How many fields did that remove? Zero. Maya just got someone to chat with while she does all the work.

## Version 2: AI as a real feature

The usual question is "Where do we add AI?" Try this one instead: **"What can we delete?"**

Now Maya takes one photo and the AI reads the rest. She gets a draft to check, not a form to fill in. But AI gets things wrong, so the design needs three more things:

- **Show the doubt.** The total is printed on the receipt, but "client meal" is a guess. Say so, say why, and offer the other answer. Skip "94% sure" and tell her what to check.
- **Show the source.** She taps the total and it lights up on the receipt. She doesn't have to trust the AI, she can see it.
- **Bring the rules forward.** Ask for the names now, and tell her now that she's $32 over. Not three days later.

That's a good AI feature. But Maya still has to remember the dinner, open the app and check everything, for every receipt.

## Version 3: The AI agent is the user

What if Maya never opens the app, because her agent does it for her?

You know UX, and DX is the same idea for developers. Now there's **AX, agent experience**, a term from Mathias Biilmann, the CEO of Netlify. It means designing your product so an AI agent can use it for someone.

An agent can use your product in three ways: look at a screenshot (slow and easy to get wrong), read the labels, buttons and headings behind the page like a screen reader does, or call a tool you give it, which is what MCP is for.

So what do we design?

- **Names.** We see three icons. An agent might just get "button, button, button." Give each one a name. If you've done accessibility work, you've already started.
- **The tool description.** This is the new form: what it does, what it needs, and what it's not allowed to do. It's just words, and that's our job.
- **Errors written like instructions.** What happened, why, and what to do next. If you remember one thing, make it this. With a clear error, the agent knows it needs names, finds the dinner in Maya's calendar and tries again.
- **The place where it has to stop.** Going over the limit always needs a person. This is the most important part: not what the agent can do, but where it stops.

Only then does Maya's phone light up. She gets one screen with what happened, what the agent did and where it found each thing. Then it's her call: change the reason, send it, or don't.

Her other fourteen expenses this week are already filed. She can see why, undo any of them, and pause the agent any time.

So no, we're not out of a job. We design two things now: **the words the agent reads, and the moments where a person decides.**

## Three questions for your own product

1. **What are we asking people to type that we already know?** Delete it.
2. **If a user couldn't see the screen, would the labels and errors still make sense?** Rewrite them.
3. **Where does the agent have to stop and ask a person?** Draw that line first.

If you only do one this week, do number two. Take one error message and rewrite it.
