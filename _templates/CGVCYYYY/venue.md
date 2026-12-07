---
layout: conference
year: CGVCYYYY
title: Venue
---

{% assign info = site.data[page.year].general_information %}
{% if info.venue_image and info.venue_image != "" %}
<figure class="cv-figure"><img src="/assets/img/{{ page.year }}/{{ info.venue_image }}" alt="Conference venue"></figure>
{% endif %}

TODO: describe the venue.

## Address

TODO: venue address.
