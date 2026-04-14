/* ═══════════════════════════════════════════
   VAULT KNOWLEDGE BASE — App Logic
   localStorage-based personal wiki
   ═══════════════════════════════════════════ */
const STORE_KEY = 'vault_docs';
const TAG_COLORS = ['#c9a84c','#5b9bd5','#6bc96b','#c94c4c','#9b7bd4','#d4975b','#5bc9b4','#d45b8e'];
function loadDocs(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||[]}catch{return[]}}
function saveDocs(){localStorage.setItem(STORE_KEY,JSON.stringify(docs))}
let docs=loadDocs(),currentDoc=null,currentView='all',currentFolder=null,listMode='card';
if(!docs.length){const n=Date.now();docs=[{id:genId(),icon:'🎨',title:'场景概念原画参考',content:'<h2>暮光城堡</h2><p>参考了 <a href="https://www.artstation.com" target="_blank">ArtStation</a> 上的几位艺术家。</p><blockquote>核心风格：哥特式 + 自然光影融合，暖色调黄昏氛围。</blockquote><h2>雾之森林</h2><p>以宫崎骏《幽灵公主》中的森林为基础。</p><h3>色彩参考</h3><ul><li>主色调：深翠绿 #1a4a2e</li><li>辅助色：薄雾蓝 #8ab4c9</li><li>点缀色：金色光斑 #d4a84c</li></ul>',tags:['原画','参考'],folder:'design',starred:true,created:n-432e6,updated:n-36e5},{id:genId(),icon:'📋',title:'项目进度跟踪',content:'<h2>第一阶段：概念设计</h2><p>已完成 8/10 场景。</p><ul><li>最终 Boss 战场景</li><li>片尾过场动画背景</li></ul><h2>第二阶段：3D 建模</h2><p>计划下周启动。</p>',tags:['项目','进度'],folder:'work',starred:false,created:n-864e6,updated:n-172800000},{id:genId(),icon:'📝',title:'Ghost of Yōtei 美术分析',content:'<h2>画面风格</h2><p>延续了 <a href="https://en.wikipedia.org/wiki/Ghost_of_Tsushima" target="_blank">Ghost of Tsushima</a> 的和风美学。</p><h3>关键特征</h3><ul><li>大量使用体积雾和粒子效果</li><li>色彩饱和度适中，偏冷色调</li><li>光影运用极为精细</li></ul><div class="callout"><span class="callout-icon">💡</span><div class="callout-content">特别注意雪地反射光和角色阴影的处理方式。</div></div>',tags:['游戏','美术分析'],folder:'research',starred:true,created:n-604800000,updated:n-86400000},{id:genId(),icon:'🎯',title:'配色理论笔记',content:'<h2>基础色彩理论</h2><p>色相环、互补色、类似色。</p><h3>实用工具</h3><ul><li><a href="https://coolors.co" target="_blank">Coolors</a> — 快速配色生成器</li><li><a href="https://color.adobe.com" target="_blank">Adobe Color</a></li></ul><h2>游戏场景配色原则</h2><p>主色调决定氛围，辅助色引导视线，点缀色标记互动元素。</p>',tags:['笔记','设计'],folder:'research',starred:false,created:n-1209600000,updated:n-259200000},{id:genId(),icon:'🔧',title:'常用工具和资源',content:'<h2>设计工具</h2><ul><li><a href="https://www.figma.com" target="_blank">Figma</a></li><li><a href="https://procreate.com" target="_blank">Procreate</a></li></ul><h2>素材库</h2><ul><li><a href="https://unsplash.com" target="_blank">Unsplash</a></li><li><a href="https://www.textures.com" target="_blank">Textures.com</a></li></ul><h2>学习资源</h2><ul><li><a href="https://www.youtube.com/@FZDSCHOOL" target="_blank">FZD School</a></li></ul>',tags:['工具','资源'],folder:'research',starred:true,created:n-1728000000,updated:n-345600000},{id:genId(),icon:'💡',title:'灵感碎片',content:'<p>随手记录的灵感和想法。</p><ul><li>水下废墟城市 — 光线透过水面折射</li><li>沙漠中的巨型机械残骸</li><li>云端浮空岛 — 瀑布从边缘落下</li><li>被藤蔓吞噬的现代城市</li></ul><hr><p><em>"好的设计是解决问题，好的艺术是提出问题。"</em></p>',tags:['灵感'],folder:null,starred:false,created:n-86400000,updated:n-7200000},...generateDmbjDocs()];saveDocs()}
const FOLDERS=[{id:'design',name:'设计素材',icon:'🎨'},{id:'work',name:'项目文档',icon:'📋'},{id:'research',name:'研究笔记',icon:'📚'},{id:'dmbj',name:'盗墓笔记·场景参考',icon:'⚱️'}];
const DOC_ICONS=['📄','📝','📋','📕','📗','📘','📙','📓','📒','🗒️','💡','🎯','🔧','🎨','🎬','🎵','💻','🌐','⭐','❤️','🔥','✨','🎉','🚀','💎','🌸','🍃','🌙'];

