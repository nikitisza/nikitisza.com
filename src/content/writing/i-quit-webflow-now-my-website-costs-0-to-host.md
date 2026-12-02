---
title: "I quit Webflow | Now my website costs $0 to host"
summary: "How to set up a site with Claude Code & GitHub"
date: "2026-12-02"
order: -4
---

## Why I said goodbye to Webflow

I’ve been a Webflow user for a long time. I designed my whole website in it, and for years it did the job.

But I was getting less and less happy with how little I got for the price, and the price just kept going up.

By the end, **I was paying $443 a year for a website where,** honestly, the main thing I did was host articles.

> That’s a lot of money for a blog.

### So why didn’t I leave sooner?

Because moving felt like a massive hassle.

I had _153 blog posts, 26 newsletter issues, around 250 images_, and years of links from other websites pointing to my pages.

On top of that, Webflow doesn’t make leaving easy: downloading your own blog posts as a file needs a more expensive plan. And I wasn’t willing to pay more, no no!

> What changed is that AI got good enough to do the technical work for me.

I used Claude Code, Anthropic’s AI assistant that works directly on the files on your computer.

I told it what I wanted, in plain words.

**It wrote the code, ran it, checked the result and showed me.**

I made all the decisions.

And honestly?

**_I think this is the beginning of the fall of Webflow._** Because if I’m leaving, a designer who built her site in it and stuck with it for years, I can only imagine how many other people are saying goodbye too. Because now, you just don’t need it.

So in this video & article, I’ll walk you through exactly how I moved my site to GitHub Pages, where you can host a website for free, and how I now publish a new post just by asking Claude:

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/bmUuJLC3kVY" title="I quit Webflow | Now my website costs $0 to host" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

***

## The tools, I used

