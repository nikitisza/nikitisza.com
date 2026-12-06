---
title: "2027: Design is a conversation with AI | How I redesigned my website with Claude"
summary: "A step-by-step walkthrough you can follow"
date: "2026-12-06"
order: -5
---

I've been a designer for over 15 years. I've built my website three times: once by hand,  once with a lot of swearing, and once in a website builder Webflow.

This week I did it a fourth time. It took one evening, and I mostly just… talked.

No Figma file.

No handoff.

No "I'll fix the CSS on the weekend."

I used Claude (in the Claude desktop app, the Code tab) on my laptop, pointed at my website's folder, and we redesigned every page together: home, about, writing, resources, sketchnotes, services, and all of my articles.

This isn't a "the robots are coming for designers" post. It's the opposite. It's a tutorial. I'll walk you through what I did, in order, so you can do the same with your own site.

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/U9hVfrEHsH0" title="How I redesigned my website with Claude" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

<strong>👉 [Click to watch the video on YouTube!](https://youtu.be/U9hVfrEHsH0)</strong>

## What you need before you start

- **Your website as files on your laptop.** Mine is a simple static site (Astro) that lives in a GitHub repository and publishes itself to GitHub Pages whenever I push a change. If your site lives inside a website builder, ask Claude to help you move it out first. It’s a project on it’s own, if you are still at that step, [watch my tutorial first](/writing/i-quit-webflow-now-my-website-costs-0-to-host), then come back to this video/article, it’s easy and Claude will help you if you get stuck.
- **Claude**, with access to that folder.
- **Your domain**, and a login to wherever you manage it (mine is Cloudflare).
- **Opinions.** Seriously. Have opinions so that you can instruct Claude what you want to achieve. This is the part you can't outsource.

## Step 1: Start small. Publish one article.

My first ask was boring on purpose: *"I want to post my Medium article on my website. Here's the link."*

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My first message to Claude: I want to post my Medium article on my website" src="/images/writing/how-i-redesigned-my-website-with-claude/01.jpg"></div></figure>

Claude opened the article, noticed it was members-only and could only see half of it, and asked me to paste the rest. Which was fair enough.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude asking for the Medium link and laying out its plan" src="/images/writing/how-i-redesigned-my-website-with-claude/02.jpg"></div></figure>

You have multiple options: let Claude login, connect Playwright to scan and save your article, or just simply copy and paste your article into Claude. I did the last option.

Then it did the stuff I always forget:

- saved the header image **on my own site** (so it doesn't break if Medium changes something), and shrank it from 1.3 MB to 260 KB,
- turned my YouTube link into an embedded video,
- spotted that I wrote "leave a comment here", but my site doesn't have comments, and suggested removing it,
- and pointed my "read next" link at **my own copy** of that article instead of Medium.

Then it showed me the post in a local preview, and only published when I said "publish it".

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude's summary of the new post and what it changed from the Medium version" src="/images/writing/how-i-redesigned-my-website-with-claude/03.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The finished article on my website" src="/images/writing/how-i-redesigned-my-website-with-claude/04.jpg"></div></figure>

👉 **Tip:** start with one small, real task. You'll learn how the back-and-forth works before you trust it with your homepage.

## Step 2: Let it find the things you didn't know were broken

While checking the new post, Claude noticed something I had no idea about: my site wasn't secure. No HTTPS certificate, so many browsers would show a "not private" warning.

The reason? Two DNS records still pointed to my old host. It explained exactly which records to change, I changed them in Cloudflare (it can't log in for me, and honestly, that’s a good thing), and it took care of everything on the GitHub side: requested the certificate, turned on HTTPS, and tested all 188 old addresses of my site to make sure none of them broke.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude reporting the post is live and flagging a domain problem" src="/images/writing/how-i-redesigned-my-website-with-claude/05.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude walking me through the DNS fix in Cloudflare" src="/images/writing/how-i-redesigned-my-website-with-claude/06.jpg"></div></figure>

Along the way it also:

- set up **Google Search Console** for me (I downloaded the verification file, it put it on the site),
- fixed my **sitemap**, which was still listing the old www addresses,
- and found that **Google Analytics had stopped counting visits** when I moved to the new domain. This was a single-line fix.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Google Search Console with my site verified" src="/images/writing/how-i-redesigned-my-website-with-claude/07.jpg"></div></figure>

None of this was on my to-do list. All of it mattered. I feel that Claude was super proactive.

👉 **Tip:** ask Claude to *check* things, not just *do* things. "Can you check the deploy?" turned into three fixes.

## Step 3: Build a playground before you touch the real thing - it’s optional

Before redesigning anything, I asked for a sandbox: *"I want a playground on GitHub where we can try things out and I can take a look."*

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My message asking for a playground on GitHub" src="/images/writing/how-i-redesigned-my-website-with-claude/08.jpg"></div></figure>

Claude set up a second copy of my site at **playground.nikitisza.com**. Same content, separate address, hidden from Google. Everything we tried went there first. My real site didn't change until I said so.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude explaining how the playground would work and asking for my OK" src="/images/writing/how-i-redesigned-my-website-with-claude/09.jpg"></div></figure>

This one decision made the whole project relaxed. I could say "no, that's ugly" twenty times without anyone seeing it.

👉 **Tip:** never design on your live site. A playground costs five minutes to set up and saves you from yourself.

## Step 4: Feed it your inspiration, not a brief

I have a folder called *new website inspo*. Screenshots I've been saving for years: creator sites I love, slides from courses, coaching websites, portfolio pages.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My new website inspo folder" src="/images/writing/how-i-redesigned-my-website-with-claude/10.jpg"></div></figure>

I told Claude: *"Look at everything in that folder and ideate with me. Don't publish anything. Just show me colour swatches and what the homepage could look like. Show me directions."*

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My message asking Claude to ideate with me using my inspiration folder" src="/images/writing/how-i-redesigned-my-website-with-claude/11.jpg"></div></figure>

It came back with a design board, four directions with colour palettes, font pairings, and a homepage mockup for each, using **my real headline, my photo and my latest posts**:

1. **Warm paper:** cream, tomato red, ink, hand-drawn squiggles

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction A, Warm paper: colour swatches" src="/images/writing/how-i-redesigned-my-website-with-claude/12.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction A, Warm paper: homepage mockup" src="/images/writing/how-i-redesigned-my-website-with-claude/13.jpg"></div></figure>

2. **Peach & night sky:** soft peach, coral, starry navy

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction B, Peach & night sky: colour swatches" src="/images/writing/how-i-redesigned-my-website-with-claude/14.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction B, Peach & night sky: homepage mockup" src="/images/writing/how-i-redesigned-my-website-with-claude/15.jpg"></div></figure>

3. **Strategic plum:** plum, lime highlighter, a stats bar

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction C, Strategic plum: colour swatches" src="/images/writing/how-i-redesigned-my-website-with-claude/16.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction C, Strategic plum: homepage mockup" src="/images/writing/how-i-redesigned-my-website-with-claude/17.jpg"></div></figure>

4. **Me, evolved:** my existing pink, just more polished

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction D, Me evolved: colour swatches" src="/images/writing/how-i-redesigned-my-website-with-claude/18.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Direction D, Me evolved: homepage mockup" src="/images/writing/how-i-redesigned-my-website-with-claude/19.jpg"></div></figure>

Each came with a short "best for / watch out / effort" note. That's the part that surprised me: it argued *against* its own ideas too.

👉 **Tip:** mockups with your real content beat any mood board. You react to *your* site, not a template.

## Step 5: Mix, match and be picky

I didn't pick one. I said something like: *"I love the colours and playfulness of the first one and how my photo sits on the side. I love the structure and copy of the plum one. Use the fonts I already use on my site. Replace 'join the newsletter' with my YouTube channel."*

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude summarising the four directions" src="/images/writing/how-i-redesigned-my-website-with-claude/20.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My feedback: the colours of the first direction, the structure of the plum one, and a new photo" src="/images/writing/how-i-redesigned-my-website-with-claude/21.jpg"></div></figure>

And it just… combined them. My own fonts (Europa Nuova and Minion Pro), the warm paper colours, the plum layout, a tilted photo with a little "hi, that's me!" note.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude listing what it combined from each direction" src="/images/writing/how-i-redesigned-my-website-with-claude/22.jpg"></div></figure>

I asked for a font I liked (Ugly Dave); Claude checked and told me it's a paid font, so we kept a free one for now. I asked to weave "product" into my tagline; done in seconds.

This is where it stopped feeling like a tool and started feeling like pairing with a junior designer who never gets tired and never takes feedback personally. Honestly, it was the most fun I had in the past 5 years working in design.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The new homepage" src="/images/writing/how-i-redesigned-my-website-with-claude/23.jpg"></div></figure>

👉 **Tip:** describe what you *like* and what you *don't*, in plain words. "It looks scattered", "the images are too big", "this doesn't fit there". That's all the design language you need.

## Step 6: Roll it out, page by page

Once the homepage felt right, we did the rest of the site, one page at a time, always on the playground first:

- **About:** I provided a new photo, my story kept in my own words, a product section renamed from "Free stuff" (it wasn't free!) to **"Learn from my mistakes"**, with a one-line promise under each product.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The new About page" src="/images/writing/how-i-redesigned-my-website-with-claude/24.jpg"></div></figure>

- **Writing:** latest posts as cards, plus a search box for all 182 articles.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The new Writing page with search" src="/images/writing/how-i-redesigned-my-website-with-claude/25.jpg"></div></figure>

- **Resources:** free things first, then a dark section with my Gumroad products, using the **actual thumbnails** from my shop.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The new Resources page" src="/images/writing/how-i-redesigned-my-website-with-claude/26.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My Gumroad products on a dark background" src="/images/writing/how-i-redesigned-my-website-with-claude/27.jpg"></div></figure>

- **Services:** my old doodle icons recoloured to the new palette, and a logo strip of teams I've worked with. It even found the official logos on the companies' own websites, and asked before downloading them.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The new Services page" src="/images/writing/how-i-redesigned-my-website-with-claude/28.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Logos of teams I have worked with, and the free chat section" src="/images/writing/how-i-redesigned-my-website-with-claude/29.jpg"></div></figure>

- **Every single article:** new header, nicer images and videos, and "keep reading" suggestions at the end.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="An article in the new design" src="/images/writing/how-i-redesigned-my-website-with-claude/30.jpg"></div></figure>

It also moved 26 old newsletter issues into my Writing section, ordered by date, and suggested better titles for the ones called things like "2021 December". (Nobody clicks on "2021 December".)

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Suggested new titles for my old newsletter issues" src="/images/writing/how-i-redesigned-my-website-with-claude/31.jpg"></div></figure>

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Claude summarising the Resources and newsletter changes" src="/images/writing/how-i-redesigned-my-website-with-claude/32.jpg"></div></figure>

My favourite part? Most rounds of feedback were one sentence from me, and a minute later the change was live on the playground, checked on desktop *and* phone.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="A change confirmed, live on the playground" src="/images/writing/how-i-redesigned-my-website-with-claude/33.jpg"></div></figure>

👉 **Tip:** keep feedback small and frequent. "Make the doodles bigger, remove the border" beats a larger brief.

## Step 7: Ship it

When everything felt right, I said: *"Put all of these new designs on my website."*

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="My message asking Claude to put the new design on my website" src="/images/writing/how-i-redesigned-my-website-with-claude/34.jpg"></div></figure>

Claude moved the playground version to my real site, updated the instructions it leaves for itself (so future sessions edit the right files), tested every old link again, checked that analytics was on, and published. Then it reset the playground so it's ready for the next experiment.

That was it. New website, in 3 hours! ✨

## What I learned

**1. Design taste is still important.** Claude made dozens of good suggestions. I still decided which ones were *me*. The design board was the starting point.

**2. Say what you see.** "This feels scattered" was enough for Claude. You don't need to know CSS or jargon. You need to know what you want.

**3. Claude asks before anything risky.** Publishing, downloading files, changing settings, creating a public repository. Every time, it stopped and asked me. I liked that more than I expected.

**4. It catches the boring stuff.** Broken analytics, insecure domain, old links, oversized images, a "Free" label on paid products. The stuff that quietly hurts you for months.

**5. Keep your repo clean.** My site's code is public, so I asked Claude to never publish anything sensitive. It remembered and checked it constantly.

## Try it yourself

If you have a website you've been "meaning to redesign" for a year (hi 👋), here's your plan for the weekend:

1. Get your site into a folder on your laptop.
2. Ask Claude to publish one small thing, to learn the rhythm.
3. Ask it to check your domain, HTTPS and analytics.
4. Set up a playground.
5. Point it at your inspiration folder and ask for directions.
6. Be picky. Be specific. Repeat.
7. Ship it.

Web design in 2026 and beyond isn't about pushing pixels. It's about knowing what good looks like, and saying it out loud, and working with AI to build it for you, with you.

If you try this, let me know, I'd love to see what you build.

And subscribe, because why not?

I’ll see you again!