// Generate DMBJ docs from dmbj-data.js if available
function generateDmbjDocs(){
  if(typeof DMBJ_SCENES==='undefined'||typeof DMBJ_CATEGORIES==='undefined')return[];
  const catDocs={};
  DMBJ_CATEGORIES.forEach(c=>{catDocs[c.id]={cat:c,items:[]}});
  DMBJ_SCENES.forEach(s=>{if(catDocs[s.cat])catDocs[s.cat].items.push(s)});
  const result=[];
  const now=Date.now();
  Object.values(catDocs).forEach((group,gi)=>{
    const cat=group.cat;
    const items=group.items;
    if(!items.length)return;
    // Build rich HTML content with image gallery
    let html=`<h2>${cat.icon} ${cat.name}</h2><p>${cat.desc}</p><p>共 ${items.length} 张参考图</p><hr>`;
    items.forEach((item,i)=>{
      html+=`<h3>${item.title}</h3>`;
      html+=`<p>${item.desc}</p>`;
      html+=`<p><img src="${item.img}" alt="${item.title}" style="width:100%;max-width:680px;border-radius:8px;margin:8px 0" loading="lazy"></p>`;
      html+=`<p style="font-size:12px;color:#6b6a6a">标签：${item.tags.join(' · ')}</p>`;
      if(i<items.length-1)html+=`<hr>`;
    });
    result.push({
      id:'dmbj_'+cat.id,icon:cat.icon,title:'盗墓笔记·'+cat.name,
      content:html,tags:['盗墓笔记',cat.name],folder:'dmbj',starred:false,
      created:now-86400000*(8-gi),updated:now-3600000*(gi+1)
    });
  });
  // Also create a master index doc
  let indexHtml='<h2>盗墓笔记 — 场景概念参考合集</h2>';
  indexHtml+='<p>共收录 <strong>'+DMBJ_SCENES.length+'</strong> 张场景概念参考图，按 <strong>'+DMBJ_CATEGORIES.length+'</strong> 个场景类型分类整理。</p>';
  indexHtml+='<blockquote>基于南派三叔《盗墓笔记》系列小说中的经典场景，搜集整理适合游戏/影视场景概念设计的参考素材。</blockquote>';
  indexHtml+='<h3>分类目录</h3><ul>';
  DMBJ_CATEGORIES.forEach(c=>{
    const count=DMBJ_SCENES.filter(s=>s.cat===c.id).length;
    indexHtml+=`<li><strong>${c.icon} ${c.name}</strong> — ${count} 张 — ${c.desc}</li>`;
  });
  indexHtml+='</ul>';
  indexHtml+='<h3>预览</h3>';
  // Show one image per category
  DMBJ_CATEGORIES.forEach(c=>{
    const first=DMBJ_SCENES.find(s=>s.cat===c.id);
    if(first)indexHtml+=`<p><strong>${c.icon} ${c.name}</strong></p><p><img src="${first.img}" alt="${first.title}" style="width:100%;max-width:680px;border-radius:8px;margin:4px 0" loading="lazy"></p>`;
  });
  result.unshift({
    id:'dmbj_index',icon:'⚱️',title:'盗墓笔记·场景参考总览',
    content:indexHtml,tags:['盗墓笔记','总览'],folder:'dmbj',starred:true,
    created:now-86400000*10,updated:now
  });
  return result;
}
function genId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function fmtDate(ts){const d=new Date(ts),now=new Date(),h=(now-d)/36e5;if(h<1)return`${Math.floor(h*60)} 分钟前`;if(h<24)return`${Math.floor(h)} 小时前`;const dd=Math.floor(h/24);if(dd===1)return'昨天';if(dd<7)return`${dd} 天前`;return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function excerpt(html,max=80){const t=document.createElement('div');t.innerHTML=html;const s=t.textContent||'';return s.length>max?s.slice(0,max)+'…':s}
function wordCount(html){const t=document.createElement('div');t.innerHTML=html;return(t.textContent||'').replace(/\s/g,'').length}
function getTagColor(tag){let h=0;for(let i=0;i<tag.length;i++)h=tag.charCodeAt(i)+((h<<5)-h);return TAG_COLORS[Math.abs(h)%TAG_COLORS.length]}
function allTags(){const s=new Set();docs.forEach(d=>(d.tags||[]).forEach(t=>s.add(t)));return[...s]}

// ═══ INIT ═══
document.addEventListener('DOMContentLoaded',()=>{renderSidebar();renderDocList();bindEvents()});

// ═══ SIDEBAR ═══
function renderSidebar(){renderDocTree();renderTagList();document.getElementById('totalCount').textContent=docs.filter(d=>!d.deleted).length;document.querySelector('.storage-text').textContent=`${docs.filter(d=>!d.deleted).length} 篇文档 · ${(JSON.stringify(docs).length/1024).toFixed(1)} KB`}
function renderDocTree(){const tree=document.getElementById('docTree'),ungrouped=docs.filter(d=>!d.folder&&!d.deleted);tree.innerHTML=FOLDERS.map(f=>{const ch=docs.filter(d=>d.folder===f.id&&!d.deleted),isOpen=currentFolder===f.id;return`<div class="tree-group ${isOpen?'open':''}"><div class="tree-group-header" onclick="toggleFolder('${f.id}')"><span class="tree-toggle">▸</span><span>${f.icon}</span><span class="tree-group-name">${f.name}</span><span class="tree-group-count">${ch.length}</span></div><div class="tree-children">${ch.map(d=>`<div class="tree-doc ${currentDoc&&currentDoc.id===d.id?'active':''}" onclick="openDoc('${d.id}')"><span class="tree-doc-icon">${d.icon||'📄'}</span><span class="tree-doc-name">${d.title||'无标题'}</span></div>`).join('')}</div></div>`}).join('')+ungrouped.map(d=>`<div class="tree-doc ${currentDoc&&currentDoc.id===d.id?'active':''}" onclick="openDoc('${d.id}')"><span class="tree-doc-icon">${d.icon||'📄'}</span><span class="tree-doc-name">${d.title||'无标题'}</span></div>`).join('')}
function renderTagList(){const list=document.getElementById('tagList'),tags=allTags();list.innerHTML=tags.map(t=>{const c=getTagColor(t);return`<span class="tag-pill" style="background:${c}22;color:${c}" onclick="filterByTag('${t}')">${t}</span>`}).join('')}
function toggleFolder(id){currentFolder=currentFolder===id?null:id;renderDocTree()}
function filterByTag(tag){currentView='tag:'+tag;updateNavActive();renderDocList()}
function updateNavActive(){document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));const v=currentView.startsWith('tag:')?null:currentView;if(v){const el=document.querySelector(`.nav-item[data-view="${v}"]`);if(el)el.classList.add('active')}}

