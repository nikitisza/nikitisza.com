---
title: "AI Is Turning Designers Into Product Builders (Anthropic Research)"
summary: "Here’s how & why - my take"
date: "2026-11-29"
order: -3
---

## Intro

Anthropic just interviewed 58 companies about how they're actually using AI at work. Not the hype version. The messy, real version.

And there's one pattern in that research that separates the teams getting real value from everyone else.

It's not which tool they picked.

It's not how much they spend.

And honestly? It's something designers are weirdly well set up for. Let's get into it.

Want to watch it on YouTube instead of reading the article?

<figure style="padding-bottom:33.723653395784545%" class="w-richtext-align-normal w-richtext-figure-type-video"><div><iframe src="https://www.youtube.com/embed/WuWPOTnQzkQ" title="AI Is Turning Designers Into Product Builders (Anthropic Research)" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div></figure>

## The Anthropic research

Quick context first, because I want to be really clear: this is not my research.

It's a [report](https://assets.claude.com/0cb09418f04d09baf72922e53a3f17383ef838c9.pdf) called _Working with AI_ from Anthropic's economics team, written by Nathan Wilmers, Maxim Massenkoff and Peter McCrory. It came out on November 23rd. The link is in the description, and I genuinely recommend reading the whole thing.

Here's what they did. They ran 66 interviews across 58 US companies, all Anthropic customers in the middle of adopting AI. Executives, managers, individual contributors. Law firms, dentists, accountants, a trucking company, AI startups, and businesses that are a hundred years old.

**Two caveats:**

1 - It's qualitative research, and it's not a representative sample

2 - And most of the "value" they talk about is what people told them, not results from A/B tests. So think of this as patterns and stories, not hard stats

My plan: **walk you through what they found, then tell you what I think it means for us as designers.**

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="The summary section of Anthropic's Working with AI report, listing sources of AI value, impact on employment, bottlenecks, limits to top-down and bottom-up approaches, and reorganizing for AI" src="/images/writing/ai-is-turning-designers-into-product-builders/report-summary.jpg"></div><figcaption>Source: "Working with AI", Anthropic, Nov 2026</figcaption></figure>

## Where the value actually comes from

First finding. The researchers mapped nearly 300 AI use cases by how much value people said they got, and how much the organization had to change to get it.

The light-touch stuff, like quick data analysis or making a slide deck, fits into a company without changing anything. But people often rated those as fairly low value. The high-value uses tended to involve changing a process or a role.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Scatter chart from the report: high-value AI use cases involve organizational change. Self-reported value rises with the extent of organizational change, from changing your own habits to fully merging multiple roles" src="/images/writing/ai-is-turning-designers-into-product-builders/figure-1-value-and-organizational-change.jpg"></div></figure>

And one of their examples should make every designer sit up. A marketing manager who no longer designs individual documents. Instead, they edit the files that hold the brand guidelines the AI works from.

The other surprise: most of the value came from doing _more_, not from cutting costs. About half was AI speeding up or expanding existing work. The other half was better quality, or entirely new products and services. A dental practice added an after-hours AI answering service so midnight calls stopped going to voicemail. A commercial real estate team mocked up empty units with a prospective tenant's own branding.

**My take:** that marketing manager is doing design systems work. Our leverage is shifting from making the thing to defining the system that makes the thing. If you've ever been told design systems are "overhead," this is your counterargument.

## The jobs question

Okay, the question everyone actually wants answered. Is AI taking jobs?

According to the report, layoffs driven by AI were rare. People at five companies described pushing out employees who refused to adopt AI. Only two had seen automation fully eliminate a position. And ten companies said they'd hired _more_ because of AI, mostly in AI implementation and IT support.

But here's the part that matters. At two-thirds of the companies, people said they were hiring less because of AI. Some of that was shrinking teams by not backfilling roles. Most of it was simply never hiring the people they would have needed to grow. As one person summed it up, they may not be firing, but they're not hiring.

And the clearest cuts were to contractors, often offshore. Nine companies cut contracted developers, customer service, legal and back-office work. One company dropped its offshore design firm entirely, because AI was getting them better work, faster and cheaper.

The authors point out why those roles were hit first. They're built on modular tasks: self-contained pieces of work you can hand off separately.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Bar chart from the report showing types of AI value, including costs cut: reduced hiring 11%, lay-offs 2%, contractors cut 6%" src="/images/writing/ai-is-turning-designers-into-product-builders/types-of-ai-value-costs-cut.jpg"></div></figure>

