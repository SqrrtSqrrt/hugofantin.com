---
title: CargoSentinel
summary: Top 5 finalist at Telstra IoT Fest 2026. Detects GPS spoofing and tracker jamming on trucks by checking what the tracker reports against what the Telstra network sees.
tags: [Python, FastAPI, Threat modelling, IoT, Detection engineering]
featured: true
order: 1
repo: https://github.com/SqrrtSqrrt/cargo-sentinel
image: ../../assets/cargosentinel-architecture.svg
imageAlt: "CargoSentinel architecture: tracker reports and network events go through an integrity gate and a rules engine that compares GPS with the Telstra network, then an investigator and a dispatcher act on the alerts."
links:
  - label: Telstra IoT Fest 2026
    url: https://telstra.brightidea.com/TIF2026
---

## My part

CargoSentinel was a two-person project, and we split the work about evenly. I came up with the idea and started the project. I was also the only one of us who could travel to the final in Melbourne: I pitched it in the preliminary round, and once we were selected among the top 5 finalists, I pitched it again in front of the judges and all the other participants.

## The problem

Organised cargo theft rarely starts with a broken padlock. Thieves blind the tracker first. They either feed it a fake GPS signal, so the truck looks parked while it is being driven away, or they drown out its cellular signal with a cheap jammer. Fleet platforms only see what the tracker tells them, so a spoofed position looks normal and a jammed tracker looks like a truck in a dead zone. Dispatchers get flooded with "signal lost" alerts and learn to ignore them.

## The idea

A tracker can lie about its GPS. It can't lie about which cell towers it is talking to. CargoSentinel, our team's entry for Telstra IoT Fest 2026, checks every position report against the network's own view of the device. When the two disagree, or when a tracker goes dark where the network is working fine, it raises an alert. When the tracker goes dark inside a known outage, it stays quiet.

## How it works

- **Integrity first.** The phone number used for network checks comes from the server, not the report. Reports from another SIM, replayed or out-of-order reports, and (when enabled) reports without a valid per-truck HMAC signature are rejected.
- **Spoofing.** Each report earns points scaled to the network's accuracy (about 1 km in a city, 10 km in the bush). A lasting mismatch gives a medium "location uncertain" warning, then a high "GPS spoofing" alert. A single noisy reading does neither.
- **Jamming.** A tracker that drops off with no outage or coverage gap to explain it is a high alert. One that drops off inside an outage gets a deadline instead of an alert, and escalates if the deadline passes.
- **Investigation and action.** Medium and high alerts are investigated with an allow-listed set of API calls, then pushed to the dispatcher, with escalation if nobody acknowledges within five minutes.

## The security angle

The core of the project is a written threat model. Comparing GPS with the network doesn't prove the GPS is right: it bounds how far it can lie, and only while three conditions hold (the SIM is in the truck, the reports come from that SIM, the network can locate it). Every attack either stays inside that bound or breaks one of the conditions, so each one gets its own detection rule. The limits are written down too: a tracker moved to another vehicle can't be caught from the network alone, and in rural areas a lie under about 15 km raises a medium warning at most.

## Outcome

The simulator runs 18 attack scenarios and a noisy honest fleet to count false alarms, and the four demo scenarios (normal trip, spoofing, jamming, known outage) behave as expected. Our Telstra sandbox keys were never provisioned during the event, so the demo runs on mocks that follow the published API contracts. Moving to the real APIs should only need a configuration change.