// ═══ DOC LIST ═══
function getFilteredDocs(){let r=docs.filter(d=>!d.deleted);if(currentView==='starred')r=r.filter(d=>d.starred);if(currentView==='trash')r=docs.filter(d=>d.deleted);if(currentView.startsWith('tag:')){const tag=currentView.slice(4);r=r.filter(d=>(d.tags||[]).includes(tag))}const q=(document.getElementById('sidebarSearch')?.value||'').toLowerCase();if(q)r=r.filter(d=>(d.title||'').toLowerCase().includes(q)||excerpt(d.content||'',200).toLowerCase().includes(q)||(d.tags||[]).some(t=>t.toLowerCase().includes(q)));const sort=document.getElementById('sortSelect')?.value||'updated';r.sort((a,b)=>sort==='updated'?b.updated-a.updated:sort==='created'?b.created-a.created:(a.title||'').localeCompare(b.title||''));return r}
function renderDocList(){const f=getFilteredDocs(),cards=document.getElementById('docCards'),rows=document.getElementById('docRows'),empty=document.getElementById('emptyState'),title=document.getElementById('listTitle');if(currentView==='all')title.textContent='全部文档';else if(currentView==='recent')title.textContent='最近编辑';else if(currentView==='starred')title.textContent='收藏';else if(currentView==='trash')title.textContent='回收站';else if(currentView.startsWith('tag:'))title.textContent='#'+currentView.slice(4);if(!f.length){cards.style.display='none';rows.style.display='none';empty.style.display='flex';return}empty.style.display='none';if(listMode==='card'){cards.style.display='grid';rows.style.display='none';cards.innerHTML=f.map(d=>`<div class="doc-card" onclick="openDoc('${d.id}')" oncontextmenu="showCtx(event,'${d.id}')"><div class="doc-card-actions"><button class="doc-card-action" onclick="event.stopPropagation();toggleStar('${d.id}')">${d.starred?'★':'☆'}</button><button class="doc-card-action" onclick="event.stopPropagation();deleteDoc('${d.id}')">✕</button></div><div class="doc-card-icon">${d.icon||'📄'}</div><div class="doc-card-title">${d.title||'无标题'}</div><div class="doc-card-excerpt">${excerpt(d.content||'')}</div><div class="doc-card-tags">${(d.tags||[]).map(t=>`<span class="doc-card-tag" style="background:${getTagColor(t)}22;color:${getTagColor(t)}">${t}</span>`).join('')}</div><div class="doc-card-meta"><span>${fmtDate(d.updated)}</span><span>·</span><span>${wordCount(d.content||'')} 字</span></div></div>`).join('')}else{cards.style.display='none';rows.style.display='flex';rows.innerHTML=f.map(d=>`<div class="doc-row" onclick="openDoc('${d.id}')"><span class="doc-row-icon">${d.icon||'📄'}</span><span class="doc-row-title">${d.title||'无标题'}</span><span class="doc-row-words">${wordCount(d.content||'')} 字</span><span class="doc-row-date">${fmtDate(d.updated)}</span><span class="doc-row-star" onclick="event.stopPropagation();toggleStar('${d.id}')">${d.starred?'★':'☆'}</span></div>`).join('')}}

