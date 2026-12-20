---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

[Google Scholar]({{ site.author.googlescholar }}) · [Ph.D. dissertation]({{ '/publication/2025-dissertation' | relative_url }}) · [Research software]({{ '/cv/#research-software' | relative_url }})

{% assign papers = site.publications | sort: "date" | reverse %}
{% assign years = papers | group_by_exp: "paper", "paper.date | date: '%Y'" %}
<nav class="archive-jumps" aria-label="Publications by year">
  {% for year in years %}<a href="#papers-{{ year.name }}">{{ year.name }}</a>{% endfor %}
</nav>

<div class="compact-archive publication-list">
{% for year in years %}
  <h2 id="papers-{{ year.name }}">{{ year.name }}</h2>
  {% for post in year.items %}
    <article class="archive__item">
      <h3 class="archive__item-title"><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
      {% if post.citation %}<p>{{ post.citation | split: ' (' | first | escape }}</p>{% endif %}
      <div class="archive-resources">
        <i>{{ post.venue | escape }}</i>
        {% if post.distinction %}<strong>{{ post.distinction | escape }}</strong>{% endif %}
        {% include paper-links.html work=post %}
        <details>
          <summary>Details</summary>
          {% assign thumbnail = post.thumbnail | default: post.figure %}
          {% if thumbnail %}<img class="publication-figure" loading="lazy" src="{{ thumbnail | relative_url }}" alt="{{ post.figure_alt | escape }}">{% endif %}
          {{ post.excerpt | markdownify }}
          {% if post.citation %}<p><strong>Citation</strong> · {{ post.citation }}</p>{% endif %}
        </details>
      </div>
    </article>
  {% endfor %}
{% endfor %}
</div>
