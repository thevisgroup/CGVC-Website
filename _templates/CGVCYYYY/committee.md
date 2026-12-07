---
layout: conference
year: CGVCYYYY
title: Committee
---

{% assign info = site.data[page.year].general_information %}

## Conference chair

{% include conference/people.html people=info.committee.conference_chair %}

## Organising committee

{% assign organizing_committee = site.data[page.year].organizing_committee %}
{% include conference/people.html people=organizing_committee %}

## Programme committee

{% assign programme_committee = site.data[page.year].programme_committee %}
{% include conference/people.html people=programme_committee empty="The programme committee will be announced soon." %}

## Steering committee

{% assign steering_committee = site.data[page.year].steering_committee %}
{% include conference/people.html people=steering_committee %}