// ═══ EDITOR ═══
function openDoc(id){const doc=docs.find(d=>d.id===id);if(!doc)return;if(currentDoc)saveCurrentDoc();currentDoc=doc;document.getElementById('docListView').style.display='none';document.getElementById('editorView').style.display='flex';document.getElementById('editorIcon').textContent=doc.icon||'📄';document.getElementById('editorTitle').textContent=doc.title||'';document.getElementById('editorContent').innerHTML=doc.content||'';document.getElementById('metaCreated').textContent=fmtDate(doc.created);document.getElementById('metaUpdated').textContent=fmtDate(doc.updated);document.getElementById('metaWordCount').textContent=wordCount(doc.content||'')+' 字';document.getElementById('starBtn').textContent=doc.starred?'★':'☆';document.getElementById('starBtn').classList.toggle('starred',doc.starred);const bc=document.getElementById('editorBreadcrumb'),folder=FOLDERS.find(f=>f.id===doc.folder);bc.innerHTML=folder?`<a href="#" onclick="goBack();event.preventDefault()">Vault</a><span class="bc-sep">/</span><a href="#" onclick="goBack();event.preventDefault()">${folder.name}</a><span class="bc-sep">/</span>${doc.title||'无标题'}`:`<a href="#" onclick="goBack();event.preventDefault()">Vault</a><span class="bc-sep">/</span>${doc.title||'无标题'}`;renderEditorTags();updateOutline();renderDocTree()}
function goBack(){saveCurrentDoc();currentDoc=null;document.getElementById('editorView').style.display='none';document.getElementById('docListView').style.display='block';renderDocList();renderSidebar()}
function saveCurrentDoc(){if(!currentDoc)return;currentDoc.title=document.getElementById('editorTitle').textContent.trim();currentDoc.content=document.getElementById('editorContent').innerHTML;currentDoc.updated=Date.now();saveDocs()}
function renderEditorTags(){if(!currentDoc)return;document.getElementById('tagsContainer').innerHTML=(currentDoc.tags||[]).map(t=>{const c=getTagColor(t);return`<span class="tag-chip" style="background:${c}22;color:${c}">${t}<span class="tag-remove" onclick="removeTag('${t}')">✕</span></span>`}).join('')}
function updateOutline(){const content=document.getElementById('editorContent'),list=document.getElementById('outlineList'),headings=content.querySelectorAll('h1,h2,h3');list.innerHTML=[...headings].map((h,i)=>`<a class="outline-item ${h.tagName.toLowerCase()}" href="#" onclick="scrollToHeading(${i});event.preventDefault()">${h.textContent}</a>`).join('')}
function scrollToHeading(i){const hs=document.getElementById('editorContent').querySelectorAll('h1,h2,h3');if(hs[i])hs[i].scrollIntoView({behavior:'smooth',block:'center'})}