**My take:** if your work arrives as a self-contained ticket, like "design these twelve screens," that's the most exposed shape of design work in this report. Not because design matters less. Because handoff-shaped work is exactly what got cut first. And "not hiring" usually lands hardest on junior roles.

## Two approaches when it comes to adopting AI

The report describes two common ways companies roll out AI. Both hit walls.

**Top-down automation.** Leadership picks a workflow and automates it. It can work, but the authors found these systems are often brittle. Tools bought from vendors went out of date as models improved. One law firm ended up with a pile of automations almost nobody used.

And there's a human problem. To build these systems well, you need the experts. Which means asking experts to build the thing that might replace them. One interviewee put it like this: _"If I'm open to this, I'm essentially building my own coffin."_

So people resist. One company expected its reviewers to double their output with AI, and many just didn't. The report also covers AI being used to monitor employees, which raised real worries about workplace surveillance.

**Bottom-up experimentation.** The other approach: hand out the tools and see what happens. This is where nontechnical experts shone. An accountant built an app to audit 401(k) payments, a process that used to take 80 hours.

But it tends to stay in pockets. That audit app had to go to an outside vendor and still wasn't in use months later. An equipment maker built translation into ten languages, then switched it off because nobody could answer the phone in those languages.

The bottlenecks they list are telling. Reviewing AI output swamps human attention. Adoption is uneven, so heavy users flood colleagues with AI-written material. And when one task speeds up, the tasks around it can't keep up.

**My take:** this is exactly where design prototyping lives right now. You can vibe-code a working prototype in an afternoon. Amazing. But if engineering, research and support can't absorb it, it's a cool demo, not a product. And design review is about to become a bottleneck too. If everyone can generate ten times the screens, who reviews them with real judgment?

## What the companies getting it right do

So here's that pattern from the top of the video. According to the interviews, the highest-value uses came from companies that actually reorganized around AI. The report describes three moves.

**One: broaden roles.** Instead of everyone owning one narrow slice, a person or small team owns a whole workflow. Fewer handoffs means less friction and fewer people who can block things. One manager described collapsing designer, product manager, engineer, QA and even infrastructure into a single role. Yes, designer is literally on that list.

<figure class="w-richtext-align-normal"><div><img loading="lazy" alt="Figure from the report: broadening roles with AI adoption. Separate jobs merge into one, for example product manager, designer, front-end, back-end and QA become one end-to-end builder" src="/images/writing/ai-is-turning-designers-into-product-builders/figure-5-broadening-roles.jpg"></div></figure>

**Two: move people toward the bottlenecks.** As AI takes on more of the production work, people shift to what it still can't do well. That's mostly interpersonal and strategic work: talking to customers, making decisions, getting buy-in, and taste. One CTO told the researchers Claude makes a poor product manager, so his PMs now focus on judging which features actually matter. Engineers described putting more time into user experience testing and requirements gathering.

**Three: build shared infrastructure.** That means giving people broad access to company data, plus a safe way for nontechnical people to build things without creating security or maintenance headaches.

One more detail I loved. A law firm realized junior lawyers no longer needed to write first drafts. But without writing, how do you learn what a good draft looks like? So juniors now sit with a senior attorney and mark up the AI's first draft together.

## My take: what this means for designers

Here's how I'm reading it as a design leader. Here’s what we, product (UX) designers, need to do:

- **Own an outcome, not an artifact.** If roles are broadening, the designers who do well will span research, product thinking, prototyping and quality. Don't wait for the ticket. Ask to own the problem.
- **Go where the bottleneck is.** Look at what the report says people are being moved toward: talking to customers, testing the experience, figuring out requirements, applying taste. That's our home turf. If we don't claim it, someone else on the team will.
- **Put your judgment into the system.** Remember that marketing manager editing brand guideline files? Guidelines, design systems, the instructions your AI tools read. That's where your taste comes in and it scales.
- **If you lead a team, protect how juniors learn.** That law firm's pairing model translates really well to design. Run crits on AI first drafts, together, so juniors still build an eye.

The authors of the research themselves say none of this guarantees against job loss. But they also note how differently companies are using the exact same technology. Which means employers have some say in how this goes. And I'd argue we do too.

**If you only read two parts,** read the sections on _role broadening and task reallocation._

Now I want to hear from you.

Has your role been getting broader lately, or are you getting more tightly scoped tickets?

Tell me in the comments.

**Research source**: "Working with AI" by Nathan Wilmers, Maxim Massenkoff and Peter McCrory, Anthropic (Nov 23, 2026). [https://www.anthropic.com/research/working-with-ai](https://www.anthropic.com/research/working-with-ai)

Commentary and opinions in this article & video are my own.
