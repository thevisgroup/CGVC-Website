---
layout: conference
year: CGVC2027
title: Call for papers
---

{% assign info = site.data[page.year].general_information %}

{{ page.year | replace: "CGVC","CGVC " }}, hosted by {{ info.host_name }} on {{ info.dates_text }}, is the {{ info.conference_number }} annual computer graphics, visualisation and visual computing conference organised by the Eurographics UK Chapter.

Computer Graphics & Visual Computing (CGVC) brings together researchers and practitioners from across visual computing to share technical and theoretical advances. We welcome researchers and industry partners from the UK, Europe and beyond.

<!-- TODO: add any special topics for this year, e.g.
### This year we particularly welcome submissions on
- Topic one
- Topic two
-->

## Topics

We welcome submissions on topics including, but not limited to:

{: .cv-columns}
- Computer graphics
- Visualisation
- Computer vision
- Virtual and augmented reality
- Visual analytics
- Visual data science
- Computer animation
- Computer-based arts and entertainment
- Image processing
- Acquisition and reconstruction
- Graphics architectures and hardware acceleration
- Human-computer interaction, robotics and haptics
- Medical imaging
- Multimedia visualisation
- Computer games
- Rendering techniques
- Scientific visualisation and big data
- Information visualisation
- Geospatial visualisation
- Collaborative environments
- Mobile apps and interactive devices
- Modelling methods
- AI for graphics and visualisation

## What you can submit

| Type | Length | At the conference |
|---|---|---|
| Full paper | 4 to 8 pages plus references, describing completed research | Talk with questions |
| Short paper | Up to 4 pages, covering research, implementations or product development | Short talk with questions |
| Poster | Extended abstract of up to 2 pages plus 1 page of references | Poster and short teaser talk |

Submissions may be single- or double-blind: authors choose whether to anonymise their paper. Reviewers' identities are not revealed. Accepted papers are published in the Eurographics Digital Library. Talk lengths are given in the [presenter guidelines](presenter).

## Journal special issue

The authors of accepted full papers will be invited to submit an extended version of their work to a CGVC special issue of Elsevier's [*Computers & Graphics*](https://www.sciencedirect.com/journal/computers-and-graphics) journal.

## Dates

{% include conference/dates.html year=page.year %}

Read the [submission guidelines](submission) for templates and instructions.

{% include conference/submit-button.html year=page.year %}