// ═══ NEW DOC ═══
function createDoc(folder){const doc={id:genId(),icon:'📝',title:'',content:'',tags:[],folder:folder||null,starred:false,created:Date.now(),updated:Date.now()};docs.unshift(doc);saveDocs();openDoc(doc.id);setTimeout(()=>document.getElementById('editorTitle').focus(),100)}

// ═══ DOC ACTIONS ═══
function toggleStar(id){const d=docs.find(x=>x.id===id);if(!d)return;d.starred=!d.starred;saveDocs();if(currentDoc&&currentDoc.id===id){document.getElementById('starBtn').textContent=d.starred?'★':'☆';document.getElementById('starBtn').classList.toggle('starred',d.starred)}renderDocList();renderSidebar();toast(d.starred?'⭐':'☆',d.starred?'已收藏':'已取消收藏')}
function deleteDoc(id){const d=docs.find(x=>x.id===id);if(!d)return;d.deleted=true;d.updated=Date.now();saveDocs();if(currentDoc&&currentDoc.id===id)goBack();else{renderDocList();renderSidebar()}toast('🗑️','已移至回收站')}
function duplicateDoc(id){const d=docs.find(x=>x.id===id);if(!d)return;const copy={...d,id:genId(),title:(d.title||'无标题')+' (副本)',created:Date.now(),updated:Date.now(),tags:[...(d.tags||[])]};docs.unshift(copy);saveDocs();renderDocList();renderSidebar();toast('📋','已创建副本')}
function removeTag(tag){if(!currentDoc)return;currentDoc.tags=(currentDoc.tags||[]).filter(t=>t!==tag);saveDocs();renderEditorTags();renderSidebar()}
function addTag(tag){if(!currentDoc)return;if(!currentDoc.tags)currentDoc.tags=[];tag=tag.trim();if(tag&&!currentDoc.tags.includes(tag)){currentDoc.tags.push(tag);saveDocs();renderEditorTags();renderSidebar()}}
function openTagModal(){document.getElementById('tagModal').classList.add('active');const input=document.getElementById('tagInput');input.value='';input.focus();const existing=document.getElementById('existingTags'),tags=allTags().filter(t=>!(currentDoc.tags||[]).includes(t));existing.innerHTML=tags.map(t=>{const c=getTagColor(t);return`<span class="existing-tag" style="background:${c}22;color:${c}" onclick="addTag('${t}');closeTagModal()">${t}</span>`}).join('')}
function closeTagModal(){document.getElementById('tagModal').classList.remove('active')}

