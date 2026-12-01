---
title: "Five reads I'd hand any engineer"
date: '2026-12-01'
---

People ask me what to read to get better at this job. These are the five I keep coming back to. They cover how computers actually behave under load, how data systems trade one guarantee for another, how distributed systems hold together, how to keep code easy to change, and what it takes to lead without managing.

## 1. Tidy First? by Kent Beck

A short book about the small structural changes that make code easier to work with, and when to make them: before a change, after it, later or not at all. It frames tidying as an economic decision about the cost of changing software.

## 2. Systems Performance, 2nd Edition by Brendan Gregg

A guide to how operating systems and hardware behave under load, covering CPUs, memory, file systems, disks and networks. It pairs analysis methods, such as the USE method, with the observability tools used to find where time actually goes.

## 3. Designing Data-Intensive Applications, 2nd Edition by Martin Kleppmann and Chris Riccomini

A tour of how data systems work underneath: storage engines, replication, partitioning, transactions, consistency, and batch and stream processing. It explains the trade-offs each design makes so you can reason about the tools you pick.

## 4. Distributed Systems, 4th Edition by Maarten van Steen and Andrew S. Tanenbaum

A textbook on the principles behind distributed systems, including architectures, communication, naming, coordination, consistency and replication, and fault tolerance. It gives the foundations that the systems in the previous book are built on.

## 5. StaffEng by Will Larson

A collection of guides and interviews about the Staff+ engineering role at [staffeng.com](https://staffeng.com). It covers the common shapes the role takes and what operating with influence beyond your own code looks like.

## Where to start

Early in your career, Tidy First? and Systems Performance pay off fastest. Once you own services, read DDIA and Distributed Systems. When your scope grows past your own code, read StaffEng.
