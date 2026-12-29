---
title: "On Making Software Feel Intentional"
pubDate: 2024-11-12
description: "Why typography, defaults, latency, and interaction restraint are engineering decisions rather than finishing polish."
author: "Vishal Ramanand Sharma"
tag: "Craft"
order: 3
---

The most forgettable products are usually functional enough. They load, save data, respond to clicks, and satisfy the checklist that proves a team shipped something.

What they do not create is confidence.

## Where confidence actually comes from

Confidence is the quiet sense that a system has been thought through. It shows up in details that look small in isolation: whether a loading state shifts the layout, whether defaults match how people actually work, whether a destructive action has the right amount of friction, and whether an essay page loads cleanly without spinning up a background GPU loop.

While rebuilding this portfolio, an earlier prototype shipped roughly a megabyte of uncompressed WebGL JavaScript on the homepage just to render an atmospheric backdrop. It worked technically, but it made the reading experience worse on mobile and undermined the restraint the site was supposed to represent. Replacing it with static HTML, clean CSS lighting, and strict performance budgets fixed both the engineering and the feel.

## The counterargument

Teams under deadline pressure rightly warn against "polish theater" — spending days nudging pixels while core reliability or user workflows remain broken. That objection is real. Polish cannot rescue a broken data model.

The distinction is between decoration and structural clarity. Good defaults, legible hierarchy, and fast response times reduce cognitive load directly; they are part of software correctness, not an aesthetic layer painted on afterward.

## The takeaway

Treat interface restraint as an engineering constraint from day one. If a product wants to feel intelligent, it should first feel composed.