// ═══ ICON PICKER ═══
function openIconPicker(){const picker=document.getElementById('iconPicker'),grid=document.getElementById('iconGrid'),iconEl=document.getElementById('editorIcon'),rect=iconEl.getBoundingClientRect();grid.innerHTML=DOC_ICONS.map(ic=>`<div class="icon-option" onclick="setDocIcon('${ic}')">${ic}</div>`).join('');picker.style.left=rect.left+'px';picker.style.top=(rect.bottom+4)+'px';picker.classList.add('visible')}
function setDocIcon(icon){if(!currentDoc)return;currentDoc.icon=icon;document.getElementById('editorIcon').textContent=icon;saveDocs();document.getElementById('iconPicker').classList.remove('visible');renderDocTree()}

// ═══ SLASH COMMANDS ═══
let slashActive=false;
function showSlashMenu(x,y){const m=document.getElementById('slashMenu');m.style.left=x+'px';m.style.top=y+'px';m.classList.add('visible');slashActive=true}
function hideSlashMenu(){document.getElementById('slashMenu').classList.remove('visible');slashActive=false}
function execSlashCmd(cmd){hideSlashMenu();const sel=window.getSelection();if(sel.rangeCount){const r=sel.getRangeAt(0),n=r.startContainer;if(n.nodeType===3&&n.textContent.endsWith('/')){n.textContent=n.textContent.slice(0,-1);r.setStartAfter(n);r.collapse(true)}}switch(cmd){case'h1':document.execCommand('formatBlock',false,'h1');break;case'h2':document.execCommand('formatBlock',false,'h2');break;case'h3':document.execCommand('formatBlock',false,'h3');break;case'bullet':document.execCommand('insertUnorderedList');break;case'ordered':document.execCommand('insertOrderedList');break;case'quote':document.execCommand('formatBlock',false,'blockquote');break;case'divider':document.execCommand('insertHTML',false,'<hr><p></p>');break;case'code':document.execCommand('insertHTML',false,'<pre><code>// code\n</code></pre><p></p>');break;case'link':openLinkModal();break;case'doclink':openDocLinkModal();break;case'callout':document.execCommand('insertHTML',false,'<div class="callout"><span class="callout-icon">💡</span><div class="callout-content" contenteditable="true">提示内容</div></div><p></p>');break;case'todo':document.execCommand('insertHTML',false,'<div class="todo-item"><input type="checkbox" class="todo-check"><span class="todo-text" contenteditable="true">待办事项</span></div>');break}setTimeout(()=>{updateOutline();autoSave()},100)}

// ═══ LINK ═══
function openLinkModal(){document.getElementById('linkModal').classList.add('active');const sel=window.getSelection();if(sel.toString())document.getElementById('linkText').value=sel.toString();document.getElementById('linkUrl').value='';document.getElementById('linkUrl').focus();renderLinkSuggestions('')}
function openDocLinkModal(){document.getElementById('linkModal').classList.add('active');document.getElementById('linkText').value='';const u=document.getElementById('linkUrl');u.value='';u.placeholder='搜索文档标题…';u.focus();renderLinkSuggestions('')}
function closeLinkModal(){document.getElementById('linkModal').classList.remove('active');document.getElementById('linkUrl').placeholder='https:// 或搜索文档'}
function renderLinkSuggestions(q){const c=document.getElementById('linkSuggestions');const suggestions=docs.filter(d=>!d.deleted&&(d.title||'').toLowerCase().includes(q.toLowerCase())).slice(0,5);c.innerHTML=suggestions.map(d=>`<div class="link-suggestion" onclick="selectDocLink('${d.id}')"><span class="ls-icon">${d.icon||'📄'}</span><span>${d.title||'无标题'}</span></div>`).join('')}
function selectDocLink(id){const d=docs.find(x=>x.id===id);if(!d)return;document.getElementById('linkText').value=d.title||'无标题';document.getElementById('linkUrl').value='#doc:'+d.id}
function insertLink(){const text=document.getElementById('linkText').value.trim(),url=document.getElementById('linkUrl').value.trim();if(!url)return;const editor=document.getElementById('editorContent');editor.focus();if(url.startsWith('#doc:')){const docId=url.slice(5),d=docs.find(x=>x.id===docId),label=text||(d?d.title:'文档'),icon=d?d.icon:'📄';document.execCommand('insertHTML',false,`<a class="doc-link" href="#" data-doc-id="${docId}" onclick="event.preventDefault();openDoc('${docId}')"><span class="dl-icon">${icon}</span>${label}</a>&nbsp;`)}else{const label=text||url;document.execCommand('insertHTML',false,`<a href="${url}" target="_blank">${label}</a>&nbsp;`)}closeLinkModal();autoSave()}

