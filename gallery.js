'use strict'
const $ = id => document.getElementById(id)
const base = document.querySelector('link[rel=canonical]').href
const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(zh,english)=>en?english:zh
const demoCover=t('cover.webp','cover-en.webp')
const demoPath='promo/output/'+t('','en/')+'rcoder-wide-voice.mp4'
$('demoCover').src=$('movie').poster=demoCover
$('videoFallback').href='https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/'+demoPath
document.documentElement.lang=t('zh-CN','en')
for(const node of document.querySelectorAll('[data-en]')) if(en) node.textContent=node.dataset.en
for(const node of document.querySelectorAll('[data-label]')){
  const label=t(node.getAttribute('aria-label'),node.dataset.label)
  node.setAttribute('aria-label',label)
  node.title=label
  if(node.placeholder) node.placeholder=label
}
$('language').textContent=t('EN','中文')
$('language').lang=t('en','zh-CN')
const titles={
  gallery:t(document.title,'Chart gallery · Rcoder'),
  about:t('插件介绍 · Rcoder 作图','Rcoder plugin · Editable R charts'),
  guide:t('安装说明 · Rcoder 作图','Installation · Rcoder'),
  products:t('相关产品 · Rcoder 网页版','Related products · Rcoder Web'),
}
$('workspace').src=t('workspace-zh.webp','workspace-en.webp')
if(en)$('workspace').alt='R script and iris scatter plot side by side in Rcoder Web'
let route='gallery',sequence=[]
let items = [], visible = [], category = '', current = null, pending
const tags = new Set()
const el = (tag, text, cls) => {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (cls) node.className = cls
  return node
}
function action(icon,label,run) {
  const button=el('button')
  button.title=label
  button.setAttribute('aria-label',label)
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const use=document.createElementNS(svg.namespaceURI,'use')
  use.setAttribute('href','#'+icon)
  svg.append(use)
  button.append(svg)
  button.onclick=run
  return button
}
function filter(label,selected,run) {
  const btn=el('button',label)
  btn.setAttribute('aria-pressed',String(selected))
  btn.onclick=run
  return btn
}
function card(item) {
  const node=el('article')
  const open=el('button',null,'open')
  const thumb=el('span',null,'thumb')
  const image=el('img')
  image.alt=''
  image.loading='lazy'
  image.decoding='async'
  image.src=item.image
  image.onerror=()=>thumb.replaceChildren(el('small',t('图片暂时不可用','Image unavailable')))
  thumb.append(image)
  const info=el('span',null,'caption')
  const details=[item.category,...item.tags.filter(tag=>tag!==item.category)].join(' · ')
  info.append(el('strong',item.title),el('small',details))
  open.title=item.title+' · '+details
  open.append(thumb,info)
  open.onclick=()=>show(item)
  const tools=el('div',null,'row')
  tools.append(el('span',item.submitter || t('匿名','Anonymous')),action('code',t('查看 R 代码','View R code'),()=>show(item,true)),action('share',t('分享这张图','Share chart'),()=>share(item)))
  node.append(open,tools)
  return node
}
function render() {
  const q=$('query').value.trim().toLowerCase()
  visible=items.filter(i=>(!category||i.category===category) && (!tags.size||i.tags.some(t=>tags.has(t))) &&
    [i.title,i.category,i.submitter,i.model,...i.tags].join(' ').toLowerCase().includes(q))
  if ($('sort').value==='old') visible.reverse()
  $('total').textContent=visible.length+t(' 张',' charts')
  $('heading').textContent=category||t('全部图表','All charts')
  $('grid').replaceChildren(...visible.map(card))
  $('empty').hidden=visible.length>0
  $('empty').textContent=items.length?t('没有匹配的图表。','No matches.'):t('暂时没有已发布的图表。','No charts yet.')
  $('reset').hidden=!!visible.length||!items.length
}
function filters() {
  const counts=new Map()
  for(const item of items) counts.set(item.category,(counts.get(item.category)||0)+1)
  const list=[['',items.length],...[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh'))]
  $('categories').replaceChildren(...list.map(([name,n])=>{
    const btn=filter(name||t('全部图表','All charts'),category===name,()=>{
      category=name
      tags.clear()
      filters()
      render()
      $('categories').querySelector('[aria-pressed=true]').focus({preventScroll:true})
    })
    btn.append(el('small',String(n)))
    return btn
  }))
  const unique=new Set(items.filter(i=>!category||i.category===category).flatMap(i=>i.tags))
  $('expand').hidden=false
  $('expand').setAttribute('aria-expanded','false')
  $('expand').textContent=t('展开标签','More tags')
  $('tags').replaceChildren(...['',...unique].map(name=>filter(name?'# '+name:t('全部标签','All tags'),name?tags.has(name):!tags.size,()=>{
    if(!name) tags.clear()
    else if(tags.has(name)) tags.delete(name)
    else tags.add(name)
    for(const [idx,tag] of ['',...unique].entries()) $('tags').children[idx].setAttribute('aria-pressed',String(tag?tags.has(tag):!tags.size))
    render()
  })))
  $('expand').hidden=$('tags').scrollHeight<=$('tags').clientHeight+1
}
$('expand').onclick=()=>{
  const expanded=$('expand').getAttribute('aria-expanded')!=='true'
  $('expand').setAttribute('aria-expanded',String(expanded))
  $('expand').textContent=expanded?t('收起标签','Fewer tags'):t('展开标签','More tags')
}
new ResizeObserver(()=>{
  if($('expand').getAttribute('aria-expanded')==='false') $('expand').hidden=$('tags').scrollHeight<=$('tags').clientHeight+1
}).observe($('tags'))
function hashFor(item){
  return item?'#chart-'+item.id:route==='gallery'?'':'#'+route
}
function shareUrl(item){
  return base+(en?'?lang=en':'')+hashFor(item)
}
function meta(item) {
  const title=item ? item.title+' · Rcoder' : titles[route]
  const link=shareUrl(item)
  const description=item?[item.category,...item.tags].join(' · '):({
    about:t('发一张参考图，生成可编辑的 R 代码。','Turn a reference chart into editable R code in DeepSeek Harness.'),
    gallery:t('浏览社区图表，复制图片或 R 代码。','Explore community charts and copy images or R scripts.'),
    guide:t('安装 Rcoder，检查本机 R，开始绘图。','Install Rcoder, connect R and create your first chart.'),
    products:t('使用 Rcoder 网页版在浏览器中运行 R、分析表格、生成图表和报告。','Run R, analyze spreadsheets and create charts and reports in Rcoder Web.')
  })[route]
  document.title=title
  document.querySelector('meta[name=description]').content=description
  document.querySelector('meta[property="og:locale"]').content=t('zh_CN','en_US')
  for(const prefix of ['og','twitter']){
    const attr=prefix==='og'?'property':'name'
    for(const [key,value] of Object.entries({title,description,url:link,image:base+shareImage(item)})){
      document.querySelector('meta['+attr+'="'+prefix+':'+key+'"]').content=value
    }
  }
  history.replaceState(null,'',location.pathname+location.search+hashFor(item))
  $('language').href=location.pathname+(en?'?lang=zh':'?lang=en')+hashFor(item)
}
function navigate(){
  const item=items.find(i=>'#chart-'+i.id===location.hash)
  const id=location.hash.slice(1)
  route=id==='home'?'about':Object.hasOwn(titles,id)?id:'gallery'
  for(const key of Object.keys(titles)){
    $(key).hidden=key!==route
    const anchor=document.querySelector('.links a[href="#'+key+'"]')
    if(key===route)anchor.setAttribute('aria-current','page')
    else anchor.removeAttribute('aria-current')
  }
  window.scrollTo(0,0)
  if(item){$('reset').click();show(item)}
  else{
    if($('detail').open)$('detail').close()
    meta(null)
    if(id.startsWith('chart-'))$('total').textContent=t('该作品暂未收录或已下架','Chart unavailable')
  }
}
function show(item,code=false) {
  current=item
  meta(item)
  sequence=route==='about'?featured:visible
  const index=sequence.indexOf(item)
  $('name').textContent=item.title
  $('meta').textContent=[item.category,item.model,...item.tags.map(t=>'#'+t),item.submitter].filter(Boolean).join(' · ')
  $('position').textContent=(index+1)+' / '+sequence.length
  $('prev').disabled=index<=0
  $('next').disabled=index===sequence.length-1
  $('figure').alt=item.title
  if(!$('detail').open) $('detail').showModal()
  tab(code)
}
async function tab(code) {
  pending?.abort()
  $('download').disabled=true
  $('download').title=code?t('下载 R 脚本','Download R script'):t('下载图片 · PNG','Download image · PNG')
  $('download').setAttribute('aria-label',$('download').title)
  $('showCode').setAttribute('aria-pressed',String(code))
  $('showImage').setAttribute('aria-pressed',String(!code))
  $('figure').hidden=$('copyImage').hidden=code
  $('copyImage').disabled=true
  $('source').hidden=$('copyCode').hidden=true
  $('source').textContent=''
  $('msg').hidden=true
  if(!code) {
    $('figure').onerror=()=>{
      if($('figure').hidden)return
      $('figure').hidden=true
      $('msg').hidden=false
      $('msg').textContent=t('图片暂时不可用','Image unavailable')
    }
    $('figure').onload=()=>{if(!$('figure').hidden)$('download').disabled=$('copyImage').disabled=false}
    $('figure').src=current.image
    return
  }
  const item=current
  pending=new AbortController()
  const signal=pending.signal
  $('msg').hidden=false
  $('msg').textContent=t('正在读取 R 代码…','Loading R code…')
  try{
    const res=await fetch('https://rcoder-chart-library.shalom-lab.workers.dev/public/list?view=code&id='+item.id,
      {signal:AbortSignal.any([signal,AbortSignal.timeout(15000)]),credentials:'omit',redirect:'error'})
    if(!res.ok)throw Error()
    const page=await res.json()
    if(signal.aborted)return
    const row=page.items?.find(i=>i.id===item.id)
    if(!page.ok || !row?.r_code){$('msg').textContent=t('作品已下架或代码暂不可用。','Chart or code unavailable.');return}
    const byline='# Created with Rcoder · https://rcoder.top'
    $('source').textContent=row.r_code.includes(byline)?row.r_code:byline+'\n'+row.r_code
    $('source').hidden=$('copyCode').hidden=false
    $('download').disabled=false
    $('source').scrollTop=$('source').scrollLeft=0
    $('msg').hidden=true
  }catch{if(!signal.aborted)$('msg').textContent=t('读取失败，点击「R 代码」重试。','Select R code to retry.')}
}
function step(n){
  const item=sequence[sequence.indexOf(current)+n]
  if(item)show(item,$('showCode').getAttribute('aria-pressed')==='true')
}
function shareImage(item){
  return item?item.image:route==='products'?$('workspace').getAttribute('src'):demoCover
}
function share(item){
  const link=shareUrl(item)
  const url=encodeURIComponent(link)
  const text=encodeURIComponent(item?item.title+' · Rcoder':titles[route])
  $('url').value=link
  $('shareTitle').textContent=item?t('分享图表','Share chart'):t('分享页面','Share page')
  $('shareImage').src=shareImage(item)
  $('shareName').textContent=item?item.title:titles[route]
  $('shareBy').textContent=item?[item.category,item.submitter||'Rcoder'].filter(Boolean).join(' · '):route==='products'?'rcoder.top':'DeepSeek Harness · dsh-rcoder-ggplot'
  $('copyUrl').textContent=t('复制链接','Copy link')
  $('x').href='https://twitter.com/intent/tweet?url='+url+'&text='+text
  $('li').href='https://www.linkedin.com/sharing/share-offsite/?url='+url
  $('wb').href='https://service.weibo.com/share/share.php?url='+url+'&title='+text
  $('sharing').showModal()
}
function feedback(id,text){
  const button=$(id)
  const label=button.querySelector('span')||button
  button.dataset.original??=label.textContent
  label.textContent=text
  button.setAttribute('aria-live','polite')
  clearTimeout(button.timer)
  button.timer=setTimeout(()=>{label.textContent=button.dataset.original},2000)
}
async function copy(id,button) {
  const field=$(id)
  try {
    await navigator.clipboard.writeText(field.value||field.textContent)
    feedback(button,t('已复制','Copied'))
  } catch {
    if(field.select)field.select()
    else getSelection().selectAllChildren(field)
    feedback(button,t('请手动复制','Copy manually'))
  }
}
$('shareSite').onclick=()=>share(null)
$('shareChart').onclick=()=>share(current)
$('install').onclick=()=>$('setup').showModal()
$('guideCopy').onclick=()=>copy('guidePackage','guideCopy')
function imageBlob(){
  const image=$('figure')
  const canvas=document.createElement('canvas')
  canvas.width=image.naturalWidth
  canvas.height=image.naturalHeight
  canvas.getContext('2d').drawImage(image,0,0)
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(),'image/png'))
}
$('download').onclick=async()=>{
  const code=!$('source').hidden
  const link=el('a')
  link.download='Rcoder-'+current.id+(code?'.R':'.png')
  try{
    const blob=code?new Blob([$('source').textContent],{type:'text/plain;charset=utf-8'}):await imageBlob()
    link.href=URL.createObjectURL(blob)
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }catch{
    $('position').textContent=t('下载失败，请重试','Download failed. Retry.')
  }
}
$('copyImage').onclick=async()=>{
  try {
    await navigator.clipboard.write([new ClipboardItem({'image/png':imageBlob()})])
    feedback('copyImage',t('已复制','Copied'))
  } catch {
    feedback('copyImage',t('请右键或长按图片','Right-click or hold image'))
  }
}
for(const button of document.querySelectorAll('[data-watch]'))button.onclick=()=>{
  const movie=$('movie')
  $('videoDialog').showModal()
  if(!movie.src)movie.src='https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/'+demoPath
  movie.currentTime=button.closest('#about')?0:24
  movie.play().catch(()=>{})
}
$('videoDialog').onclose=()=>$('movie').pause()
$('copyName').onclick=()=>copy('package','copyName')
$('copyUrl').onclick=()=>copy('url','copyUrl')
$('copyCode').onclick=()=>copy('source','copyCode')
$('showCode').onclick=()=>tab(true)
$('showImage').onclick=()=>tab(false)
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('detail').onclose=()=>{pending?.abort();current=null;meta(null);$('source').textContent=''}
$('detail').onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}
for(const button of document.querySelectorAll('[data-close]'))button.onclick=()=>button.closest('dialog').close()
for(const dialog of document.querySelectorAll('dialog'))dialog.onclick=e=>{
  const b=dialog.getBoundingClientRect()
  if(e.target===dialog && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom))dialog.close()
}
$('query').oninput=$('sort').onchange=render
$('reset').onclick=()=>{category='';tags.clear();$('query').value='';filters();render()}
let featured=[]
async function load() {
  try {
    const res=await fetch('data/data.json',{credentials:'omit'})
    const page=await res.json()
    if(!res.ok||page.schema!==2||!Array.isArray(page.items))throw Error()
    items=page.items.filter(i=>/^data\/images\/\d+-[a-f0-9]{16}\.webp$/.test(i.image))
    featured=items.slice(0,4)
    $('featured').replaceChildren(...featured.map(card))
    filters()
    render()
    if(!items.length)$('featuredStatus').textContent=$('empty').textContent
  }catch{
    $('total').textContent=''
    $('empty').hidden=false
    $('featuredStatus').textContent=$('empty').textContent=t('暂时无法加载图库，请刷新重试。','Could not load charts. Please refresh.')
  }
  navigate()
}
window.addEventListener('hashchange',navigate)
if(!location.hash.startsWith('#chart-'))navigate()
load()
