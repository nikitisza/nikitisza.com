---
title: "The rise and fall of Figma: How the tool that freed designers slowly lost us"
summary: "From Fireworks to Sketch to Figma, and why I haven't opened Figma in months"
date: "2026-12-09"
order: -6
---

If you’ve been working in UX design for a while, your old Applications folder probably reads like a digital graveyard.

When I started out, we were still designing websites and interfaces in **Adobe Fireworks**, that weirdly underrated hybrid tool Adobe eventually put out to pasture in 2013.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Wikipedia page for Adobe Fireworks" src="/images/writing/the-rise-and-fall-of-figma/01.jpg"></div></figure>

From there, it was the classic tour of software never really built for UI work: **Photoshop**, **Illustrator**, even **InDesign** when someone needed a clickable PDF deck. Then came **OmniGraffle** and **Axure RP** for wireframes and flows, and then **Sketch**, which felt like a breath of fresh air. Oh, and there was that brief, hopeful detour back into Adobe’s world with **Adobe XD** (remember that? Launched in 2016 to fight Sketch, and quietly put into maintenance mode by 2023 once Adobe tried and failed to just buy Figma for $20 billion instead).

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/bGJqFEiZBCA" title="The rise and fall of Figma" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

<strong>👉 [Click to watch the video on YouTube!](https://youtu.be/bGJqFEiZBCA)</strong>

Sketch really was a massive deal. For a few years in the mid-2010s, it owned something like 70% of the UI design market. It finally gave digital designers a lightweight, vector-first home without print-era baggage.

There was just one huge problem: **Sketch was Mac-only.** Just like OmniGraffle.

If you worked at an agency or a tech startup where everyone had a MacBook Pro, fine. The moment you tried to collaborate with a product manager on a ThinkPad, or an engineering team running Windows or Linux, the whole workflow fell apart. You were right back to exporting PNGs, uploading files to Zeplin or InVision, syncing version control through Abstract, and emailing around Checkout_v4_FINAL_actually_final.sketch.

And that is the exact crack in the wall Figma walked through.

## Why Figma won (actually, it was ridiculously simple)

When Figma launched publicly in 2016, its pitch almost sounded too good to be true: a fast, browser-based design tool that worked on **Mac and Windows at the exact same time**.

More importantly, in the early days, **Figma was dead simple**. It genuinely felt like it was built by people who wanted to get out of a designer’s way and let them design.

You didn’t have to package files, sync folders, or install three companion plugins just to get feedback. You designed a screen, copied a URL, dropped it in Slack, and suddenly your fellow designers, developers, and product managers were right there in the file leaving comments in real time. No exports. No "which version are you looking at?" No OS gatekeeping. Just a link.

When remote work exploded in 2020, Figma’s multiplayer advantage turned from a nice-to-have into oxygen. It blew past Sketch in the annual [UX Tools Design Tools Survey](https://www.uxtools.co/survey/design-tools-awards/design-standard) and kept climbing until it wasn’t just the market leader. It was the market. By 2024, Figma commanded an absurd **82.3% UI design market share**, beating its nearest competitor by a **46-to-1 ratio** (and hitting 93.1% adoption among corporate designers).

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="UX Tools Design Standard Award showing Figma at 82.3% UI design market share" src="/images/writing/the-rise-and-fall-of-figma/02.jpg"></div><figcaption>UX Tools Design Standard Award showing Figma at 82.3% UI design market share and a 46:1 ratio over its nearest competitor</figcaption></figure>

In September 2022, Adobe offered **$20 billion** to acquire Figma. Even after antitrust regulators in the UK and EU killed the deal in December 2023 (leaving Figma with a $1 billion breakup fee), Figma looked untouchable.

So how did a tool that everyone loved start losing the room?

## The slow drift: From designer playground to front-end bureaucracy

Nobody wakes up one morning and decides to abandon a tool with 82% market share. The breakup happens slowly: death by a thousand feature releases that forget who actually opens the app every morning.

Somewhere along the way, Figma stopped feeling like a simple, fast canvas for exploring ideas and started feeling like an **engineering tool wearing a designer’s skin**.

Take **Auto Layout**. Look, I’ll be the first to admit Auto Layout is genuinely useful when you’re maintaining a mature design system. But ask yourself honestly: why did we suddenly have to engineer every single component like we were writing CSS flexbox by hand? You’d just want to sketch out three rough directions for a feature, and instead you’re three levels deep in nested frames, fighting hug-vs-fill constraints, padding variables, and component properties just to move an icon four pixels to the left.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Figma's Auto Layout panel" src="/images/writing/the-rise-and-fall-of-figma/03.jpg"></div></figure>

And it wasn’t just Auto Layout. Over a couple of years, Figma’s roadmap leaned harder and harder toward **engineers and enterprise handoff** instead of its core users, the designers:

- **Dev Mode & the Pricing Backlash (2024):** Figma launched Dev Mode as a free beta, got entire engineering organizations hooked on inspecting tokens and CSS snippets inside Figma, and then flipped the switch to a paid add-on, charging roughly **$12 to $35+ per seat per month** depending on the tier. For teams with four or five engineers per designer, software bills jumped 30-50% overnight. Finance pushed back, companies cut developer seats, and ironically, engineers went right back to asking designers for screenshots in Slack. That broke the exact open-link collaboration that made Figma famous in the first place.
- **UI3 & Feature Creep (Config 2024):** When Figma rolled out its big **UI3** redesign with floating panels and a bottom toolbar, long-time power users pushed back hard. Muscle memory broke, everyday actions took extra clicks, and the clean, unobtrusive canvas started feeling visually noisy and over-designed.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Figma's UI3 bottom toolbar" src="/images/writing/the-rise-and-fall-of-figma/04.jpg"></div></figure>

The vibe shifted. Instead of helping designers think visually and move fast, Figma started asking designers to act like unpaid front-end architects: maintaining spotless token taxonomies, strict Auto Layout hierarchies, and "Ready for Dev" pipelines. All while charging more for the privilege.

## Then AI arrived, and Figma couldn’t keep up

If over-engineering cracked Figma’s armor, generative AI blew the doors off.

Because Figma’s whole world was built around a vector canvas, its attempt to bolt AI onto that canvas always felt reactive, like watching a company sprint to prove to Wall Street that it wasn’t getting left behind.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="An original design file with Auto Layout next to Figma Make bringing the design to life" src="/images/writing/the-rise-and-fall-of-figma/05.jpg"></div><figcaption>Source: <a target="_blank" href="https://www.figma.com/blog/8-ways-to-build-with-figma-make/">Figma blog</a></figcaption></figure>

The stumbles were loud and public:

1. **The "Make Designs" Apple Weather Debacle (July 2024):** Days after unveiling its flagship generative UI tool at Config 2024, designers (most famously Not Boring Software CEO Andy Allen) discovered that prompting Figma to design a weather app spat out a layout nearly identical to Apple’s native iOS Weather app. As [The Guardian reported](https://www.theguardian.com/technology/article/2024/jul/03/figma-ai-app-creator-accused-of-ripping-off-apple-weather-app), Figma had to pull the feature offline, admit it rushed to hit the Config deadline, and later relaunch a heavily guardrailed version.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The Guardian headline about Figma pulling its Make Designs AI feature" src="/images/writing/the-rise-and-fall-of-figma/06.jpg"></div><figcaption>The Guardian headline from July 3, 2024 covering Figma pulling its Make Designs AI feature after it generated near-clones of Apple's Weather app</figcaption></figure>

2. **Config 2025’s Half-Baked Sprawl (Figma Make & Figma Sites):** Rather than nailing core designer pain points, Figma went wide, launching **Figma Make**, **Figma Sites**, **Figma Buzz**, and **Figma Draw** in an effort to fight Lovable, Webflow, Canva, and Illustrator all at once. The reception was rough. Designers trying **Figma Make** complained of "prompt babysitting": burning through AI credits fixing broken layouts and watching the tool ignore annotations or produce throwaway code. Meanwhile, accessibility specialist Adrian Roselli audited **Figma Sites** in his blunt May 2025 post, [Do Not Publish Your Designs on the Web with Figma Sites…](https://adrianroselli.com/2025/05/do-not-publish-your-designs-on-the-web-with-figma-sites.html), warning that its output failed WCAG standards across the board, lacked proper semantics and keyboard navigation, and created real litigation risk.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Adrian Roselli's post: Do Not Publish Your Designs on the Web with Figma Sites" src="/images/writing/the-rise-and-fall-of-figma/07.jpg"></div><figcaption>Source: <a target="_blank" href="https://adrianroselli.com/2025/05/do-not-publish-your-designs-on-the-web-with-figma-sites.html">adrianroselli.com</a></figcaption></figure>

3. **The Trust Erosion (Late 2025):** Adding fuel to the fire, Figma was hit with a proposed class-action lawsuit in late 2025 accusing the company of using customer files to train AI models without clear opt-in consent. Figma publicly denied the allegations, but they rattled agencies and enterprise teams working under strict NDAs.

The underlying problem wasn’t just one bad launch. It was simpler than that: **Figma’s AI just wasn’t up to standard.** While dedicated AI coding and prototyping tools were shipping leaps every few weeks, Figma’s native AI felt clunky, generic, and two steps behind the rest of the market.

## Designing in Claude (and skipping Figma altogether)

Here is where the story gets personal, and where the real threat to Figma lives.

For a decade, the reason we put up with vector mockups, Auto Layout boxes, and handoff specs was simple: **building the real thing in code was too slow.** Drawing pictures of software was cheaper than writing software.

In 2025 and 2026, that equation flipped upside down.

In April 2026, Anthropic rolled out **[Claude Design](https://claude.com/product/design)**, just three days after Anthropic’s Chief Product Officer, Mike Krieger, quietly stepped down from Figma’s board of directors. Figma’s stock immediately dropped more than 7% on the news. Claude Design let you describe an idea, feed in brand context, and spin up interactive prototypes, landing pages, and visual layouts conversationally.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Anthropic's Claude Design landing page" src="/images/writing/the-rise-and-fall-of-figma/08.jpg"></div><figcaption>Anthropic's Claude Design landing page: Design your idea with Claude</figcaption></figure>

And notice how fast the AI world moves compared to traditional SaaS: within months, Anthropic realized design shouldn’t even live in a separate silo. It folded Claude Design’s capabilities directly into the core Claude experience and announced the sunset of the standalone claude.ai/design site for December 2026.

Even bigger than any standalone "AI design app" is what happened with **Claude Code** and the **Model Context Protocol (MCP)**.

Today, you don’t have to draw a static picture of an app in Figma and pray an engineer translates your padding correctly. You can literally **design directly in Claude Code**, building live, clickable, responsive interfaces with real components, real states, and real data in minutes. And if your team still insists on having Figma files? Figma now has an official [Claude Code + Figma MCP server](https://help.figma.com/hc/en-us/articles/39888612464151-Claude-Code-and-Figma-Set-up-the-MCP-server) that lets Claude read your tokens, write straight to the canvas, and **send live web interfaces back into Figma as editable layers**.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Figma Help Center page for setting up the Figma MCP server with Claude Code" src="/images/writing/the-rise-and-fall-of-figma/09.jpg"></div><figcaption>Figma Learn Help Center documentation for setting up the Figma MCP server with Claude Code</figcaption></figure>

Read that sentence again, because it quietly says everything about Figma’s new place in the food chain: send live web interfaces to Figma.

Figma went from being **the starting line** where every product begins, to an optional **sync layer** you export into after you’ve already designed and built the thing in Claude.

And honestly? Here is the scariest metric Figma can’t put on an earnings slide: **I haven’t opened Figma in months.**

Think about that. Not because I migrated to Sketch. Not because Adobe resurrected XD. Not because I’m boycotting Figma out of spite. I just… stopped needing it. When I want to explore a layout, test an interaction, or iterate on a UI, opening Claude Code gives me something real, interactive, and shippable faster than I could wire up three Auto Layout variants in Figma.

And if one working designer quietly stops opening Figma for months, how many thousands of other designers, founders, and PMs are doing the exact same thing right now?

## Wall Street already sees the signs

If you want a visual summary of how dramatically the mood around Figma has shifted, just look at [its stock chart](https://stockanalysis.com/stocks/fig/).

After the Adobe deal fell apart, Figma went public on the New York Stock Exchange (NYSE: FIG) on July 31, 2025, pricing at **$33 a share**. First-day IPO euphoria sent it rocketing into the **$115-$142** range.

Fast-forward to late November 2026, and Figma’s stock is sitting at **$17.73**, down **84.65%** from its post-IPO highs. Its market cap is hovering around **$9.50 billion**, less than half of what Adobe was ready to pay four years ago.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Stock chart for Figma, Inc. (NYSE: FIG)" src="/images/writing/the-rise-and-fall-of-figma/10.jpg"></div><figcaption>Stock Analysis Max chart for Figma, Inc. (NYSE: FIG) showing an 84.65% decline from post-IPO highs to $17.73 and a $9.50B market cap as of November 27, 2026</figcaption></figure>

Here’s the fascinating nuance: Figma isn’t broke. It’s still bringing in **$1.40 billion** in trailing twelve-month revenue (growing over 44% year-over-year), though heavy AI spending and stock-based compensation have kept net income deeply in the red at **-$562.46 million**.

So why is the market pricing Figma like a company in trouble? Because investors are asking the exact same question designers are asking: **in a world where AI shrinks the gap between an idea and working code, who needs to buy hundreds of per-seat licenses for a vector drawing tool?**

## Is Figma dead? No, but it’s just no longer the future

Let’s be fair: Figma isn’t disappearing tomorrow. Enterprise design systems have massive gravity. Just like Photoshop stuck around long after Sketch took over (and Sketch still has loyal fans today), Figma will stay embedded in big corporations for years as a shared canvas, a design-system database, and a place for stakeholders to drop sticky notes.

Even at Config 2026, Figma kept swinging with features like native timeline animation (Figma Motion) and deeper agent tooling.

But "fall" in software rarely means a company shuts down overnight. It means losing **inevitability**.

Figma rose because it looked at a bloated, Mac-only, file-passing era of design and said: what if this were effortless, cross-platform, and built for how teams actually talk to each other?

It stumbled because it forgot that magic. It piled on engineering complexity, paywalled developer collaboration, shipped rushed AI features that felt half-baked, and got caught flat-footed when AI tools made designing directly in real, working code faster than pushing rectangles around a canvas.

We went from Fireworks to Photoshop, from Photoshop to Sketch, and from Sketch to Figma. Every time, the winner was the tool that stripped away friction and got designers closer to the real product.

Today, that tool isn't a fancier vector canvas. It's a conversation with an AI that builds the real thing.
