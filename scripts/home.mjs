// Reference-led bookstore layout, using only the supplied publication assets.
export function homePage({head,site,latest,issues,brand,mark,arrow,href,image,esc,card,footer,toast}) {
  const previous=issues[1] || latest;
  const topicCard=(topic,position)=>{
    if(!topic) return `<a class="fan-card ${position}" href="${href(previous)}">${image(previous)}</a>`;
    return `<a class="fan-card ${position}" href="${href(latest)}?page=${topic.page}"><img src="/issues/${latest.slug}/pages/${topic.page}.webp" alt="${esc(topic.title)}" width="1545" height="2000" loading="lazy" decoding="async" fetchpriority="low"></a>`;
  };
  return `${head('ఆరోగ్యం కోసం. అందరి కోసం.',site.description)}<body class="catalogue-page">
<a class="skip" href="#main">విషయానికి వెళ్లండి</a>
<div class="masthead"><header class="header wrap">${brand}<nav aria-label="ప్రధాన నావిగేషన్"><a href="#library">సంచికలు</a><a href="#about">మా గురించి</a><a href="#journey">మా ప్రయాణం</a></nav><a class="header-cta" href="${href(latest)}">తాజా సంచిక ${arrow}</a></header></div>
<main id="main" class="page-grid">
<section class="hero" aria-labelledby="hero-title"><div class="wrap">
  <div class="hero-copy"><h1 id="hero-title">మీ <em>ఆరోగ్య నేస్తం.</em><br>ప్రతి పక్షం మీ కోసం.</h1><p class="hero-description">ఆరోగ్యం, జీవనశైలి, సమాజం గురించి మన తెలుగులో.<br>ప్రతి సంచిక ఉచితం. నమోదు అవసరం లేదు.</p><a class="hero-read" href="${href(latest)}"><span aria-hidden="true"></span>తాజా సంచిక చదవండి</a></div>
  <div class="hero-fan" role="group" aria-label="తాజా సంచికలు, ముఖ్యమైన వ్యాసాలు">
    ${topicCard(latest.topics[1],'fan-outer-left')}
    <a class="fan-card fan-inner-left" href="${href(previous)}">${image(previous)}</a>
    <a class="fan-card fan-center" href="${href(latest)}">${image(latest,'featured-cover',true)}</a>
    ${topicCard(latest.topics[0],'fan-inner-right')}
    ${topicCard(latest.topics.at(-1),'fan-outer-right')}
  </div>
</div></section>
<section class="library wrap" id="library"><div class="section-heading"><div><h2>చదవడానికి కొత్తవి</h2><p>మీకు నచ్చిన సంచికను ఎంచుకోండి.</p></div><a class="text-link" href="${href(latest)}">తాజా సంచిక చదవండి ${arrow}</a></div>
<div class="library-toolbar"><div class="filters" role="group" aria-label="సంచికలను వడపోయండి"><button type="button" data-filter="all" class="active" aria-pressed="true">అన్ని సంచికలు <span>${issues.length}</span></button><button type="button" data-filter="saved" aria-pressed="false">దాచుకున్నవి</button></div><label class="sort-label"><span class="sr-only">సంచికల క్రమం</span><select id="issue-sort"><option value="newest">కొత్తవి ముందు</option><option value="oldest">పాతవి ముందు</option></select></label></div>
<p id="results-status" class="sr-only" role="status" aria-live="polite"></p><div class="book-grid">${issues.map(card).join('')}<aside class="next-issue"><span class="next-calendar" aria-hidden="true"><span>15</span></span><h3>మంచి పఠనం.<br>ప్రతి పక్షం.</h3><p>మరో కొత్త సంచికతో మళ్లీ కలుద్దాం. అప్పటివరకు మీకు నచ్చిన సంచికను చదవండి.</p><a class="text-link" href="/feed.xml">RSS ద్వారా అనుసరించండి ${arrow}</a></aside></div>
<div id="empty-state" class="empty-state" hidden><h3>ఇక్కడ ఇంకా సంచికలు లేవు.</h3><p>బుక్‌మార్క్ గుర్తుతో మీకు నచ్చిన సంచికలను ఇక్కడ దాచుకోండి.</p><button class="button secondary" type="button" id="reset-filters">అన్ని సంచికలు చూడండి</button></div><noscript><p>అన్ని సంచికలు పైన ఉన్నాయి. బుక్‌మార్క్‌లకు JavaScript అవసరం.</p></noscript>
</section>
<section class="editor-band" id="about"><div class="wrap editor-layout"><div class="editor-portrait"><img src="/assets/editor-anniversary.webp" alt="డా. పావుశెట్టి శ్రీధర్" width="680" height="1020" loading="lazy"></div><div class="editor-statement"><h2>చదువుతూ ఉండండి.<br>తెలుసుకుంటూ ఉండండి.</h2><p>ఆరోగ్య, సామాజిక విషయాలను తెలుగు పాఠకులకు చేరువ చేసే పక్షపత్రిక — ఆరోగ్యదర్శిని.</p><a class="text-link" href="/assets/editor-anniversary.webp" target="_blank" rel="noopener">సంపాదకుల సందేశం ${arrow}</a></div><div class="editor-credit"><span class="editor-years">12</span><p>సంవత్సరాల పత్రికా ప్రయాణం</p><div class="editor-name">${esc(site.author)}<small>సంపాదకులు & ప్రచురణకర్త</small></div></div></div></section>
<section class="inside-section wrap" id="topics"><div class="inside-heading"><h2>ఈ సంచికలో</h2><p>మీకు ఆసక్తి ఉన్న అంశంతో మొదలుపెట్టండి.</p><div class="topic-chips">${latest.topics.map(t=>`<a href="${href(latest)}?page=${t.page}">${esc(t.title)}</a>`).join('')}</div><a class="text-link" href="${href(latest)}">పూర్తి సంచిక చదవండి ${arrow}</a></div><div class="topic-list">${latest.topics.map(t=>`<a href="${href(latest)}?page=${t.page}" class="topic-row"><h3>${esc(t.title)}</h3><span class="topic-page">పేజీ ${t.page}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></section>
<section class="journey wrap" id="journey"><div><h2>మా పేజీల వెనుక<br>ఎన్నో జ్ఞాపకాలు.</h2><p>వార్షికోత్సవ సంచికల ఆవిష్కరణలు, పాఠకులు, మిత్రులతో ఆరోగ్యదర్శిని ప్రయాణం — 2015 నుంచి 2026 వరకు.</p><a class="text-link" href="/assets/anniversary-history.webp" target="_blank" rel="noopener">పూర్తి చిత్రాన్ని చూడండి ${arrow}</a></div><a class="history-image" href="/assets/anniversary-history.webp" target="_blank" rel="noopener" aria-label="2015–2026 ఆరోగ్యదర్శిని వార్షికోత్సవాల చిత్రం తెరవండి"><img src="/assets/anniversary-history.webp" alt="2015 నుంచి 2026 వరకు ఆరోగ్యదర్శిని వార్షికోత్సవ సంచికల ఆవిష్కరణల ఛాయాచిత్రాలు" width="1000" height="1390" loading="lazy"></a></section>
</main>${footer}${toast}</body></html>`;
}
