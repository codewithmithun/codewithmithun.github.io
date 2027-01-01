const project=PROJECTS.find(item=>item.slug===document.body.dataset.project);
const root=document.getElementById('projectDetail');
if(!project){root.innerHTML='<section class="not-found"><h1>Project not found</h1><a href="../index.html">Return to all projects</a></section>';}
else{
const imagePath=src=>`../assets/${src}`;
const images=project.images.map((src,i)=>`<figure class="evidence-card"><a href="${imagePath(src)}" target="_blank" rel="noreferrer"><img src="${imagePath(src)}" alt="${project.name} evidence ${i+1}" loading="lazy"></a><figcaption>Original project evidence · CV documentation · Figure ${i+1}</figcaption></figure>`).join('');
root.innerHTML=`
<section class="detail-hero"><div class="eyebrow">PROJECT ${project.id} / 09 · ${project.category.toUpperCase()}</div><h1>${project.name}</h1><p class="lead">${project.summary}</p>
<div class="hero-tags">${project.stack.map(x=>`<span>${x}</span>`).join('')}</div>
<div class="hero-actions"><a class="primary-action" href="${project.source}" target="_blank" rel="noreferrer"><span>⌘</span> View Source Code <b>↗</b></a><span class="disabled-action" aria-disabled="true" title="A public live deployment is not listed for this project"><span>↗</span> View Live <small>Not deployed yet</small></span></div>
<div class="deployment-note">The source repository is available. A public live-demo URL has not been provided for this project, so this control is marked unavailable rather than linking to an unrelated page.</div></section>
<section class="detail-layout"><aside class="detail-index"><span>IN THIS CASE STUDY</span><a href="#overview">01 Overview</a><a href="#method">02 Method</a><a href="#evidence">03 Evidence</a><a href="#result">04 Result</a><a href="#limitations">05 Limitations</a><a href="#next">06 Next steps</a></aside>
<div class="detail-content">
<section class="detail-section" id="overview"><div class="section-label">01 / OVERVIEW</div><h2>Problem & objective</h2><p>${project.problem}</p><div class="overview-callout"><b>PROJECT FOCUS</b><span>${project.summary}</span></div></section>
<section class="detail-section" id="method"><div class="section-label">02 / METHOD</div><h2>Method & workflow</h2><p>${project.method}</p><h3>Technology used</h3><div class="stack-list">${project.stack.map(x=>`<span>${x}</span>`).join('')}</div></section>
<section class="detail-section" id="evidence"><div class="section-label">03 / PROJECT EVIDENCE</div><h2>Visual evidence</h2><p>${project.evidence}</p><div class="evidence-grid">${images}</div></section>
<section class="detail-section" id="result"><div class="section-label">04 / OBSERVATION</div><h2>Observed result</h2><div class="result-panel">${project.result}</div></section>
<section class="detail-section" id="limitations"><div class="section-label">05 / REFLECTION</div><h2>Limitations & honest assessment</h2><p>${project.limits}</p></section>
<section class="detail-section" id="next"><div class="section-label">06 / WHAT'S NEXT</div><h2>Next development steps</h2><p>${project.next}</p></section>
<div class="bottom-actions"><a class="primary-action" href="${project.source}" target="_blank" rel="noreferrer">View Source Code ↗</a><span class="disabled-action" aria-disabled="true">View Live · Not deployed yet</span></div><a class="back-projects" href="../index.html#projects">← Back to all nine projects</a>
</div></section>`;
}
