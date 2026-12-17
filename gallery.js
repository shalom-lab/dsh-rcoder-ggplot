'use strict'
const $ = id => document.getElementById(id)
const base = document.querySelector('link[rel=canonical]').href
const homeTitle = document.title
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
  image.src=item.r2_url
  image.onerror=()=>thumb.replaceChildren(el('small','图片暂时不可用'))
  thumb.append(image)
  const info=el('span',null,'caption')
  const details=[item.category,...item.tags.filter(tag=>tag!==item.category)].join(' · ')
  info.append(el('strong',item.title),el('small',details))
  open.title=item.title+' · '+details
  open.append(thumb,info)
  open.onclick=()=>show(item)
  const tools=el('div',null,'row')
  tools.append(el('span',item.submitter || '匿名'),action('code','查看 R 代码',()=>show(item,true)),action('share','分享这张图',()=>share(item)))
  node.append(open,tools)
  return node
}
function render() {
  const q=$('query').value.trim().toLowerCase()
  visible=items.filter(i=>(!category||i.category===category) && (!tags.size||i.tags.some(t=>tags.has(t))) &&
    [i.title,i.category,i.submitter,i.model,...i.tags].join(' ').toLowerCase().includes(q))
  if ($('sort').value==='old') visible.reverse()
  $('total').textContent=visible.length+' 张'
  $('heading').textContent=category||'全部图表'
  $('grid').replaceChildren(...visible.map(card))
  $('empty').hidden=visible.length>0
  $('empty').textContent=items.length?'没有匹配的图表。':'暂时没有已发布的图表。'
  $('reset').hidden=!!visible.length||!items.length
}
function filters() {
  const counts=new Map()
  for(const item of items) counts.set(item.category,(counts.get(item.category)||0)+1)
  const list=[['',items.length],...[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh'))]
  $('categories').replaceChildren(...list.map(([name,n])=>{
    const btn=filter(name||'全部图表',category===name,()=>{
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
  $('expand').textContent='展开标签'
  $('tags').replaceChildren(...['',...unique].map(name=>filter(name?'# '+name:'全部标签',name?tags.has(name):!tags.size,()=>{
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
  $('expand').textContent=expanded?'收起标签':'展开标签'
}
new ResizeObserver(()=>{
  if($('expand').getAttribute('aria-expanded')==='false') $('expand').hidden=$('tags').scrollHeight<=$('tags').clientHeight+1
}).observe($('tags'))
function meta(item) {
  const title=item ? item.title+' · Rcoder 共创图库' : homeTitle
  const link=base+(item?'#chart-'+item.id:'')
  document.title=title
  for(const prefix of ['og','twitter']){
    const attr=prefix==='og'?'property':'name'
    document.querySelector('meta['+attr+'="'+prefix+':title"]').content=title
    document.querySelector('meta['+attr+'="'+prefix+':url"]').content=link
  }
  history.replaceState(null,'',item?'#chart-'+item.id:location.pathname+location.search)
}
function show(item,code=false) {
  current=item
  meta(item)
  const index=visible.indexOf(item)
  $('name').textContent=item.title
  $('meta').textContent=[item.category,item.model,...item.tags.map(t=>'#'+t),item.submitter].filter(Boolean).join(' · ')
  $('position').textContent=(index+1)+' / '+visible.length
  $('prev').disabled=index<=0
  $('next').disabled=index===visible.length-1
  $('original').href=item.r2_url
  $('figure').alt=item.title
  if(!$('detail').open) $('detail').showModal()
  tab(code)
}
async function tab(code) {
  pending?.abort()
  $('showCode').setAttribute('aria-pressed',String(code))
  $('showImage').setAttribute('aria-pressed',String(!code))
  $('figure').hidden=$('original').hidden=code
  $('source').hidden=$('copyCode').hidden=true
  $('source').textContent=''
  $('msg').hidden=true
  if(!code) {
    $('figure').onerror=()=>{
      if($('figure').hidden)return
      $('figure').hidden=true
      $('msg').hidden=false
      $('msg').textContent='图片暂时无法加载，请打开原图重试。'
    }
    $('figure').src=current.r2_url
    return
  }
  const item=current
  pending=new AbortController()
  const signal=pending.signal
  $('msg').hidden=false
  $('msg').textContent='正在读取 R 代码…'
  try{
    const res=await fetch('https://rcoder-chart-library.shalom-lab.workers.dev/public/list?id='+item.id,
      {signal:AbortSignal.any([signal,AbortSignal.timeout(15000)]),credentials:'omit',redirect:'error'})
    if(!res.ok)throw Error()
    const page=await res.json()
    if(signal.aborted)return
    const row=page.items?.find(i=>i.id===item.id)
    if(!page.ok || !row?.r_code){$('msg').textContent='这张图表已下架或代码暂不可用。';return}
    $('source').textContent=row.r_code
    $('source').hidden=$('copyCode').hidden=false
    $('copyCode').textContent='复制代码'
    $('source').scrollTop=$('source').scrollLeft=0
    $('msg').hidden=true
  }catch{if(!signal.aborted)$('msg').textContent='读取失败，点击「R 代码」重试。'}
}
function step(n){
  const item=visible[visible.indexOf(current)+n]
  if(item)show(item,$('showCode').getAttribute('aria-pressed')==='true')
}
function share(item){
  const link=base+(item?'#chart-'+item.id:'')
  const url=encodeURIComponent(link)
  const text=encodeURIComponent(item?item.title+' · Rcoder 共创图库':homeTitle)
  $('url').value=link
  $('shareTitle').textContent=item?'分享图表':'分享图库'
  $('copyUrl').textContent='复制链接'
  $('x').href='https://twitter.com/intent/tweet?url='+url+'&text='+text
  $('li').href='https://www.linkedin.com/sharing/share-offsite/?url='+url
  $('wb').href='https://service.weibo.com/share/share.php?url='+url+'&title='+text
  $('sharing').showModal()
}
async function copy(id,button) {
  const field=$(id)
  try {
    await navigator.clipboard.writeText(field.value||field.textContent)
    $(button).textContent='已复制'
  } catch {
    if(field.select)field.select()
    else getSelection().selectAllChildren(field)
    $(button).textContent='已选中，请手动复制'
  }
}
$('shareSite').onclick=()=>share(null)
$('shareChart').onclick=()=>share(current)
$('install').onclick=()=>{$('copyName').textContent='复制包名';$('setup').showModal()}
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
async function load() {
  try {
    const res=await fetch('data/data.json',{credentials:'omit'})
    const page=await res.json()
    if(!res.ok||page.schema!==1||!Array.isArray(page.items))throw Error()
    items=page.items.filter(i=>/^https:\/\/pub-ee889254e5d74207af61d6d7db0086ea\.r2\.dev\/charts\/[a-f0-9-]+\.(png|jpg|webp)$/.test(i.r2_url))
    filters()
    render()
    const item=items.find(i=>'#chart-'+i.id===location.hash)
    if(item)show(item)
    else if(/^#chart-\d+$/.test(location.hash)){
      $('total').textContent='该作品暂未收录或已下架'
      meta(null)
    }
  }catch{
    $('total').textContent=''
    $('empty').hidden=false
    $('empty').textContent='暂时无法加载图库，请刷新重试。'
  }
}
load()
