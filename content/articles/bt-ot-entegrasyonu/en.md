---
title: Connecting Production to ERP — 4 Lessons in IT/OT Integration
date: 2026-09-18
summary: Making line automation talk to the ERP looks like a technical job; the real challenges are data ownership, security and a shared language between teams. Four lessons from rolling out SAP S/4HANA, MII and PCO across all our plants.
tags: [ERP, Automation, SAP S/4HANA, SAP MII, OT Security]
---
Integrating production systems with the ERP means joining two worlds. On one side, automation that runs in milliseconds and speaks the machine's language; on the other, an ERP that thinks in production orders, inventory and cost.

At Ankutsan we connected these two worlds in every plant through SAP S/4HANA, SAP MII and PCO, using Modbus communication. Machine counters, process parameters and energy data now flow into the ERP straight from the shop floor instead of being keyed in by hand. The hardest parts of the journey were not the technical ones. The four lessons below are what I would apply from day one if I started again.

## 1. Write a shared data dictionary first

What does "batch" mean on the floor, and what does it mean in the ERP? For an operator, "downtime" may be the moment the machine stops; for planning, it may be the time an order makes no progress. If two teams read the same word differently, the integration can be technically flawless and still wrong for the business.

So the first deliverable was a **shared data dictionary**: each data point's name, unit, source, when it is produced and what it maps to in the ERP. We mapped every machine to its work center in S/4HANA, and the same data carries the same name and unit in every plant.

This dictionary is not a document you write once and forget. Whenever a new machine or measurement is added, it is the first thing to update.

## 2. Separate the OT network from IT

Integration must not mean exposing the production network to the internet or the office network. A PLC on the shop floor should never sit on the same network as an office laptop.

Our approach was a **layered network**: field devices stay on their own network, and data moves up only through a defined gateway layer, PCO. In that layer it is clear from the start who can reach what and in which direction data may flow. Wherever possible, data flows **one way**: from the floor to the ERP.

This separation can look like an obstacle that slows integration down. But it is exactly what stops ransomware jumping from the office to the production line.

## 3. Move the data that drives decisions, not everything

A machine can produce dozens of signals per second. Not all of them belong in the ERP. Turning the ERP into a data dump slows the system down and produces tables nobody looks at.

The question we asked was: **"Which decision will this data change?"** A production confirmation affects inventory and cost, so it goes to the ERP. Downtime duration and reason affect efficiency decisions, so they go. Energy consumption affects unit cost, so it goes. But every per-second temperature reading of a motor belongs to monitoring and maintenance systems, not the ERP.

SAP MII plays a key role here: it turns raw machine data into **business events**. The ERP does not receive "the counter reached 15,230"; it receives "500 units confirmed for this production order".

## 4. Design the failure path up front

Integration is easy while everything works. The real question is what happens when something breaks. If the network drops, the ERP is in maintenance, or a machine sends a bad value, what happens to the data?

These answers cannot be bolted on later; they belong in the architecture from day one:

- **Buffering:** when the connection drops, no data should be lost; it waits in the middle layer and is forwarded in order once the link is back.
- **Retries:** a failed transfer should retry automatically, without writing the same data twice.
- **Alerts:** a communication error or an inconsistent value should reach the right team without waiting for someone to notice.
- **Time synchronisation:** the floor and the ERP must share one clock, or events land on the wrong shift and the wrong order.

## Where are we today?

The architecture built on these four principles now runs live in every plant. The PCO and MII setup built for one plant was rolled out to the others as a template, so each new plant started from a ready standard rather than from scratch.

> Data is created once on the shop floor and never keyed in again.

The biggest gain, before any number, was **trust**. Production, planning and finance now look at the same data and reach the same conclusion. The next steps, MES, predictive maintenance and AI-driven analytics, will be built on this reliable data foundation.