// ═══ FORMAT BAR ═══
function showFormatBar(){const sel=window.getSelection();if(!sel.rangeCount||sel.isCollapsed)return hideFormatBar();const range=sel.getRangeAt(0);if(!document.getElementById('editorContent').contains(range.commonAncestorContainer))return hideFormatBar();const rect=range.getBoundingClientRect();const bar=document.getElementById('formatBar');bar.style.left=(rect.left+rect.width/2-80)+'px';bar.style.top=(rect.top-40)+'px';bar.classList.add('visible')}
function hideFormatBar(){document.getElementById('formatBar').classList.remove('visible')}

// ═══ CONTEXT MENU ═══
let ctxTarget=null;
function showCtx(e,id){e.preventDefault();e.stopPropagation();ctxTarget=id;const m=document.getElementById('contextMenu');m.style.left=Math.min(e.clientX,innerWidth-180)+'px';m.style.top=Math.min(e.clientY,innerHeight-250)+'px';m.classList.add('active')}
function hideCtx(){document.getElementById('contextMenu').classList.remove('active')}

// ═══ AUTO SAVE ═══
let saveTimer=null;
function autoSave(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{saveCurrentDoc();document.getElementById('metaUpdated').textContent=fmtDate(Date.now());document.getElementById('metaWordCount').textContent=wordCount(document.getElementById('editorContent').innerHTML)+' 字';updateOutline()},800)}

// ═══ TOAST ═══
function toast(icon,msg){const c=document.getElementById('toastContainer'),t=document.createElement('div');t.className='toast';t.innerHTML=`<span style="font-size:14px">${icon}</span><span style="flex:1">${msg}</span>`;c.appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),250)},2500)}