- **[Claude Code](https://claude.com/product/claude-code):** the AI assistant that works on the files on your computer. You tell it what you want, it does the technical work, and you make the decisions. I used Opus 5.5 with High effort.
- **[Astro](https://astro.build/):** a free tool that turns a folder of text files into a finished website. It’s a “static site builder,” which means the pages are built once, ahead of time, instead of a server putting them together every time someone visits. That’s why it can be hosted for free.
- **[GitHub](https://github.com/):** where your project’s files live, with a perfect version history. Think of it as Google Drive, but it remembers every single change.
- **GitHub Pages:** GitHub’s free hosting. It takes your finished website and puts it on the internet.
- **Your domain registrar:** the company where your domain name is registered. This is the one place Claude can’t go. You actually need to sign in and change the settings by hand (more on that below), but it’s extremely simple, and if you’re stuck, Claude will make you unstuck.

***

## How the move worked, step by step

You don’t need to be a developer to follow this. I’m not going to throw code at you. If you want the exact technical details, everything is in my public repo [linked here](https://github.com/nikitisza/nikitisza.com).

### Give Claude a memory

A move like this takes several working sessions, and Claude starts every session with a blank memory. So the memory lives in files next to the project. I kept three: a plan (the goal, the rules, every decision, and most importantly, _the next concrete step_), a diary with one dated line for everything that happened, and a walkthrough of how to redo the whole move from scratch. Every session started with Claude reading the plan and telling me what comes next.

> My very first request was roughly: “This site is on Webflow. Copy everything to a new site on this computer. Every web address must stay the same.” Claude asked questions, I answered, and the answers went into the plan.

**Tip:** tell Claude which steps it can do one after the other without stopping to ask. I said “run the migration end to end,” and it moved from one checked step to the next on its own.

### Make a list of every link that has to keep working

Every website has a sitemap, a list of all its pages made for search engines. Mine had 192 addresses.

> That list became the finish line: the new site is done when every single one opens the right page.

_Claude made a fun discovery:_ the sitemap showed 53 older posts that no menu linked to anymore, but that were still public and still found on Google. Those links came along too. Honestly, I actually don’t know why they were unlinked, why Webflow did that in the past, but it doesn’t matter anymore.

### Copy the posts out of Webflow

Since Webflow wanted more money to let me download my own content, Claude wrote a small program that read every post from my public website, the same way your browser does, and saved each one as a simple text file.

A few things needed fixing along the way: the order of the posts (13 of them were published at the exact same second), pictures and YouTube videos that broke, stray stars showing up next to bold text due to the markdown language I used in the past, and straight quotes being turned into curly ones (this was a styling difference). But guess what? Claude fixed them all.

### Save the images

All my pictures lived on Webflow’s servers, which means they’d disappear the day my plan ended. Claude downloaded every image, put them in a folder per post, and pointed each post to its local copy.

### Keep my design, remove Webflow

The design is mine. Webflow was just the tool I designed it with. So Claude kept my styles, fonts and icons, and removed everything that belonged to Webflow: the “Made in Webflow” badge, Webflow’s scripts (it wrote a small replacement for my mobile menu), and Webflow’s name in the code.

### Save the main pages as they are

My home, about, services, resources and sketchnotes pages were designed by hand, so they were saved exactly as they were. Bonus: the old footers didn’t even match (some said 2025, others 2022), so now there’s one shared footer on every page.

### Build the new site

Astro turned the folder of posts, pages and pictures into a finished website, with every address looking exactly like before. For example **_/about, not /about/._** One extra slash would’ve broken every old link.

### Prove nothing was lost

This is my favourite part. Claude ran two automatic checks: 1 — visited all the old addresses on the new site (194 out of 194 opened), and 2 — compared every page on the old site with the new one (187 of 192 were identical, and the other 5 differed only by an invisible space in the title). Then I checked with my own eyes, side by side, on my laptop and my phone.

### Give the site a clean home on GitHub

All the leftovers from the move stayed out, and the new project holds just the website, plus a few instruction files: one for people, one with house rules for Claude, and a content guide for both.

### Make publishing automatic

Every time a change is saved and uploaded to GitHub, GitHub automatically builds the site, checks that every old link still works, and puts it online.

If even one link is broken, nothing gets published and the live site just stays as it was. And if that happens, you just ask Claude to fix it for you.

### Move the domain

This is the one step Claude can’t do, and honestly shouldn’t: the account at your domain registrar controls your domain.

Instead, Claude wrote clear step-by-step instructions: which old settings pointing to Webflow to remove, which new ones to add with the exact values, and how to undo it all if something went wrong.

Then the changes were made by hand, following those instructions. And that was the moment when my site could go live on GitHub, and only after everything checked out did I cancel Webflow.

***

## How I publish a new post now

This is the part I use every week, and it’s honestly the best part.

**I open my website project in Claude Code**. The first thing it reads is a file of house rules I wrote down for it:

- Web addresses never change. Don’t rename or delete a post unless I ask, and tell me which link would break.
- Don’t change the design unless I ask.
- One small change at a time, and show me what changed.
- Only save and publish when I ask.

Then a session with Claude looks something like this:

**Me:** Add a new blog post from this text. Here’s the title and summary. The cover image is in my Downloads folder. (I paste the text.)

**Claude:** Creates the post, puts the picture in with its caption, adds the post to the top of my blog list, starts a preview of the site on my computer and shows me the page.

**Me:** Looks good. Publish it.

**Claude:** Checks that nothing broke, saves the change, uploads it. A minute later, it’s live.

For a video post, I just give it the YouTube link and it adds the video player. I published my first three posts this way on the day the site went live.

You can ask for other things in plain words too:

“change the intro on the about page,”

“hide this post from the blog list but keep its link working,”

“add a newsletter issue,”

“update the date in the footer.”

One hot tip: talk to Claude; instead of typing, you will save so much time. I constantly talk to it.

## What it actually costs now

Let’s be honest about the money, because “free” deserves a little asterisk.

- **Hosting: free.** GitHub Pages hosts your website for free if your repository is public. A repository (people say “repo”) is just a project folder that lives on GitHub, with a full history of every change you’ve ever made.
- **Public or private?** Public means anyone can see the files behind your site. For a website, that’s really not a big deal: everything on your website is already public anyway. As long as you don’t store anything sensitive about yourself in there, like passwords, personal documents or private notes, I see absolutely no reason to make it private. If you do want it private, you can, for a small price on a paid GitHub plan (~$4/month). My site’s files are public, and you can look at them here: [github.com/nikitisza/nikitisza.com](https://github.com/nikitisza/nikitisza.com).
- **Your domain.** You still pay for your domain name (mine is nikitisza.com) with the company you registered it with, just like before.
- **Claude.** I have a yearly Claude subscription, so that’s something to account for. It’s not entirely free. But here’s the thing: I’m not paying for Webflow anymore. I’ve cancelled my subscription.

## What I ended up with

- **No monthly website bill.** GitHub Pages hosts the site for free.
- **Every post is a simple text file.** No database, no logging in to a website builder. A blog post is one file you could open in any text editor.
- **Every old link still works.** Links from other websites, newsletters and social media still lead to the same pages.
- **Publishing is a conversation between Claude and me.** “Add this as a new blog post,” paste the text, add the pictures or just point Claude to a folder on your laptop, check how it looks, say “publish it.” A minute later, it’s live. Magic!

## What I’d tell you if you’re doing the same

- **Decide what “done” means first.** My list of old links answered “are we finished?” and now it protects every single publish.
- **Let a program do the comparing, not your eyes.** The automatic checks caught things I would never have noticed by scrolling: curly quotes, stray stars, missing pictures.
- **Don’t force everything into one format.** Pictures, videos and hand-designed pages kept breaking until we left them exactly as they were.
- **Write the plan down where Claude can read it.** A plan with one clear next step, a diary and a walkthrough. Claude picks up where the last session stopped, and so do you.
- **Write your house rules down.** With clear rules, “add a post” stopped being a developer task.
- **Hide, don’t delete.** Hiding a post from your blog list keeps every link to it alive.

The only thing still on my list is a custom “page not found” page. Right now GitHub shows its own. But it’s not my MVP, so I’ll get to it when I get to it.

And that’s it!

I hope this was helpful; if so, subscribe! Because why not?

Also if you want to do the same, check out my [public repo](https://github.com/nikitisza/nikitisza.com), there’s a guide for you, just feed it into Claude and let it figure out the rest. And save some money!!

So that’s how I said goodbye to Webflow and moved my website to free hosting.

But I didn’t stop there.

In the next episode of this series, I’ll show you how I completely redesigned my website in three hours, in a single evening, with Claude.

> Without Figma.
>
> Without Webflow or other website builder.
>
> And without a developer.
