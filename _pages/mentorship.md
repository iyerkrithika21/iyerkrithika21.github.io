---
layout: archive
title: "Mentorship"
permalink: /mentorship/
author_profile: true
---

I mentor students in medical image analysis at Children’s National Hospital. My mentoring began during my Ph.D. at the University of Utah, where I worked with junior researchers in the Elhabian Lab.

## Research mentees

{% for person in site.data.mentees %}
### {{ person.name | escape }} · {{ person.years }}

**Role** · {{ person.role | escape }}<br>
**Affiliation** · {{ person.institution | escape }}<br>
**Research** · {{ person.project }}

{% if person.next_position %}
**Next position** · {{ person.next_position | escape }}
{% endif %}

{% if person.publications %}
**Publication{% if person.publications.size > 1 %}s{% endif %}**
{% for paper in person.publications %}
- [{{ paper.title }}]({{ paper.url | relative_url }}){% if paper.venue %} — {{ paper.venue }}{% endif %}{% endfor %}
{% endif %}

{% if person.under_review %}
**Under review**
{% for paper in person.under_review %}
- [{{ paper.title }}]({{ paper.url | relative_url }}) — {{ paper.venue }}{% endfor %}
{% endif %}

{% endfor %}