// ═══ EVENTS ═══
function bindEvents(){
  // Nav items
  document.querySelectorAll('.nav-item[data-view]').forEach(btn=>btn.addEventListener('click',()=>{currentView=btn.dataset.view;updateNavActive();btn.classList.add('active');if(currentDoc)goBack();else renderDocList()}));
  // New doc
  document.getElementById('newDocBtn').addEventListener('click',()=>createDoc(currentFolder));
  document.getElementById('newFolderBtn')?.addEventListener('click',()=>toast('📁','分组功能开发中'));
  // Sidebar collapse
  document.getElementById('sidebarCollapseBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('collapsed'));
  // Search
  document.getElementById('sidebarSearch').addEventListener('input',()=>renderDocList());
  // ⌘K
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();document.getElementById('sidebarSearch').focus()}if(e.key==='Escape'){hideSlashMenu();hideFormatBar();hideCtx();closeLinkModal();closeTagModal();document.getElementById('iconPicker').classList.remove('visible')}});
  // Sort
  document.getElementById('sortSelect').addEventListener('change',()=>renderDocList());
  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.view-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');listMode=btn.dataset.mode;renderDocList()}));
  // Editor back
  document.getElementById('editorBack').addEventListener('click',goBack);
  // Star
  document.getElementById('starBtn').addEventListener('click',()=>{if(currentDoc)toggleStar(currentDoc.id)});
  // Add tag
  document.getElementById('addTagBtn').addEventListener('click',openTagModal);
  document.getElementById('tagInput').addEventListener('keydown',e=>{if(e.key==='Enter'){addTag(e.target.value);closeTagModal()}});
  // Icon picker
  document.getElementById('editorIcon').addEventListener('click',openIconPicker);
  // Editor content events
  const editor=document.getElementById('editorContent');
  editor.addEventListener('input',()=>{autoSave();// Check for /
    const sel=window.getSelection();if(sel.rangeCount){const n=sel.getRangeAt(0).startContainer;if(n.nodeType===3&&n.textContent.endsWith('/')){const rect=sel.getRangeAt(0).getBoundingClientRect();showSlashMenu(rect.left,rect.bottom+4)}}});
  editor.addEventListener('keydown',e=>{
    if(slashActive&&(e.key==='Escape'||e.key==='Backspace')){hideSlashMenu();return}
    // Markdown shortcuts
    if(e.key==='Enter'&&!e.shiftKey){const sel=window.getSelection();if(sel.rangeCount){const n=sel.getRangeAt(0).startContainer;if(n.nodeType===3){const t=n.textContent.trim();if(t.startsWith('# ')&&t.length>2){e.preventDefault();n.textContent='';document.execCommand('formatBlock',false,'h1');document.execCommand('insertText',false,t.slice(2))}else if(t.startsWith('## ')&&t.length>3){e.preventDefault();n.textContent='';document.execCommand('formatBlock',false,'h2');document.execCommand('insertText',false,t.slice(3))}else if(t.startsWith('### ')&&t.length>4){e.preventDefault();n.textContent='';document.execCommand('formatBlock',false,'h3');document.execCommand('insertText',false,t.slice(4))}else if(t==='---'||t==='***'){e.preventDefault();n.textContent='';document.execCommand('insertHTML',false,'<hr><p></p>')}else if(t.startsWith('> ')){e.preventDefault();n.textContent='';document.execCommand('formatBlock',false,'blockquote');document.execCommand('insertText',false,t.slice(2))}}}}
    // Bold ⌘B
    if((e.metaKey||e.ctrlKey)&&e.key==='b'){e.preventDefault();document.execCommand('bold')}
    // Italic ⌘I
    if((e.metaKey||e.ctrlKey)&&e.key==='i'){e.preventDefault();document.execCommand('italic')}
  });
  // Selection → format bar
  document.addEventListener('mouseup',()=>setTimeout(showFormatBar,50));
  document.addEventListener('keyup',e=>{if(e.shiftKey)setTimeout(showFormatBar,50)});
  // Format bar buttons
  document.querySelectorAll('.fmt-btn').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();const cmd=btn.dataset.cmd;if(cmd==='code-inline'){document.execCommand('insertHTML',false,'<code>'+window.getSelection().toString()+'</code>')}else if(cmd==='highlight'){document.execCommand('insertHTML',false,'<mark>'+window.getSelection().toString()+'</mark>')}else if(cmd==='createLink'){openLinkModal()}else{document.execCommand(cmd)}hideFormatBar();autoSave()}));
  // Slash menu items
  document.querySelectorAll('.slash-item').forEach(item=>item.addEventListener('click',()=>execSlashCmd(item.dataset.cmd)));
  // Link URL suggestions
  document.getElementById('linkUrl').addEventListener('input',e=>renderLinkSuggestions(e.target.value));
  // Click outside
  document.addEventListener('click',e=>{hideCtx();if(!e.target.closest('.icon-picker')&&!e.target.closest('.editor-icon'))document.getElementById('iconPicker').classList.remove('visible');if(!e.target.closest('.slash-menu')&&!e.target.closest('#editorContent'))hideSlashMenu()});
  // Context menu actions
  document.querySelectorAll('.ctx-item').forEach(item=>item.addEventListener('click',()=>{hideCtx();if(!ctxTarget)return;const a=item.dataset.action;if(a==='open')openDoc(ctxTarget);else if(a==='star')toggleStar(ctxTarget);else if(a==='duplicate')duplicateDoc(ctxTarget);else if(a==='delete')deleteDoc(ctxTarget);else if(a==='rename'){const d=docs.find(x=>x.id===ctxTarget);if(d){const nn=prompt('重命名',d.title);if(nn&&nn.trim()){d.title=nn.trim();d.updated=Date.now();saveDocs();renderDocList();renderSidebar();toast('✏️','已重命名')}}}}));
  // Todo checkboxes
  editor.addEventListener('change',e=>{if(e.target.classList.contains('todo-check')){const span=e.target.nextElementSibling;if(span)span.classList.toggle('done',e.target.checked);autoSave()}});
  // Share btn
  document.getElementById('shareBtn').addEventListener('click',()=>toast('🔗','分享链接已复制'));
}