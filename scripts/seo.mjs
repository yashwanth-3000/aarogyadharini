import { localePrefix, questionKeys } from './home.mjs';

const safe=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function seoTags(site,issues,copy,locale,path) {
  if(!site.url || path==='/404.html') return '';
  const prefix=localePrefix(locale);
  const url=site.url+prefix+path;
  const name=locale==='te'?site.title:'Aarogyadarshini';
  const org={'@type':'Organization','@id':site.url+'/#publisher',name:'Aarogyadarshini',url:site.url,logo:{'@type':'ImageObject',url:site.url+'/assets/logo.svg'},sameAs:(site.youtube || []).filter(channel=>channel.entity==='publisher').map(channel=>channel.url)};
  const person={'@type':'Person','@id':site.url+'/#editor',name:site.authorEnglish,alternateName:site.author,sameAs:(site.youtube || []).filter(channel=>channel.entity==='editor').map(channel=>channel.url)};
  const periodical={'@type':'Periodical','@id':site.url+'/#magazine',name:'Aarogyadarshini',alternateName:site.title,inLanguage:'te',publisher:{'@id':org['@id']},editor:{'@id':person['@id']}};
  const issueData=issue=>({'@type':'PublicationIssue',name:locale==='te'?issue.title:issue.titleEnglish,datePublished:issue.published,issueNumber:issue.issue,inLanguage:'te',url:site.url+prefix+`/issues/${issue.slug}/`,image:site.url+issue.cover,isAccessibleForFree:true,editor:{'@id':person['@id']},publisher:{'@id':org['@id']},isPartOf:{'@type':'PublicationVolume',volumeNumber:issue.volume,isPartOf:{'@id':periodical['@id']}},encoding:{'@type':'MediaObject',encodingFormat:'application/pdf',contentUrl:site.url+`/issues/${issue.slug}/original.pdf`}});
  const website={'@type':'WebSite','@id':site.url+'/#website',name:'Aarogyadarshini',url:site.url,inLanguage:['en','te'],publisher:{'@id':org['@id']}};
  const active=issues.find(issue=>path===`/issues/${issue.slug}/`);
  const page={'@type':path==='/'?'CollectionPage':'WebPage','@id':url+'#page',url,name:path==='/'?copy.pageTitle[locale]:(active?(locale==='te'?active.title:active.titleEnglish):name),inLanguage:locale,isPartOf:{'@id':website['@id']},about:{'@id':periodical['@id']},mainEntity:active?issueData(active):{'@type':'ItemList',numberOfItems:issues.length,itemListElement:issues.map((issue,index)=>({'@type':'ListItem',position:index+1,item:issueData(issue)}))}};
  const graph=[org,person,periodical,website,page];
  const article=active?`<meta property="article:published_time" content="${active.published}">`:'';
  if(path==='/') graph.push({'@type':'FAQPage','@id':url+'#questions',mainEntity:questionKeys.map(key=>({'@type':'Question',name:copy['faq'+key+'Q'][locale],acceptedAnswer:{'@type':'Answer',text:copy['faq'+key+'A'][locale]}}))});
  return `${article}<meta property="og:url" content="${esc(url)}"><meta property="og:site_name" content="${esc(name)}"><meta property="og:locale" content="${locale==='te'?'te_IN':'en_IN'}"><meta name="twitter:card" content="summary_large_image"><link rel="alternate" hreflang="x-default" href="${esc(site.url+path)}"><script type="application/ld+json">${safe({'@context':'https://schema.org','@graph':graph})}</script>`;
}
