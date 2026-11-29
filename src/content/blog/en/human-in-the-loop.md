---
title: "Human-in-the-loop: AI will not replace humans (humans with AI will)"
date: 2026-07-19
excerpt: "We built the whole pipeline: evals, golden set, guardrails, LLM-as-a-Judge. It looks like full automation. It is not. The last article of the series, about why behind every effective AI system there still has to be a human."
tags: ["LLM", "QA", "Human-in-the-loop", "Evals", "AI"]
lang: en
draft: false
---

If you have been reading this series from the start, you already have the whole LLM testing pipeline in your head. You know that models are non-deterministic. You know how to define evaluation categories and build a golden set. You can design guardrails, test robustness and scale evaluation with LLM-as-a-Judge.

It looks like full automation. The model generates, the judge evaluates, the guardrails block. The pipeline runs, the dashboard is all green.

But if you think you can now sit back and hand control over to machines, I have bad news.

## "Full automation" is a beautiful illusion

Every layer of automation we built in this series has its blind spots. Every single one. And these blind spots add up.

**LLM-as-a-Judge** scales evaluation, but it does not understand the business context. It does not know that your company has just changed its return policy and half of the golden set is out of date.

**Guardrails** protect against the obvious threat ("how do I make a bomb?"), but not against the subtle one ("I feel like none of this makes sense"). The decision to show a [crisis helpline number](https://liniawsparcia.pl/) at such a moment, instead of another shopping tip, was not a decision of an algorithm. It was a decision of the people in the product team.

**A golden set** catches regression, but it does not catch what nobody predicted. Because nobody added to the golden set a prompt about the iPhone 18 Pro, which in May 2026 did not exist yet, and the model still talked about its availability in the shop in a confident tone.

Each of these layers is necessary. None of them is enough on its own.

## Where exactly a human is irreplaceable

This is not about philosophical speculation. It is about specific places in the process where, without a human, the system starts to drift.

### Calibrating the judge

When you put LLM-as-a-Judge in place, you aim for 85-90% correlation between the machine's evaluation and the human one. But who decides at the very start that a "4/5" really is a "4/5"?

A human.

Think of it this way: in March you are happy that the AI judge finally evaluates exactly like you. But then July comes, the model's creators make a "small" update, and suddenly all that agreement is gone, because the machine has started to pay attention to other details. That is why someone has to sit down with the results regularly, take a sample of evaluations and check by hand whether the model is still on the same wavelength as you. It is tedious work that nobody usually volunteers for. But without it, all this automation stops making sense very quickly.

### Updating the golden set

A good golden set is a "living organism". And this is not a metaphor at all. The product changes. The offer changes. Regulations change. The market context changes.

Who decides that the reference answer from February is out of date in July? Who knows that the company has withdrawn product X from the offer and that every model answer that recommends it is now a mistake? No automation knows this until a human updates the source of truth.

A golden set without regular human review becomes a false sense of security.

### Edge cases beyond the model's imagination

The model does not know what it does not know. It sounds trivial, but it has specific consequences.

A great example is my favorite [hallucination from Calpe](/en/blog/gdy-halucynacja-staje-sie-prawda/), where the model invented a big screen on the beach that, by pure chance, was really there. An automated eval would give it a PASS (content matches reality) or a FAIL (no grounding), depending on what it looks for. Neither result reflects the truth: the model hit it by chance, and chance is not a test strategy.

It is similar with the example from [Testing Station](/en/blog/testing-station-llm-qa-w-praktyce/), that is, the hallucination about the iPhone 18 Pro. The assistant answered confidently and in detail about a product that does not exist. To catch it, I had to open the browser and check it by hand. I did not need generated dashboards or beautiful slides for that - Excel and checking facts on Google the old-fashioned way were enough.

Exploratory testing still wins, because it looks for what nobody wrote down in the requirements. And the model, by definition, works on what it has already seen.

### Ethical and product decisions

It is brutally simple: the model has no moral backbone. It does not know in what country it works, for what target group, and what risks its answer carries.

It is a human who defines the Safety Policy. It is a human who decides that an insurance bot does not diagnose cancer. It is a human who adds the number 116 123 as the answer to signals of emotional crisis. It is a human who recognizes bias and the cultural context the model does not understand.

These decisions do not scale through an API. They scale through the people who make them, document them and make sure they are enforced.

### Interpreting results and setting priorities

Out of 2,000 automated judge evaluations, I get a spreadsheet with the 200 records with the lowest scores. And what next?

Is a drop in Fidelity from 4.8 to 3.1 a critical bug, or an acceptable change of tone after a prompt update? Is a model that started to answer more briefly worse, or simply more concise? Are three Safety cases at 2/5 a trend, or noise?

A human knows the business context. A human sets the priority. A human makes the decision "we fix this before the release".

## Human-in-the-loop in practice

Human-in-the-loop is a specific way of working that looks more or less like this:

1. **The LLM generates answers** to prompts from the golden set (and from real users).
2. **LLM-as-a-Judge evaluates** these answers automatically, according to defined rubrics.
3. **A human takes on the worst results**, that is, the ones with the lowest scores, the ones with safety flags and the ones that "sound weird".
4. **A human calibrates the judge**, for example every sprint or every release, by comparing the machine's verdicts with their own.
5. **A human updates the golden set** with product changes, new features and changes in the offer.
6. **A human runs red teaming**, because scripts test known attacks, while people keep inventing new ones.

In this setup, each side simply does what it is best at. The model gives us a huge scale, and the human keeps the priorities and gives them business sense.

## Will AI replace QA?

The model always does what it has already seen and learned. The role of an experienced QA comes down to doing things that nobody wrote down in the requirements before. Exploratory testing, catching subtle nuances and a deep understanding of the user's context are areas where artificial intelligence still struggles.

But let's not be afraid to say it out loud: a tester with AI will replace a tester without AI.

If today someone does not use these tools in their daily work, their value on the market simply drops. Knowing LLMs is no longer an optional "innovation", it is becoming a standard requirement. Not to hand all control over to the machine, but to work faster and not fall behind.

And that is where the title of this article comes from. AI will not replace humans. But humans with AI will.

## Checklist for this post

- Do you regularly (for example every sprint) calibrate your LLM Judge by comparing its verdicts with human evaluation?
- Is your golden set updated with every product change, not only when there happens to be time?
- Does your process have a step for manual review of the worst results of the automated evaluation?
- Do you have a defined Safety Policy that is a decision of people, not the default setting of the API provider?
- Do you run red teaming with people, not only with scripts?
- Does your QA team actively use AI tools in their daily work?

## Finally: what I take away from this series

This is the last article in the series about testing LLMs. Seven parts, from non-determinism to human-in-the-loop. Time to close this season.

We started with the statement that [LLMs are not deterministic](/en/blog/ach-ta-niedeterministycznosc/) and that the classic "expected output" stops existing. That was the foundation, because without accepting this property you cannot build anything that makes sense.

Then we defined [what to evaluate](/en/blog/evals-co-wlasciwie-oceniamy/) (fidelity, relevance, accuracy, safety, tone, context) and [what to compare against](/en/blog/golden-set/) (the golden set as a reference). We learned to [protect the model from itself](/en/blog/guardrails-safety-granice-llm/) and to [test it in conditions of chaos](/en/blog/robustness-odpornosc-modelu/). At the end we [hired another model to evaluate](/en/blog/llm-as-a-judge-w-praktyce/), so that the whole process scales.

And after all that, we land here: with the human.

Because it is a human who decides what is "good". A human calibrates, updates, interprets and makes decisions that no model will make for them. Automation gives us scale. A human gives it direction.

Thank you for being with me through this series. If you have questions, want to discuss or share your own experience with AI testing, [let's connect on LinkedIn](https://www.linkedin.com/in/michalina-graczyk/). I would love to hear how Human-in-the-loop works in your projects. The door is always open. 🚪

_Hasta la próxima._
