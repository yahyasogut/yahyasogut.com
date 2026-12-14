---
title: AI in Enterprise IT — Where to Start?
date: 2026-10-12
summary: Most AI initiatives start not with a tool but with picking the right problem. Five lessons from building ANKAGPT, our in-house GPT platform, from an IT manager's perspective.
tags: [AI, IT Management, Knowledge Management, Data Security]
---
When organisations start talking about AI, the first question is usually "Which tool should we buy?" Yet by the time that question is asked, some employees are already using AI tools, often moving company data into external services without realising it.

At Ankutsan we answered that need not with bans but with a platform the company owns: **ANKAGPT**, which runs on-premise and makes the company's knowledge available on a permission basis. Here are five lessons I learned along the way, for IT managers at the start of the same road.

## 1. Pick the problem first, then the tool

If AI starts as a technology looking for a problem, you get an impressive demo that nobody uses. The right starting point is work that is time-consuming, repetitive and measurable.

For us that work was clear: **finding the right information.** Procedures, instructions, technical documents and user guides were scattered across systems. Finding a procedure or learning how to use a system took longer than it should. Technology came second.

## 2. Think about data and security on day one

Which data goes to the model, where is it stored, who can access it? Answer these on day one, not later, because an AI project is really a **data project**.

Our decision was clear: company data does not leave the company. That is why ANKAGPT runs **on-premise**, with both model and data on company infrastructure. We designed the architecture around ISO 27001 information security requirements and our data security policies. Making this call up front made every later step easier, because "can we put this data here?" did not have to be argued again each time.

## 3. Permissions matter as much as knowledge

The biggest risk of a corporate assistant is telling everyone everything. A finance document should never surface as the answer to a question from someone on the shop floor.

So we built ANKAGPT to be **permission-aware**: users reach only the information they are authorised to see. What makes an assistant smart is not the size of the model but giving the right information to the right person. Citing sources is part of that trust: when users can see which document an answer is based on, they trust it.

## 4. Start small, learn fast

An AI project that covers the whole company from day one is likely to be a project that never ends. One area, one document set and a short pilot teach far more.

During the pilot, the most valuable input was the questions users asked. Which questions get good answers, where knowledge is missing, which documents are out of date: all of this only shows up through real use. That is why it matters to treat the platform not as a project but as a **living product**.

## 5. Go where your people are

A web interface may be enough for people at a desk. But someone working in production, in the field or on shift is not going to sit down at a computer and log in to a system.

So the next step for the same architecture is a **WhatsApp bot**: employees will reach procedures, IT support and company information through the channel they already use every day. The channel changes, the rules do not; the bot will follow the same permission and security rules as the web interface.

## Conclusion

> Technology accelerates; people set the direction.

AI isn't a project; it is a new working habit for the organisation. Success is not decided by the model you choose, but by picking the right problem, protecting the data, getting permissions right and continuing to improve by listening to users. Where we are with ANKAGPT today is not an end point but the start of that habit.
