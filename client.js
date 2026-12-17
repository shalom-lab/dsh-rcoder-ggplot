window.__ModuleLoader__.load({
  id: 'dsh-rcoder-ggplot',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'rcoder'
    // BEGIN GENERATED R HIGHLIGHTER
    const highlightR = (() => { var RcoderSyntax=(()=>{var $=Object.defineProperty;var ee=Object.getOwnPropertyDescriptor;var ae=Object.getOwnPropertyNames;var re=Object.prototype.hasOwnProperty;var ne=(h,c)=>{for(var b in c)$(h,b,{get:c[b],enumerable:!0})},te=(h,c,b,L)=>{if(c&&typeof c=="object"||typeof c=="function")for(let y of ae(c))!re.call(h,y)&&y!==b&&$(h,y,{get:()=>c[y],enumerable:!(L=ee(c,y))||L.enumerable});return h};var ie=h=>te($({},"__esModule",{value:!0}),h);var ue={};ne(ue,{highlightR:()=>le});var w=(()=>{let h={exports:{}},c=void 0,b=void 0;var L=typeof c<"u"?c:typeof WorkerGlobalScope<"u"&&b instanceof WorkerGlobalScope?b:{};var y=(function(v){var B=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,N=0,C={},i={manual:v.Prism&&v.Prism.manual,disableWorkerMessageHandler:v.Prism&&v.Prism.disableWorkerMessageHandler,util:{encode:function a(e){return e instanceof x?new x(e.type,a(e.content),e.alias):Array.isArray(e)?e.map(a):e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(a){return Object.prototype.toString.call(a).slice(8,-1)},objId:function(a){return a.__id||Object.defineProperty(a,"__id",{value:++N}),a.__id},clone:function a(e,r){r=r||{};var n,t;switch(i.util.type(e)){case"Object":if(t=i.util.objId(e),r[t])return r[t];n={},r[t]=n;for(var l in e)e.hasOwnProperty(l)&&(n[l]=a(e[l],r));return n;case"Array":return t=i.util.objId(e),r[t]?r[t]:(n=[],r[t]=n,e.forEach(function(g,u){n[u]=a(g,r)}),n);default:return e}},getLanguage:function(a){for(;a;){var e=B.exec(a.className);if(e)return e[1].toLowerCase();a=a.parentElement}return"none"},setLanguage:function(a,e){a.className=a.className.replace(RegExp(B,"gi"),""),a.classList.add("language-"+e)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(n){var a=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(n.stack)||[])[1];if(a){var e=document.getElementsByTagName("script");for(var r in e)if(e[r].src==a)return e[r]}return null}},isActive:function(a,e,r){for(var n="no-"+e;a;){var t=a.classList;if(t.contains(e))return!0;if(t.contains(n))return!1;a=a.parentElement}return!!r}},languages:{plain:C,plaintext:C,text:C,txt:C,extend:function(a,e){var r=i.util.clone(i.languages[a]);for(var n in e)r[n]=e[n];return r},insertBefore:function(a,e,r,n){n=n||i.languages;var t=n[a],l={};for(var g in t)if(t.hasOwnProperty(g)){if(g==e)for(var u in r)r.hasOwnProperty(u)&&(l[u]=r[u]);r.hasOwnProperty(g)||(l[g]=t[g])}var o=n[a];return n[a]=l,i.languages.DFS(i.languages,function(s,m){m===o&&s!=a&&(this[s]=l)}),l},DFS:function a(e,r,n,t){t=t||{};var l=i.util.objId;for(var g in e)if(e.hasOwnProperty(g)){r.call(e,g,e[g],n||g);var u=e[g],o=i.util.type(u);o==="Object"&&!t[l(u)]?(t[l(u)]=!0,a(u,r,null,t)):o==="Array"&&!t[l(u)]&&(t[l(u)]=!0,a(u,r,g,t))}}},plugins:{},highlightAll:function(a,e){i.highlightAllUnder(document,a,e)},highlightAllUnder:function(a,e,r){var n={callback:r,container:a,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};i.hooks.run("before-highlightall",n),n.elements=Array.prototype.slice.apply(n.container.querySelectorAll(n.selector)),i.hooks.run("before-all-elements-highlight",n);for(var t=0,l;l=n.elements[t++];)i.highlightElement(l,e===!0,n.callback)},highlightElement:function(a,e,r){var n=i.util.getLanguage(a),t=i.languages[n];i.util.setLanguage(a,n);var l=a.parentElement;l&&l.nodeName.toLowerCase()==="pre"&&i.util.setLanguage(l,n);var g=a.textContent,u={element:a,language:n,grammar:t,code:g};function o(m){u.highlightedCode=m,i.hooks.run("before-insert",u),u.element.innerHTML=u.highlightedCode,i.hooks.run("after-highlight",u),i.hooks.run("complete",u),r&&r.call(u.element)}if(i.hooks.run("before-sanity-check",u),l=u.element.parentElement,l&&l.nodeName.toLowerCase()==="pre"&&!l.hasAttribute("tabindex")&&l.setAttribute("tabindex","0"),!u.code){i.hooks.run("complete",u),r&&r.call(u.element);return}if(i.hooks.run("before-highlight",u),!u.grammar){o(i.util.encode(u.code));return}if(e&&v.Worker){var s=new Worker(i.filename);s.onmessage=function(m){o(m.data)},s.postMessage(JSON.stringify({language:u.language,code:u.code,immediateClose:!0}))}else o(i.highlight(u.code,u.grammar,u.language))},highlight:function(a,e,r){var n={code:a,grammar:e,language:r};if(i.hooks.run("before-tokenize",n),!n.grammar)throw new Error('The language "'+n.language+'" has no grammar.');return n.tokens=i.tokenize(n.code,n.grammar),i.hooks.run("after-tokenize",n),x.stringify(i.util.encode(n.tokens),n.language)},tokenize:function(a,e){var r=e.rest;if(r){for(var n in r)e[n]=r[n];delete e.rest}var t=new Z;return I(t,t.head,a),F(a,t,e,t.head,0),Q(t)},hooks:{all:{},add:function(a,e){var r=i.hooks.all;r[a]=r[a]||[],r[a].push(e)},run:function(a,e){var r=i.hooks.all[a];if(!(!r||!r.length))for(var n=0,t;t=r[n++];)t(e)}},Token:x};v.Prism=i;function x(a,e,r,n){this.type=a,this.content=e,this.alias=r,this.length=(n||"").length|0}x.stringify=function a(e,r){if(typeof e=="string")return e;if(Array.isArray(e)){var n="";return e.forEach(function(o){n+=a(o,r)}),n}var t={type:e.type,content:a(e.content,r),tag:"span",classes:["token",e.type],attributes:{},language:r},l=e.alias;l&&(Array.isArray(l)?Array.prototype.push.apply(t.classes,l):t.classes.push(l)),i.hooks.run("wrap",t);var g="";for(var u in t.attributes)g+=" "+u+'="'+(t.attributes[u]||"").replace(/"/g,"&quot;")+'"';return"<"+t.tag+' class="'+t.classes.join(" ")+'"'+g+">"+t.content+"</"+t.tag+">"};function D(a,e,r,n){a.lastIndex=e;var t=a.exec(r);if(t&&n&&t[1]){var l=t[1].length;t.index+=l,t[0]=t[0].slice(l)}return t}function F(a,e,r,n,t,l){for(var g in r)if(!(!r.hasOwnProperty(g)||!r[g])){var u=r[g];u=Array.isArray(u)?u:[u];for(var o=0;o<u.length;++o){if(l&&l.cause==g+","+o)return;var s=u[o],m=s.inside,O=!!s.lookbehind,U=!!s.greedy,V=s.alias;if(U&&!s.pattern.global){var X=s.pattern.toString().match(/[imsuy]*$/)[0];s.pattern=RegExp(s.pattern.source,X+"g")}for(var k=s.pattern||s,f=n.next,p=t;f!==e.tail&&!(l&&p>=l.reach);p+=f.value.length,f=f.next){var E=f.value;if(e.length>a.length)return;if(!(E instanceof x)){var _=1,d;if(U){if(d=D(k,p,a,O),!d||d.index>=a.length)break;var z=d.index,Y=d.index+d[0].length,A=p;for(A+=f.value.length;z>=A;)f=f.next,A+=f.value.length;if(A-=f.value.length,p=A,f.value instanceof x)continue;for(var S=f;S!==e.tail&&(A<Y||typeof S.value=="string");S=S.next)_++,A+=S.value.length;_--,E=a.slice(p,A),d.index-=p}else if(d=D(k,0,E,O),!d)continue;var z=d.index,M=d[0],T=E.slice(0,z),J=E.slice(z+M.length),q=p+E.length;l&&q>l.reach&&(l.reach=q);var R=f.prev;T&&(R=I(e,R,T),p+=T.length),K(e,R,_);var j=new x(g,m?i.tokenize(M,m):M,V,M);if(f=I(e,R,j),J&&I(e,f,J),_>1){var H={cause:g+","+o,reach:q};F(a,e,r,f.prev,p,H),l&&H.reach>l.reach&&(l.reach=H.reach)}}}}}}function Z(){var a={value:null,prev:null,next:null},e={value:null,prev:a,next:null};a.next=e,this.head=a,this.tail=e,this.length=0}function I(a,e,r){var n=e.next,t={value:r,prev:e,next:n};return e.next=t,n.prev=t,a.length++,t}function K(a,e,r){for(var n=e.next,t=0;t<r&&n!==a.tail;t++)n=n.next;e.next=n,n.prev=e,a.length-=t}function Q(a){for(var e=[],r=a.head.next;r!==a.tail;)e.push(r.value),r=r.next;return e}if(!v.document)return v.addEventListener&&(i.disableWorkerMessageHandler||v.addEventListener("message",function(a){var e=JSON.parse(a.data),r=e.language,n=e.code,t=e.immediateClose;v.postMessage(i.highlight(n,i.languages[r],r)),t&&v.close()},!1)),i;var P=i.util.currentScript();P&&(i.filename=P.src,P.hasAttribute("data-manual")&&(i.manual=!0));function W(){i.manual||i.highlightAll()}if(!i.manual){var G=document.readyState;G==="loading"||G==="interactive"&&P&&P.defer?document.addEventListener("DOMContentLoaded",W):c.requestAnimationFrame?c.requestAnimationFrame(W):c.setTimeout(W,16)}return i})(L);return typeof h<"u"&&h.exports&&(h.exports=y),typeof global<"u"&&(global.Prism=y),h.exports})();w.languages.r={comment:/#.*/,string:{pattern:/(['"])(?:\\.|(?!\1)[^\\\r\n])*\1/,greedy:!0},"percent-operator":{pattern:/%[^%\s]*%/,alias:"operator"},boolean:/\b(?:FALSE|TRUE)\b/,ellipsis:/\.\.(?:\.|\d+)/,number:[/\b(?:Inf|NaN)\b/,/(?:\b0x[\dA-Fa-f]+(?:\.\d*)?|\b\d+(?:\.\d*)?|\B\.\d+)(?:[EePp][+-]?\d+)?[iL]?/],keyword:/\b(?:NA|NA_character_|NA_complex_|NA_integer_|NA_real_|NULL|break|else|for|function|if|in|next|repeat|while)\b/,operator:/->?>?|<(?:=|<?-)?|[>=!]=?|::?|&&?|\|\|?|[+*\/^$@~]/,punctuation:/[(){}\[\],;]/};w.languages.r.string=[{pattern:/\b[rR](["'])(-*)\([\s\S]*?\)\2\1/,greedy:!0},{pattern:/\b[rR](["'])(-*)\[[\s\S]*?\]\2\1/,greedy:!0},{pattern:/\b[rR](["'])(-*)\{[\s\S]*?\}\2\1/,greedy:!0},w.languages.r.string];w.languages.insertBefore("r","operator",{function:/(?:\b[a-zA-Z_][\w.]*|`[^`]+`)(?=\s*\()/,parameter:/\b[a-zA-Z_][\w.]*(?=\s*=(?!=))/});w.languages.r.operator=/<<-|<-|->>|->|\|>|:::?|==|!=|<=|>=|&&|\|\||[-+*/^$@~<>=!&|?:]/;var le=h=>w.highlight(h,w.languages.r,"r");return ie(ue);})();
/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */

return RcoderSyntax.highlightR })()
    // END GENERATED R HIGHLIGHTER
    const CHART_LIBRARY_API = 'https://rcoder-chart-library.shalom-lab.workers.dev'

    const ZH = {
      uiLanguage: 'zh',
      storageWarning: "本地存储不可用或保存失败。请在离开前导出对话并下载作品。",
      streamInterrupted: "回复中断，请重试。",
      localPathWarning: "投稿代码包含本地路径，请改为相对路径并检查隐私信息。",
      submissionCode: "投稿用 R 代码（修改不影响原作品）",
      dataNotice: "文件保存在本机。文件路径、列名和部分内容会发给所选模型。",
      cacheIncomplete: "部分内容未能缓存，可刷新重试。",
      runNotice: "生成的 R 代码以你的本机权限运行。可在设置中关闭自动运行和自动安装。",
      defaultImagePrompt: '请复刻这张图。',
      defaultDataPrompt: '请分析这份数据。',
      chatTab: '对话',
      libraryTab: '共创',
      libraryAll: '全部图集',
      libraryTags: '全部标签',
      tagFilters: '标签筛选',
      libraryEmpty: '暂无符合条件的已发布图表',
      libraryError: '同步失败，本地缓存已保留。请检查网络或浏览器存储空间后刷新。',
      partialCode: '部分预览',
      lastSynced: '上次同步',
      notSynced: '尚未同步',
      libraryPreview: '接口仅提供部分 R 代码，以下为预览',
      librarySearch: '搜索标题或标签…',

      selectionMode: '选择',
      endSelection: '完成选择',
      nickname: '默认昵称',
      nicknameHint: '最多 6 个中文或 12 个英文字符，可留空。',
      nicknameTooLong: '昵称过长，请在设置中修改：最多 6 个中文或 12 个英文字符。',
      nicknameEmpty: '未设置昵称',
      nicknameSaveFailed: '昵称保存失败，请检查浏览器存储权限',
      downloadFailed: '图片下载失败，请检查网络或图片跨域权限',
      nav: 'Rcoder 作图',
      title: 'Rcoder 作图',
      tagline: 'R 图表复刻',
      emptyTitle: '把一张图，变成可运行的 R 代码',
      emptySubtitle: '上传参考图或数据文件并补充说明。Rcoder 会识别图表结构、读取数据，生成可运行的 R 代码，并在你的本地 R 中渲染结果。',
      emptyHint: '也可以直接拖入图片 / CSV / Excel / TXT，或按 Ctrl+V 粘贴截图',
      trySample: '用示例图试试',
      sampleLoading: '加载示例…',
      samplePrompt: '请复刻这张图，保持配色、标题和版式。',
      example1: '复刻这张图的版式和配色',
      example2: '生成可直接运行的 ggplot2 代码',
      example3: '把这张图改成适合论文发表的样式',
      placeholder: '描述你想复刻的图表，或想对数据/文本做的分析…',
      send: '发送',
      stop: '停止',
      attach: '添加图片/表格/文本',
      remove: '移除',
      settings: 'Rcoder 设置',
      settingsUnavailable: '宿主设置尚未就绪，请从 DSH 设置中打开 Rcoder 设置。',
      settingsFile: '本地配置文件',
      newChat: '新对话',
      rReady: 'R 已就绪',
      rMissing: '未配置 R',
      rChecking: '检测中',
      you: '你',
      assistant: 'Rcoder',
      copy: '复制',
      copied: '已复制',
      copyImage: '复制图片',
      attachImage: '发送到聊天框',
      imageAttached: '已加入输入框附件',
      imageLimit: '最多添加 4 张图片，请先移除一张',
      receivedOutput: '已接收输出字符',
      refinementRound: '微调轮次',
      morePlots: '另有 $1 张图',
      copyCode: '复制代码',
      collapse: '收起代码',
      expand: '展开代码',
      imageCopied: '图片已复制到剪贴板',
      codeCopied: '代码已复制到剪贴板',
      copyFailed: '复制失败，请检查剪贴板权限',
      run: '运行',
      running: '运行中…',
      code: 'R 代码',
      output: '运行输出',
      plot: '渲染结果',
      download: '下载图片',
      noPlot: '代码运行成功，但没有产生图形。请确认脚本最后打印了图表。',
      runOk: '运行成功',
      runFail: '运行失败',
      runSkipped: '已生成代码（未自动运行）',
      thinking: '正在分析图表…',
      generationDetails: '生成过程',
      executing: '正在本地 R 中渲染…',
      repairing: '运行失败，正在自动修复…',
      reviewing: '正在比对参考图与生成图…',
      refining: '正在根据视觉差异微调并重画（最多两次）…',
      reRunning: '正在重新渲染…',
      coding: '正在补全 R 代码…',
      ready: '代码已生成',
      stopped: '已停止',
      error: '出错了',
      retry: '重试',
      warning: '提示',
      clear: '清空全部对话',
      confirm: '确认',
      cancel: '取消',
      continue: '继续',
      delete: '删除',
      loading: '加载中…',
      close: '关闭',
      save: '保存',
      saving: '保存中…',
      saved: '已保存',
      test: '测试',
      testing: '测试中…',
      detect: '自动检测',
      detecting: '检测中…',
      pathLabel: 'R 安装目录',
      pathHint: '选择包含 bin\\Rscript.exe 的目录，也可以直接填写 Rscript.exe 的完整路径。',
      autoRun: '生成代码后自动在本机运行',
      visualRefinement: '自动比对并微调参考图',
      timeout: '执行超时（秒）',
      candidates: '检测到的 R',
      use: '使用',
      settingsIntro: 'Rcoder 使用你本机的 R 来渲染代码。设置保存在插件目录下的 .rcoder/settings.json，保存时自动创建。',
      about: '关于',
      aboutText: 'Rcoder 是一个 R 图表复刻工作台：上传参考图、用自然语言描述要求，生成可运行的 R 代码，并调用本地 R 渲染 PNG。AI 对图表的理解可能有偏差，请核对代码和输出。',
      failedRequest: '请求失败',
      rNotFound: '还没有找到本地 R，请先在设置中选择 R 安装目录。',
      imageOnly: '请先添加一张参考图，或输入文字说明。',
      model: '模型',
      selectModel: '选择模型',
      searchModels: '搜索模型或服务商…',
      reasoningEffort: '推理档位',
      modelDefaultEffort: '模型默认档位',
      modelUnavailable: '当前选择已不可用，请重新选择',
      noModels: '没有匹配的可用模型',
      textOnly: '仅文本',
      modelNeedsVision: '当前模型不支持图片，请选择视觉模型',
      vision: '视觉',
      visionUnknown: '未知',
      noVision: '默认模型未声明视觉能力，图片细节可能无法识别。',
      uiError: '界面渲染出错',
      conversation: '对话',
      emptyConversation: '还没有对话。',
      conversations: '对话列表',
      searchConversations: '搜索对话…',
      noConversations: '还没有对话，点 + 新建',
      noSearchResults: '没有匹配的对话',
      exportConversation: '导出对话 (.md)',
      exportFailed: '导出失败，请重试。',
      deleteConversation: '删除对话',
      deleteConfirm: '删除这个对话及其本地作品？已投稿到共创的图表不受影响，此操作不可撤销。',
      messageCount: '条消息',
      gallery: '本次作品',
      uncategorized: '未分类',
      submitChart: '投稿到共创库',
      sharePlugin: '分享 Rcoder 插件',
      openGallerySite: '打开网页版共创图库',
      copyIntro: '复制推荐语',
      shareIntro: '让 AI 帮您做 R 语言图表。把参考图发给 Rcoder，就能复刻图表，拿到可编辑的 R 代码。',
      shareStar: '如果觉得好用，欢迎在 GitHub 点个 Star！',
      shareInstall: '在 DeepSeek Harness 中打开「插件管理 → 添加插件 → npm 来源」，输入 dsh-rcoder-ggplot 即可安装。',
      copyLink: '复制链接',
      weibo: '微博',
      submitChartHint: '核对后直接提交图片和 R 代码，等待管理员审核。',
      chartTitle: '标题（最多 10 字）',
      chartCategory: '分类',
      chartTags: '标签（逗号分隔，最多 3 个）',
      chartSubmitter: '投稿人（可选）',
      author: '投稿人',
      anonymous: '匿名',
      submit: '提交投稿',
      submitting: '正在提交…',
      submitted: '提交成功，等待审核',
      submitFailed: '投稿失败',
      submitNetworkError: '网络请求失败或超时，无法确认是否已提交；请勿立即重复投稿。',
      submitImageLimit: '图片须大于 0 且不超过 2MB，请先导出更小的图片。',
      submitImageType: '投稿仅支持 PNG、JPG/JPEG、静态 WebP。',
      submitFieldsInvalid: '请填写标题（最多 10 字）、分类（最多 40 字）和 R 代码（最多 128KB）；标签最多 3 个，每个最多 40 字，投稿人最多 6 个中文或 12 个英文字符。',
      galleryEmpty: '生成的图和 R 代码会出现在这里',
      selectAll: '全选',
      clearSelection: '取消选择',
      downloadSelected: '下载选中',
      downloadAll: '下载全部',
      deleteSelected: '删除',
      deleteArtifactsConfirm: '删除选中的本地作品及对应提问？已投稿到共创的图表不受影响，此操作不可撤销。',
      generatingNoDelete: '生成中暂不能删除作品。',
      downloadZip: '下载 ZIP',
      view: '查看',
      codeLines: '行代码',
      imagesCount: '张图',
      selectedCount: '已选',
      clearConfirm: '删除全部本地对话及其作品？已投稿到共创的图表不受影响，此操作不可撤销。',
      openConversations: '展开对话列表',
      closeConversations: '收起对话列表',
      openGallery: '展开本次作品',
      closeGallery: '收起本次作品',
      artifact: '作品',
      image: '图片',
      previous: '上一张',
      next: '下一张',
      userImage: '用户上传',
      generatedImage: '生成图片',
      zoomImage: '点击放大',
      imageViewer: '图片预览',
      packagesHint: '自动安装缺失 R 包：运行报错缺少包时，会从 CRAN 安装并自动重跑。',
      installPackage: '安装 R 包',
      installingPackages: '正在安装 R 包',
      installed: '已安装',
      installFailed: '安装失败',
      refresh: '刷新',
      autoInstall: '自动安装缺失包',
      cranMirror: 'CRAN 镜像',
      autoInstalled: '已自动安装',
      busyConfirm: '当前正在生成回复，继续操作会停止生成。确定继续吗？',
      notImage: '只能上传图片文件。',
      someSkipped: '部分文件已跳过：支持图片（≤10MB）和 CSV/TSV/XLSX/XLS/TXT（≤25MB）。',
      characters: '字符',
    }

    const EN = {
      uiLanguage: 'en',
      storageWarning: "Local storage is unavailable or a save failed. Export the chat and download your charts before leaving.",
      streamInterrupted: "Response interrupted. Please retry.",
      localPathWarning: "Replace local paths with relative paths and check for private data before submitting.",
      submissionCode: "R code for submission (original unchanged)",
      dataNotice: "Files stay local. Paths, column names and previews go to the selected model.",
      cacheIncomplete: "Some items could not be cached. Refresh to retry.",
      runNotice: "R code runs with your local permissions. Settings let you disable automatic execution and package installation.",
      defaultImagePrompt: 'Please recreate this chart.',
      defaultDataPrompt: 'Please analyze this data file.',
      chatTab: 'Chat',
      libraryTab: 'Community',
      libraryAll: 'All charts',
      libraryTags: 'All tags',
      tagFilters: 'Filter by tags',
      libraryEmpty: 'No published charts match these filters',
      libraryError: 'Sync failed; the local cache was kept. Check your connection or browser storage and refresh.',
      partialCode: 'Partial preview',
      lastSynced: 'Last synced',
      notSynced: 'Not synced yet',
      libraryPreview: 'Only a partial R code preview is available',
      librarySearch: 'Search titles or tags…',

      selectionMode: 'Select',
      endSelection: 'Done selecting',
      nickname: 'Default nickname',
      nicknameHint: 'Up to 6 Chinese or 12 English characters. Optional.',
      nicknameTooLong: 'Nickname too long. Edit it in settings: up to 6 Chinese or 12 English characters.',
      nicknameEmpty: 'No nickname set',
      nicknameSaveFailed: 'Could not save nickname. Check browser storage permissions.',
      downloadFailed: 'Image download failed. Check your connection or image CORS permissions.',
      nav: 'Rcoder Charts',
      title: 'Rcoder Charts',
      tagline: 'R chart replication',
      emptyTitle: 'Turn a chart image into runnable R code',
      emptySubtitle: 'Upload a reference chart or data file and describe the result. Rcoder inspects the chart, reads the data, writes R code, and renders it with your local R.',
      emptyHint: 'Drop images / CSV / Excel / TXT here, or press Ctrl+V to paste a screenshot',
      trySample: 'Try a sample chart',
      sampleLoading: 'Loading sample…',
      samplePrompt: 'Replicate this chart, keeping its palette, title, and layout.',
      example1: 'Replicate this layout and palette',
      example2: 'Generate runnable ggplot2 code',
      example3: 'Restyle this chart for a journal figure',
      placeholder: 'Describe the chart to replicate, or the analysis you want on the data/text…',
      send: 'Send',
      stop: 'Stop',
      attach: 'Add image / table / text',
      remove: 'Remove',
      settings: 'Rcoder settings',
      settingsUnavailable: 'Host settings are not ready. Open Rcoder settings from DSH Settings.',
      settingsFile: 'Local configuration file',
      newChat: 'New chat',
      rReady: 'R ready',
      rMissing: 'R not configured',
      rChecking: 'Checking',
      you: 'You',
      assistant: 'Rcoder',
      copy: 'Copy',
      copied: 'Copied',
      copyImage: 'Copy image',
      attachImage: 'Add to chat composer',
      imageAttached: 'Added to composer attachments',
      imageLimit: 'Up to 4 images; remove one first',
      receivedOutput: 'output characters received',
      refinementRound: 'Refinement round',
      morePlots: '+$1 more plot(s)',
      copyCode: 'Copy code',
      collapse: 'Collapse code',
      expand: 'Expand code',
      imageCopied: 'Image copied to clipboard',
      codeCopied: 'Code copied to clipboard',
      copyFailed: 'Copy failed — check clipboard permission',
      run: 'Run',
      running: 'Running…',
      code: 'R code',
      output: 'Output',
      plot: 'Rendered plot',
      download: 'Download image',
      noPlot: 'The code ran but produced no plot. Make sure the script prints the chart.',
      runOk: 'Succeeded',
      runFail: 'Failed',
      runSkipped: 'Code generated (not run)',
      thinking: 'Inspecting the chart…',
      generationDetails: 'Generation progress',
      executing: 'Rendering with local R…',
      repairing: 'Run failed — repairing automatically…',
      reviewing: 'Comparing reference and rendered charts…',
      refining: 'Refining and rendering from visual differences (up to two edits)…',
      reRunning: 'Rendering the repaired script…',
      coding: 'Writing the R code…',
      ready: 'Code ready',
      stopped: 'Stopped',
      error: 'Error',
      retry: 'Retry',
      warning: 'Notice',
      clear: 'Clear all chats',
      confirm: 'Confirm',
      cancel: 'Cancel',
      continue: 'Continue',
      delete: 'Delete',
      loading: 'Loading…',
      close: 'Close',
      save: 'Save',
      saving: 'Saving…',
      saved: 'Saved',
      test: 'Test',
      testing: 'Testing…',
      detect: 'Auto-detect',
      detecting: 'Detecting…',
      pathLabel: 'R installation folder',
      pathHint: 'Choose the folder that contains bin\\Rscript.exe, or paste the full path to Rscript.exe.',
      autoRun: 'Run generated code with local R automatically',
      visualRefinement: 'Compare and refine against the reference automatically',
      timeout: 'Timeout (seconds)',
      candidates: 'Detected R installations',
      use: 'Use',
      settingsIntro: 'Rcoder renders code with your local R. Settings are stored in .rcoder/settings.json under the plugin directory, created when you save.',
      about: 'About',
      aboutText: 'Rcoder is a chart-replication workbench: upload a reference image, describe the result, get runnable R code, and render a PNG with local R. Model interpretation can be imperfect — check the code and output.',
      failedRequest: 'Request failed',
      rNotFound: 'No local R found. Choose your R installation folder in settings.',
      imageOnly: 'Add a reference image or type an instruction first.',
      model: 'Model',
      selectModel: 'Select model',
      searchModels: 'Search models or providers…',
      reasoningEffort: 'Reasoning effort',
      modelDefaultEffort: 'Model default effort',
      modelUnavailable: 'Selection unavailable; choose another model',
      noModels: 'No matching models available',
      textOnly: 'Text only',
      modelNeedsVision: 'Select a vision model to use images',
      vision: 'Vision',
      visionUnknown: 'unknown',
      noVision: 'The default model does not declare image input, so visual details may be missed.',
      uiError: 'Rcoder UI error',
      conversation: 'Conversation',
      emptyConversation: 'No conversation yet.',
      conversations: 'Conversations',
      searchConversations: 'Search conversations…',
      noConversations: 'No conversations yet — press + to start',
      noSearchResults: 'No matching conversations',
      exportConversation: 'Export chat (.md)',
      exportFailed: 'Export failed. Please try again.',
      deleteConversation: 'Delete conversation',
      deleteConfirm: 'Delete this conversation and its local artifacts? Submitted charts are unaffected. This cannot be undone.',
      messageCount: 'messages',
      gallery: 'Conversation creations',
      uncategorized: 'Uncategorized',
      submitChart: 'Submit to shared library',
      sharePlugin: 'Share the Rcoder plugin',
      openGallerySite: 'Open the community gallery online',
      copyIntro: 'Copy message',
      shareIntro: 'Let AI help you plot in R. Send Rcoder a chart image, adjust the colors in chat and get editable R code.',
      shareStar: 'If you find Rcoder useful, give it a star on GitHub!',
      shareInstall: 'In DeepSeek Harness, go to Plugins → Add plugin → npm and install dsh-rcoder-ggplot.',
      copyLink: 'Copy link',
      weibo: 'Weibo',
      submitChartHint: 'Review the image and R code before submitting for administrator approval.',
      chartTitle: 'Title (up to 10 characters)',
      chartCategory: 'Category',
      chartTags: 'Tags (comma-separated, up to 3)',
      chartSubmitter: 'Submitter (optional)',
      author: 'By',
      anonymous: 'Anonymous',
      submit: 'Submit chart',
      submitting: 'Submitting…',
      submitted: 'Submitted, awaiting approval',
      submitFailed: 'Submission failed',
      submitNetworkError: 'Request failed or timed out. Submission status is unknown; avoid immediately submitting again.',
      submitImageLimit: 'The image must be non-empty and no larger than 2MB. Export a smaller image first.',
      submitImageType: 'Submissions support PNG, JPG/JPEG and static WebP only.',
      submitFieldsInvalid: 'Enter a title (up to 10 characters), category (40), and R code (128KB); up to 3 tags of 40 characters each, and an optional submitter of 6 Chinese or 12 English characters.',
      galleryEmpty: 'Generated plots and R code will appear here',
      selectAll: 'Select all',
      clearSelection: 'Clear selection',
      downloadSelected: 'Download selected',
      downloadAll: 'Download all',
      deleteSelected: 'Delete',
      deleteArtifactsConfirm: 'Delete the selected local artifacts and their prompts? Submitted community charts are unaffected. This cannot be undone.',
      generatingNoDelete: 'Artifacts cannot be deleted while a reply is generating.',
      downloadZip: 'Download ZIP',
      view: 'View',
      codeLines: 'lines of code',
      imagesCount: 'images',
      selectedCount: 'selected',
      clearConfirm: 'Delete all local conversations and their artifacts? Submitted community charts are unaffected. This cannot be undone.',
      openConversations: 'Expand conversations',
      closeConversations: 'Collapse conversations',
      openGallery: 'Expand conversation creations',
      closeGallery: 'Close conversation creations',
      artifact: 'Artifact',
      image: 'Image',
      previous: 'Previous',
      next: 'Next',
      userImage: 'User upload',
      generatedImage: 'Generated plot',
      zoomImage: 'Click to zoom',
      imageViewer: 'Image preview',
      packagesHint: 'Missing R packages are installed from CRAN automatically, then the code runs again.',
      installPackage: 'Install R package',
      installingPackages: 'Installing R packages',
      installed: 'Installed',
      installFailed: 'Install failed',
      refresh: 'Refresh',
      autoInstall: 'Auto-install missing packages',
      cranMirror: 'CRAN mirror',
      autoInstalled: 'Auto-installed',
      busyConfirm: 'A reply is still generating. Continuing will stop it. Continue?',
      notImage: 'Only image files are supported.',
      someSkipped: 'Some files were skipped: images up to 10MB and CSV/TSV/XLSX/XLS/TXT up to 25MB.',
      characters: 'chars',
    }



    const COLORS = {
      base: 'var(--dsw-alias-bg-base)',
      layer1: 'var(--dsw-alias-bg-layer-1)',
      layer2: 'var(--dsw-alias-bg-layer-2)',
      overlay: 'var(--dsw-alias-bg-overlay)',
      border: 'var(--dsw-alias-border-l1)',
      border2: 'var(--dsw-alias-border-l2)',
      brand: 'var(--dsw-alias-brand-primary)',
      text: 'var(--dsw-alias-label-primary)',
      sub: 'var(--dsw-alias-label-secondary)',
      error: 'var(--dsw-alias-state-error-primary)',
      warn: 'var(--dsw-alias-state-warn-primary)',
      success: 'var(--dsw-alias-state-success-primary)',
      idle: 'var(--dsw-alias-state-idle-primary)',
    }

    // BEGIN GENERATED EXTRA LOCALES
    const EXTRA_LOCALES = {
  "ja": {
    "openGallerySite": "ウェブ版の共有ギャラリーを開く",
    "shareStar": "気に入ったら GitHub でスターをお願いします！",
    "copyIntro": "紹介文をコピー",
    "shareIntro": "Rcoder に参考図を送ると、編集できる R コードが生成され、手元のパソコンで作図できます。",
    "shareInstall": "DeepSeek Harness で「プラグイン → プラグインを追加 → npm」を開き、dsh-rcoder-ggplot をインストールしてください。",
    "sharePlugin": "Rcoder プラグインを共有",
    "copyLink": "リンクをコピー",
    "weibo": "Weibo",
    "defaultImagePrompt": "この図を再現してください。",
    "visualRefinement": "参照画像と自動比較して調整",
    "defaultDataPrompt": "このデータを分析してください。",
    "chatTab": "チャット",
    "libraryTab": "コミュニティ",
    "libraryAll": "すべての図",
    "libraryTags": "すべてのタグ",
    "tagFilters": "タグで絞り込み",
    "libraryEmpty": "条件に合う公開済みの図はありません",
    "libraryError": "同期に失敗しました。キャッシュは保持されています。接続と保存領域を確認して更新してください。",
    "partialCode": "一部プレビュー",
    "lastSynced": "最終同期",
    "notSynced": "未同期",
    "libraryPreview": "R コードの一部のみを表示しています",
    "librarySearch": "タイトルやタグを検索…",
    "selectionMode": "選択",
    "endSelection": "選択を終了",
    "nickname": "既定のニックネーム",
    "nicknameHint": "ASCII は 12 文字、その他は 6 文字まで。空欄可。",
    "nicknameTooLong": "長すぎます。設定で ASCII 12 文字／その他 6 文字以内にしてください。",
    "nicknameEmpty": "ニックネーム未設定",
    "nicknameSaveFailed": "保存できません。ブラウザーの保存権限を確認してください",
    "downloadFailed": "画像を取得できません。接続と CORS 設定を確認してください",
    "tagline": "R で図を再現",
    "emptyTitle": "画像から実行可能な R コードへ",
    "emptySubtitle": "参考図やデータと要望を入力してください。Rcoder が構造とデータを読み取り、R コードを生成してローカルの R で描画します。",
    "emptyHint": "画像・CSV・Excel・TXT をドロップ、または Ctrl+V で画像を貼り付け",
    "trySample": "サンプルを試す",
    "sampleLoading": "サンプルを読み込み中…",
    "samplePrompt": "色、タイトル、レイアウトを保ってこの図を再現してください。",
    "example1": "図のレイアウトと配色を再現",
    "example2": "実行可能な ggplot2 コードを生成",
    "example3": "論文向けの図に整える",
    "placeholder": "再現したい図やデータ・テキストの分析内容を入力…",
    "send": "送信",
    "stop": "停止",
    "attach": "画像・表・テキストを追加",
    "remove": "削除",
    "settings": "Rcoder 設定",
    "settingsUnavailable": "ホスト設定の準備ができていません。DSH の設定から Rcoder を開いてください。",
    "settingsFile": "ローカル設定ファイル",
    "newChat": "新しいチャット",
    "rReady": "R 準備完了",
    "rMissing": "R 未設定",
    "rChecking": "確認中",
    "you": "あなた",
    "copy": "コピー",
    "copied": "コピー済み",
    "copyImage": "画像をコピー",
    "attachImage": "チャットに添付",
    "imageAttached": "入力欄に添付しました",
    "imageLimit": "画像は最大 4 枚です。先に 1 枚削除してください",
    "receivedOutput": "出力文字受信済み",
    "refinementRound": "調整回数",
    "morePlots": "他 $1 枚の図",
    "copyCode": "コードをコピー",
    "collapse": "コードを折りたたむ",
    "expand": "コードを展開",
    "imageCopied": "画像をクリップボードにコピーしました",
    "codeCopied": "コードをクリップボードにコピーしました",
    "copyFailed": "コピーできません。クリップボード権限を確認してください",
    "run": "実行",
    "running": "実行中…",
    "code": "R コード",
    "output": "実行出力",
    "plot": "描画結果",
    "download": "画像をダウンロード",
    "noPlot": "実行されましたが図がありません。スクリプトの最後で図を出力してください。",
    "runOk": "実行成功",
    "runFail": "実行失敗",
    "runSkipped": "コード生成済み（自動実行なし）",
    "thinking": "図を分析中…",
    "generationDetails": "生成の進行状況",
    "executing": "ローカル R で描画中…",
    "repairing": "実行失敗。自動修復中…",
    "reviewing": "参考図と生成図を比較中…",
    "refining": "見た目を調整して再描画中（最大 2 回）…",
    "reRunning": "再描画中…",
    "coding": "R コードを補完中…",
    "ready": "コード生成済み",
    "stopped": "停止しました",
    "error": "エラー",
    "retry": "再試行",
    "warning": "お知らせ",
    "clear": "すべてのチャットを削除",
    "confirm": "確認",
    "cancel": "キャンセル",
    "continue": "続行",
    "delete": "削除",
    "loading": "読み込み中…",
    "close": "閉じる",
    "save": "保存",
    "saving": "保存中…",
    "saved": "保存済み",
    "test": "テスト",
    "testing": "テスト中…",
    "detect": "自動検出",
    "detecting": "検出中…",
    "pathLabel": "R インストール先",
    "pathHint": "bin\\Rscript.exe を含むフォルダーか、Rscript.exe の完全パスを指定してください。",
    "autoRun": "生成後にローカルで自動実行",
    "timeout": "実行タイムアウト（秒）",
    "candidates": "検出された R",
    "use": "使用",
    "settingsIntro": "ローカル R で描画します。設定はプラグイン内の .rcoder/settings.json に保存され、保存時に作成されます。",
    "about": "このプラグインについて",
    "aboutText": "Rcoder は参考図と指示から R コードを生成し、ローカル R で PNG を描画します。AI の解釈には誤りがあり得るため、コードと結果を確認してください。",
    "failedRequest": "リクエスト失敗",
    "rNotFound": "ローカル R が見つかりません。設定でインストール先を選択してください。",
    "imageOnly": "参考図を追加するか、説明を入力してください。",
    "model": "モデル",
    "selectModel": "モデルを選択",
    "searchModels": "モデルやプロバイダーを検索…",
    "reasoningEffort": "推論レベル",
    "modelDefaultEffort": "モデルの既定値",
    "modelUnavailable": "選択したモデルは利用できません。選び直してください",
    "noModels": "該当するモデルはありません",
    "textOnly": "テキストのみ",
    "modelNeedsVision": "画像対応モデルを選択してください",
    "vision": "画像対応",
    "visionUnknown": "不明",
    "noVision": "既定モデルの画像対応が不明なため、図の細部を認識できない可能性があります。",
    "uiError": "画面の表示エラー",
    "conversation": "チャット",
    "emptyConversation": "チャットはまだありません。",
    "conversations": "チャット一覧",
    "searchConversations": "チャットを検索…",
    "noConversations": "まだチャットがありません。+ で作成",
    "noSearchResults": "該当するチャットはありません",
    "deleteConversation": "チャットを削除",
    "deleteConfirm": "このチャットとローカル作品を削除しますか？投稿済みの図には影響しません。元に戻せません。",
    "messageCount": "件のメッセージ",
    "gallery": "今回の作品",
    "uncategorized": "未分類",
    "submitChart": "コミュニティに投稿",
    "submitChartHint": "画像と R コードを確認して送信してください。管理者の承認後に公開されます。",
    "chartTitle": "タイトル（最大 10 文字）",
    "chartCategory": "分類",
    "chartTags": "タグ（コンマ区切り、最大 3 個）",
    "chartSubmitter": "投稿者（任意）",
    "author": "投稿者",
    "anonymous": "匿名",
    "submit": "投稿する",
    "submitting": "送信中…",
    "submitted": "送信済み・承認待ち",
    "submitFailed": "投稿失敗",
    "submitNetworkError": "接続失敗またはタイムアウトのため結果を確認できません。すぐに再送しないでください。",
    "submitImageLimit": "画像は空でなく、2MB 以下である必要があります。",
    "submitImageType": "PNG、JPEG、静止 WebP のみ投稿できます。",
    "submitFieldsInvalid": "タイトル 10 文字、分類 40 文字、コード 128KB 以下。タグは 3 個まで各 40 文字。ニックネームは ASCII 12 文字／その他 6 文字まで。",
    "galleryEmpty": "生成した図と R コードはここに表示されます",
    "selectAll": "すべて選択",
    "clearSelection": "選択解除",
    "downloadSelected": "選択をダウンロード",
    "downloadAll": "すべてダウンロード",
    "deleteSelected": "削除",
    "deleteArtifactsConfirm": "選択したローカル作品と質問を削除しますか？投稿済みの図には影響しません。元に戻せません。",
    "generatingNoDelete": "生成中は作品を削除できません。",
    "downloadZip": "ZIP をダウンロード",
    "view": "表示",
    "codeLines": "行",
    "imagesCount": "枚",
    "selectedCount": "選択済み",
    "clearConfirm": "すべてのローカルチャットと作品を削除しますか？投稿済みの図には影響しません。元に戻せません。",
    "openConversations": "チャット一覧を開く",
    "closeConversations": "チャット一覧を閉じる",
    "openGallery": "今回の作品を開く",
    "closeGallery": "今回の作品を閉じる",
    "artifact": "作品",
    "image": "画像",
    "previous": "前へ",
    "next": "次へ",
    "userImage": "アップロード画像",
    "generatedImage": "生成画像",
    "zoomImage": "クリックして拡大",
    "imageViewer": "画像プレビュー",
    "packagesHint": "不足する R パッケージは CRAN から自動インストールし、再実行します。",
    "installPackage": "R パッケージをインストール",
    "installingPackages": "R パッケージをインストール中",
    "installed": "インストール済み",
    "installFailed": "インストール失敗",
    "refresh": "更新",
    "autoInstall": "不足パッケージを自動インストール",
    "cranMirror": "CRAN ミラー",
    "autoInstalled": "自動インストール済み",
    "busyConfirm": "返信を生成中です。続行すると生成が停止します。続行しますか？",
    "notImage": "画像ファイルのみ対応しています。",
    "someSkipped": "一部をスキップしました。画像は 10MB、CSV/TSV/XLSX/XLS/TXT は 25MB まで。",
    "characters": "文字",
    "exportConversation": "チャットをエクスポート (.md)",
    "exportFailed": "エクスポートに失敗しました。再試行してください。",
    "storageWarning": "保存できません。閉じる前にチャットと図を保存してください。",
    "streamInterrupted": "応答が中断されました。再試行してください。",
    "localPathWarning": "ローカルパスを相対パスに変更し、個人情報を確認してください。",
    "submissionCode": "投稿用 R コード（原本は変更されません）",
    "dataNotice": "ファイルはローカルに保存され、パス・列名・抜粋は選択したモデルに送信されます。",
    "cacheIncomplete": "一部を保存できませんでした。更新して再試行してください。",
    "runNotice": "R はユーザー権限で動作します。自動実行と自動インストールは設定で無効にできます。",
    "uiLanguage": "ja",
    "nav": "Rcoder 作図",
    "title": "Rcoder 作図",
    "assistant": "Rcoder"
  },
  "es": {
    "openGallerySite": "Abrir la galería comunitaria en la web",
    "shareStar": "Si te resulta útil, ¡dale una estrella en GitHub!",
    "copyIntro": "Copiar mensaje",
    "shareIntro": "Dale a Rcoder una imagen de un gráfico para obtener código R editable y dibujarlo en tu equipo.",
    "shareInstall": "En DeepSeek Harness, ve a Plugins → Añadir plugin → npm e instala dsh-rcoder-ggplot.",
    "sharePlugin": "Compartir el complemento Rcoder",
    "copyLink": "Copiar enlace",
    "weibo": "Weibo",
    "defaultImagePrompt": "Recrea este gráfico.",
    "visualRefinement": "Comparar y ajustar automáticamente con la referencia",
    "defaultDataPrompt": "Analiza este archivo de datos.",
    "chatTab": "Chat",
    "libraryTab": "Comunidad",
    "libraryAll": "Todos los gráficos",
    "libraryTags": "Todas las etiquetas",
    "tagFilters": "Filtrar por etiquetas",
    "libraryEmpty": "No hay gráficos publicados que coincidan",
    "libraryError": "No se pudo sincronizar; se conservó la caché. Revisa la conexión y el almacenamiento.",
    "partialCode": "Vista parcial",
    "lastSynced": "Última sincronización",
    "notSynced": "Sin sincronizar",
    "libraryPreview": "Solo se muestra parte del código R",
    "librarySearch": "Buscar título o etiquetas…",
    "selectionMode": "Seleccionar",
    "endSelection": "Finalizar selección",
    "nickname": "Apodo predeterminado",
    "nicknameHint": "Hasta 12 caracteres ASCII o 6 no ASCII. Opcional.",
    "nicknameTooLong": "Acorta el apodo en ajustes: 12 caracteres ASCII o 6 no ASCII.",
    "nicknameEmpty": "Sin apodo",
    "nicknameSaveFailed": "No se pudo guardar el apodo. Revisa los permisos del navegador.",
    "downloadFailed": "No se pudo descargar la imagen. Revisa la conexión y CORS.",
    "tagline": "Recreación de gráficos en R",
    "emptyTitle": "De una imagen a código R ejecutable",
    "emptySubtitle": "Sube una imagen o datos y describe el resultado. Rcoder analiza el gráfico y genera código ejecutable con tu R local.",
    "emptyHint": "Arrastra imágenes, CSV, Excel o TXT, o pega capturas con Ctrl+V",
    "trySample": "Probar ejemplo",
    "sampleLoading": "Cargando ejemplo…",
    "samplePrompt": "Recrea este gráfico conservando colores, título y diseño.",
    "example1": "Recrear el diseño y los colores",
    "example2": "Generar código ggplot2 ejecutable",
    "example3": "Adaptar el gráfico para publicación",
    "placeholder": "Describe el gráfico o el análisis de datos o texto…",
    "send": "Enviar",
    "stop": "Detener",
    "attach": "Adjuntar imagen, tabla o texto",
    "remove": "Quitar",
    "settings": "Ajustes de Rcoder",
    "settingsUnavailable": "Abre Rcoder desde los ajustes de DSH; el panel aún no está listo.",
    "settingsFile": "Archivo de configuración local",
    "newChat": "Nuevo chat",
    "rReady": "R listo",
    "rMissing": "R no configurado",
    "rChecking": "Comprobando",
    "you": "Tú",
    "copy": "Copiar",
    "copied": "Copiado",
    "copyImage": "Copiar imagen",
    "attachImage": "Adjuntar al chat",
    "imageAttached": "Imagen adjuntada",
    "imageLimit": "Máximo 4 imágenes. Quita una primero.",
    "receivedOutput": "caracteres recibidos",
    "refinementRound": "Iteración",
    "morePlots": "+$1 imagen(es) más",
    "copyCode": "Copiar código",
    "collapse": "Contraer código",
    "expand": "Expandir código",
    "imageCopied": "Imagen copiada al portapapeles",
    "codeCopied": "Código copiado al portapapeles",
    "copyFailed": "No se pudo copiar. Revisa los permisos del portapapeles.",
    "run": "Ejecutar",
    "running": "Ejecutando…",
    "code": "Código R",
    "output": "Salida",
    "plot": "Resultado",
    "download": "Descargar imagen",
    "noPlot": "El código se ejecutó sin gráficos. Comprueba que el script los imprima al final.",
    "runOk": "Ejecución correcta",
    "runFail": "Error de ejecución",
    "runSkipped": "Código generado (sin ejecución automática)",
    "thinking": "Analizando el gráfico…",
    "generationDetails": "Progreso de generación",
    "executing": "Renderizando con R local…",
    "repairing": "Falló la ejecución. Reparando…",
    "reviewing": "Comparando el original y el resultado…",
    "refining": "Ajustando diferencias visuales (máximo 2 veces)…",
    "reRunning": "Volviendo a renderizar…",
    "coding": "Completando código R…",
    "ready": "Código generado",
    "stopped": "Detenido",
    "error": "Error",
    "retry": "Reintentar",
    "warning": "Aviso",
    "clear": "Borrar todos los chats",
    "confirm": "Confirmar",
    "cancel": "Cancelar",
    "continue": "Continuar",
    "delete": "Eliminar",
    "loading": "Cargando…",
    "close": "Cerrar",
    "save": "Guardar",
    "saving": "Guardando…",
    "saved": "Guardado",
    "test": "Probar",
    "testing": "Probando…",
    "detect": "Detectar",
    "detecting": "Detectando…",
    "pathLabel": "Directorio de R",
    "pathHint": "Elige la carpeta con bin\\Rscript.exe o la ruta completa a Rscript.exe.",
    "autoRun": "Ejecutar automáticamente al generar",
    "timeout": "Tiempo límite (segundos)",
    "candidates": "Instalaciones de R detectadas",
    "use": "Usar",
    "settingsIntro": "Se usa tu R local. Los ajustes se guardan en .rcoder/settings.json dentro del complemento; se crea al guardar.",
    "about": "Acerca de",
    "aboutText": "Rcoder genera código R a partir de imágenes e instrucciones y crea PNG con R local. La IA puede equivocarse; revisa código y resultado.",
    "failedRequest": "Solicitud fallida",
    "rNotFound": "No se encontró R local. Selecciona su directorio en ajustes.",
    "imageOnly": "Añade una imagen de referencia o escribe instrucciones.",
    "model": "Modelo",
    "selectModel": "Elegir modelo",
    "searchModels": "Buscar modelo o proveedor…",
    "reasoningEffort": "Nivel de razonamiento",
    "modelDefaultEffort": "Valor predeterminado",
    "modelUnavailable": "Modelo no disponible. Elige otro.",
    "noModels": "No hay modelos disponibles que coincidan",
    "textOnly": "Solo texto",
    "modelNeedsVision": "Elige un modelo compatible con imágenes",
    "vision": "Visión",
    "visionUnknown": "Desconocido",
    "noVision": "El modelo predeterminado no declara soporte de imágenes; puede omitir detalles.",
    "uiError": "Error al mostrar la interfaz",
    "conversation": "Chat",
    "emptyConversation": "Aún no hay chats.",
    "conversations": "Lista de chats",
    "searchConversations": "Buscar chats…",
    "noConversations": "No hay chats. Pulsa + para crear uno",
    "noSearchResults": "No hay chats que coincidan",
    "deleteConversation": "Eliminar chat",
    "deleteConfirm": "¿Eliminar este chat y sus obras locales? Los gráficos enviados se conservan. No se puede deshacer.",
    "messageCount": "mensajes",
    "gallery": "Obras de este chat",
    "uncategorized": "Sin categoría",
    "submitChart": "Enviar a la comunidad",
    "submitChartHint": "Revisa la imagen y el código R y envíalos para revisión.",
    "chartTitle": "Título (máximo 10 caracteres)",
    "chartCategory": "Categoría",
    "chartTags": "Etiquetas (máximo 3, separadas por comas)",
    "chartSubmitter": "Autor (opcional)",
    "author": "Autor",
    "anonymous": "Anónimo",
    "submit": "Enviar",
    "submitting": "Enviando…",
    "submitted": "Enviado, pendiente de revisión",
    "submitFailed": "Error al enviar",
    "submitNetworkError": "Fallo de conexión o tiempo agotado. Envío sin confirmar; no lo repitas de inmediato.",
    "submitImageLimit": "La imagen no debe estar vacía ni superar 2MB.",
    "submitImageType": "Solo se admiten PNG, JPEG y WebP estático.",
    "submitFieldsInvalid": "Título: 10 caracteres; categoría: 40; código R: 128KB. Hasta 3 etiquetas de 40 caracteres. Apodo: 12 ASCII o 6 no ASCII.",
    "galleryEmpty": "Los gráficos y el código R aparecerán aquí",
    "selectAll": "Seleccionar todo",
    "clearSelection": "Quitar selección",
    "downloadSelected": "Descargar selección",
    "downloadAll": "Descargar todo",
    "deleteSelected": "Eliminar",
    "deleteArtifactsConfirm": "¿Eliminar las obras locales seleccionadas y sus preguntas? Los gráficos enviados se conservan. No se puede deshacer.",
    "generatingNoDelete": "No se pueden eliminar obras durante la generación.",
    "downloadZip": "Descargar ZIP",
    "view": "Ver",
    "codeLines": "líneas",
    "imagesCount": "imágenes",
    "selectedCount": "seleccionados",
    "clearConfirm": "¿Eliminar todos los chats y obras locales? Los gráficos enviados se conservan. No se puede deshacer.",
    "openConversations": "Abrir lista de chats",
    "closeConversations": "Cerrar lista de chats",
    "openGallery": "Abrir obras del chat",
    "closeGallery": "Cerrar obras del chat",
    "artifact": "Obra",
    "image": "Imagen",
    "previous": "Anterior",
    "next": "Siguiente",
    "userImage": "Imagen subida",
    "generatedImage": "Imagen generada",
    "zoomImage": "Clic para ampliar",
    "imageViewer": "Vista de imagen",
    "packagesHint": "Los paquetes R faltantes se instalan desde CRAN y se vuelve a ejecutar el código.",
    "installPackage": "Instalar paquete R",
    "installingPackages": "Instalando paquetes R",
    "installed": "Instalado",
    "installFailed": "Error de instalación",
    "refresh": "Actualizar",
    "autoInstall": "Instalar paquetes faltantes automáticamente",
    "cranMirror": "Servidor CRAN",
    "autoInstalled": "Instalado automáticamente",
    "busyConfirm": "Se está generando una respuesta. Continuar la detendrá. ¿Continuar?",
    "notImage": "Solo se admiten imágenes.",
    "someSkipped": "Se omitieron archivos: imágenes hasta 10MB y CSV/TSV/XLSX/XLS/TXT hasta 25MB.",
    "characters": "caracteres",
    "exportConversation": "Exportar chat (.md)",
    "exportFailed": "No se pudo exportar. Inténtalo de nuevo.",
    "storageWarning": "No se pudo guardar. Exporta el chat y descarga los gráficos antes de salir.",
    "streamInterrupted": "Respuesta interrumpida. Vuelve a intentarlo.",
    "localPathWarning": "Usa rutas relativas y comprueba si hay datos privados.",
    "submissionCode": "Código R para enviar (sin cambiar el original)",
    "dataNotice": "El archivo queda en tu equipo. El modelo recibe la ruta, las columnas y una muestra.",
    "cacheIncomplete": "No se pudo guardar todo en caché. Actualiza para reintentar.",
    "runNotice": "R usa tus permisos locales. Puedes desactivar la ejecución e instalación automáticas en ajustes.",
    "uiLanguage": "es",
    "nav": "Rcoder Gráficos",
    "title": "Rcoder Gráficos",
    "assistant": "Rcoder"
  },
  "fr": {
    "openGallerySite": "Ouvrir la galerie communautaire en ligne",
    "shareStar": "Si Rcoder vous plaît, laissez une étoile sur GitHub !",
    "copyIntro": "Copier le message",
    "shareIntro": "Envoyez un graphique à Rcoder pour obtenir du code R modifiable et le reproduire sur votre ordinateur.",
    "shareInstall": "Dans DeepSeek Harness, ouvrez Extensions → Ajouter une extension → npm et installez dsh-rcoder-ggplot.",
    "sharePlugin": "Partager le plugin Rcoder",
    "copyLink": "Copier le lien",
    "weibo": "Weibo",
    "defaultImagePrompt": "Reproduisez ce graphique.",
    "visualRefinement": "Comparer et affiner automatiquement selon la référence",
    "defaultDataPrompt": "Analysez ce fichier de données.",
    "chatTab": "Discussion",
    "libraryTab": "Communauté",
    "libraryAll": "Tous les graphiques",
    "libraryTags": "Toutes les étiquettes",
    "tagFilters": "Filtrer par étiquettes",
    "libraryEmpty": "Aucun graphique publié ne correspond",
    "libraryError": "Échec de synchronisation ; cache conservé. Vérifiez la connexion et le stockage.",
    "partialCode": "Aperçu partiel",
    "lastSynced": "Dernière synchronisation",
    "notSynced": "Pas encore synchronisé",
    "libraryPreview": "Seul un extrait du code R est disponible",
    "librarySearch": "Rechercher un titre ou des étiquettes…",
    "selectionMode": "Sélectionner",
    "endSelection": "Terminer la sélection",
    "nickname": "Pseudonyme par défaut",
    "nicknameHint": "12 caractères ASCII ou 6 non ASCII. Facultatif.",
    "nicknameTooLong": "Raccourcissez le pseudonyme : 12 caractères ASCII ou 6 non ASCII.",
    "nicknameEmpty": "Aucun pseudonyme",
    "nicknameSaveFailed": "Impossible d’enregistrer le pseudonyme. Vérifiez les autorisations de stockage.",
    "downloadFailed": "Téléchargement impossible. Vérifiez la connexion et CORS.",
    "tagline": "Reproduction de graphiques R",
    "emptyTitle": "Transformez une image en code R exécutable",
    "emptySubtitle": "Importez un graphique ou des données et décrivez le résultat. Rcoder génère du code et l’exécute avec votre R local.",
    "emptyHint": "Glissez une image, CSV, Excel ou TXT, ou collez avec Ctrl+V",
    "trySample": "Essayer un exemple",
    "sampleLoading": "Chargement de l’exemple…",
    "samplePrompt": "Reproduisez ce graphique en conservant couleurs, titre et disposition.",
    "example1": "Reproduire la disposition et les couleurs",
    "example2": "Générer du code ggplot2 exécutable",
    "example3": "Adapter le graphique à une publication",
    "placeholder": "Décrivez le graphique ou l’analyse de données ou de texte…",
    "send": "Envoyer",
    "stop": "Arrêter",
    "attach": "Joindre une image, un tableau ou du texte",
    "remove": "Retirer",
    "settings": "Paramètres Rcoder",
    "settingsUnavailable": "Ouvrez Rcoder depuis les paramètres DSH ; le panneau n’est pas prêt.",
    "settingsFile": "Fichier de configuration local",
    "newChat": "Nouvelle discussion",
    "rReady": "R prêt",
    "rMissing": "R non configuré",
    "rChecking": "Vérification",
    "you": "Vous",
    "copy": "Copier",
    "copied": "Copié",
    "copyImage": "Copier l’image",
    "attachImage": "Joindre à la discussion",
    "imageAttached": "Image jointe au message",
    "imageLimit": "4 images maximum. Retirez-en une d’abord.",
    "receivedOutput": "caractères reçus",
    "refinementRound": "Itération",
    "morePlots": "+$1 autre(s) image(s)",
    "copyCode": "Copier le code",
    "collapse": "Replier le code",
    "expand": "Déplier le code",
    "imageCopied": "Image copiée dans le presse-papiers",
    "codeCopied": "Code copié dans le presse-papiers",
    "copyFailed": "Copie impossible. Vérifiez l’accès au presse-papiers.",
    "run": "Exécuter",
    "running": "Exécution…",
    "code": "Code R",
    "output": "Sortie d’exécution",
    "plot": "Résultat",
    "download": "Télécharger l’image",
    "noPlot": "Exécution sans graphique. Vérifiez l’affichage du graphique en fin de script.",
    "runOk": "Exécution réussie",
    "runFail": "Échec de l’exécution",
    "runSkipped": "Code généré (sans exécution automatique)",
    "thinking": "Analyse du graphique…",
    "generationDetails": "Progression de la génération",
    "executing": "Rendu avec R local…",
    "repairing": "Échec de l’exécution. Réparation…",
    "reviewing": "Comparaison de la référence et du résultat…",
    "refining": "Ajustement visuel (2 fois maximum)…",
    "reRunning": "Nouveau rendu…",
    "coding": "Complétion du code R…",
    "ready": "Code généré",
    "stopped": "Arrêté",
    "error": "Erreur",
    "retry": "Réessayer",
    "warning": "Avertissement",
    "clear": "Effacer toutes les discussions",
    "confirm": "Confirmer",
    "cancel": "Annuler",
    "continue": "Continuer",
    "delete": "Supprimer",
    "loading": "Chargement…",
    "close": "Fermer",
    "save": "Enregistrer",
    "saving": "Enregistrement…",
    "saved": "Enregistré",
    "test": "Tester",
    "testing": "Test en cours…",
    "detect": "Détecter",
    "detecting": "Détection…",
    "pathLabel": "Dossier d’installation de R",
    "pathHint": "Choisissez le dossier contenant bin\\Rscript.exe ou son chemin complet.",
    "autoRun": "Exécuter automatiquement après génération",
    "timeout": "Délai d’exécution (secondes)",
    "candidates": "Installations R détectées",
    "use": "Utiliser",
    "settingsIntro": "R local est utilisé. Les paramètres sont enregistrés dans .rcoder/settings.json du module, créé à l’enregistrement.",
    "about": "À propos",
    "aboutText": "Rcoder génère du code R à partir d’images et d’instructions, puis un PNG avec R local. L’IA peut se tromper ; vérifiez code et résultat.",
    "failedRequest": "Échec de la requête",
    "rNotFound": "R local introuvable. Sélectionnez son dossier dans les paramètres.",
    "imageOnly": "Ajoutez une image de référence ou des instructions.",
    "model": "Modèle",
    "selectModel": "Choisir un modèle",
    "searchModels": "Rechercher un modèle ou fournisseur…",
    "reasoningEffort": "Niveau de raisonnement",
    "modelDefaultEffort": "Valeur par défaut du modèle",
    "modelUnavailable": "Modèle indisponible. Choisissez-en un autre.",
    "noModels": "Aucun modèle disponible ne correspond",
    "textOnly": "Texte uniquement",
    "modelNeedsVision": "Choisissez un modèle acceptant les images",
    "vision": "Vision",
    "visionUnknown": "Inconnu",
    "noVision": "Le modèle par défaut ne déclare pas la prise en charge des images ; des détails peuvent être ignorés.",
    "uiError": "Erreur d’affichage de l’interface",
    "conversation": "Discussion",
    "emptyConversation": "Aucune discussion pour le moment.",
    "conversations": "Discussions",
    "searchConversations": "Rechercher des discussions…",
    "noConversations": "Aucune discussion. Cliquez sur + pour en créer une",
    "noSearchResults": "Aucune discussion correspondante",
    "deleteConversation": "Supprimer la discussion",
    "deleteConfirm": "Supprimer cette discussion et ses créations locales ? Les graphiques soumis sont conservés. Action irréversible.",
    "messageCount": "messages",
    "gallery": "Créations de cette discussion",
    "uncategorized": "Sans catégorie",
    "submitChart": "Soumettre à la communauté",
    "submitChartHint": "Vérifiez l’image et le code R avant l’envoi pour validation.",
    "chartTitle": "Titre (10 caractères maximum)",
    "chartCategory": "Catégorie",
    "chartTags": "Étiquettes (3 maximum, séparées par des virgules)",
    "chartSubmitter": "Auteur (facultatif)",
    "author": "Auteur",
    "anonymous": "Anonyme",
    "submit": "Soumettre",
    "submitting": "Envoi…",
    "submitted": "Soumis, en attente de validation",
    "submitFailed": "Échec de l’envoi",
    "submitNetworkError": "Connexion échouée ou délai dépassé. Envoi incertain ; ne renvoyez pas immédiatement.",
    "submitImageLimit": "L’image doit être non vide et ne pas dépasser 2 Mo.",
    "submitImageType": "Seuls PNG, JPEG et WebP statique sont acceptés.",
    "submitFieldsInvalid": "Titre : 10 caractères ; catégorie : 40 ; code R : 128 Ko. 3 étiquettes de 40 caractères. Pseudonyme : 12 ASCII ou 6 non ASCII.",
    "galleryEmpty": "Les graphiques et le code R apparaîtront ici",
    "selectAll": "Tout sélectionner",
    "clearSelection": "Désélectionner",
    "downloadSelected": "Télécharger la sélection",
    "downloadAll": "Tout télécharger",
    "deleteSelected": "Supprimer",
    "deleteArtifactsConfirm": "Supprimer les créations locales sélectionnées et leurs questions ? Les graphiques soumis sont conservés. Action irréversible.",
    "generatingNoDelete": "Suppression impossible pendant la génération.",
    "downloadZip": "Télécharger le ZIP",
    "view": "Voir",
    "codeLines": "lignes",
    "imagesCount": "images",
    "selectedCount": "sélectionnés",
    "clearConfirm": "Supprimer toutes les discussions et créations locales ? Les graphiques soumis sont conservés. Action irréversible.",
    "openConversations": "Ouvrir les discussions",
    "closeConversations": "Fermer les discussions",
    "openGallery": "Ouvrir les créations",
    "closeGallery": "Fermer les créations",
    "artifact": "Création",
    "image": "Image",
    "previous": "Précédent",
    "next": "Suivant",
    "userImage": "Image importée",
    "generatedImage": "Image générée",
    "zoomImage": "Cliquer pour agrandir",
    "imageViewer": "Aperçu de l’image",
    "packagesHint": "Les paquets R manquants sont installés depuis CRAN, puis le code est relancé.",
    "installPackage": "Installer un paquet R",
    "installingPackages": "Installation des paquets R",
    "installed": "Installé",
    "installFailed": "Échec de l’installation",
    "refresh": "Actualiser",
    "autoInstall": "Installer automatiquement les paquets manquants",
    "cranMirror": "Miroir CRAN",
    "autoInstalled": "Installé automatiquement",
    "busyConfirm": "Une réponse est en cours. Continuer arrêtera la génération. Poursuivre ?",
    "notImage": "Seuls les fichiers image sont acceptés.",
    "someSkipped": "Fichiers ignorés : images jusqu’à 10 Mo, CSV/TSV/XLSX/XLS/TXT jusqu’à 25 Mo.",
    "characters": "caractères",
    "exportConversation": "Exporter la discussion (.md)",
    "exportFailed": "Échec de l’exportation. Réessayez.",
    "storageWarning": "Échec de l’enregistrement. Exportez la discussion et téléchargez les graphiques avant de quitter.",
    "streamInterrupted": "Réponse interrompue. Réessayez.",
    "localPathWarning": "Utilisez des chemins relatifs et vérifiez les données privées.",
    "submissionCode": "Code R à soumettre (original inchangé)",
    "dataNotice": "Le fichier reste local. Le modèle reçoit le chemin, les noms de colonnes et un extrait.",
    "cacheIncomplete": "Cache incomplet. Actualisez pour réessayer.",
    "runNotice": "R utilise vos droits locaux. Désactivez l’exécution et l’installation automatiques dans les paramètres si besoin.",
    "uiLanguage": "fr",
    "nav": "Rcoder Graphiques",
    "title": "Rcoder Graphiques",
    "assistant": "Rcoder"
  },
  "de": {
    "openGallerySite": "Community-Galerie im Browser öffnen",
    "shareStar": "Wenn dir Rcoder gefällt, gib dem Projekt einen Stern auf GitHub!",
    "copyIntro": "Text kopieren",
    "shareIntro": "Mit Rcoder lässt sich ein Diagramm aus einem Bild als bearbeitbarer R-Code auf dem eigenen Rechner nachzeichnen.",
    "shareInstall": "In DeepSeek Harness unter Plugins → Plugin hinzufügen → npm das Paket dsh-rcoder-ggplot installieren.",
    "sharePlugin": "Rcoder-Plugin teilen",
    "copyLink": "Link kopieren",
    "weibo": "Weibo",
    "defaultImagePrompt": "Bitte dieses Diagramm nachbilden.",
    "visualRefinement": "Automatisch mit der Vorlage vergleichen und verfeinern",
    "defaultDataPrompt": "Bitte diese Datendatei analysieren.",
    "chatTab": "Chat",
    "libraryTab": "Community",
    "libraryAll": "Alle Diagramme",
    "libraryTags": "Alle Tags",
    "tagFilters": "Nach Tags filtern",
    "libraryEmpty": "Keine passenden veröffentlichten Diagramme",
    "libraryError": "Synchronisierung fehlgeschlagen; Cache erhalten. Verbindung und Speicher prüfen.",
    "partialCode": "Teilvorschau",
    "lastSynced": "Zuletzt synchronisiert",
    "notSynced": "Noch nicht synchronisiert",
    "libraryPreview": "Nur ein Teil des R-Codes ist verfügbar",
    "librarySearch": "Titel oder Tags suchen…",
    "selectionMode": "Auswählen",
    "endSelection": "Auswahl beenden",
    "nickname": "Standard-Spitzname",
    "nicknameHint": "Bis zu 12 ASCII- oder 6 andere Zeichen. Optional.",
    "nicknameTooLong": "Spitzname in den Einstellungen kürzen: 12 ASCII- oder 6 andere Zeichen.",
    "nicknameEmpty": "Kein Spitzname",
    "nicknameSaveFailed": "Spitzname nicht gespeichert. Speicherberechtigungen prüfen.",
    "downloadFailed": "Bilddownload fehlgeschlagen. Verbindung und CORS prüfen.",
    "tagline": "Diagramme mit R nachbilden",
    "emptyTitle": "Vom Bild zu ausführbarem R-Code",
    "emptySubtitle": "Referenzdiagramm oder Daten hochladen und Ziel beschreiben. Rcoder erstellt R-Code und rendert mit lokalem R.",
    "emptyHint": "Bilder, CSV, Excel oder TXT ablegen oder mit Strg+V einfügen",
    "trySample": "Beispiel ausprobieren",
    "sampleLoading": "Beispiel wird geladen…",
    "samplePrompt": "Dieses Diagramm mit gleichen Farben, Titel und Layout nachbilden.",
    "example1": "Layout und Farben nachbilden",
    "example2": "Ausführbaren ggplot2-Code erstellen",
    "example3": "Diagramm für eine Publikation gestalten",
    "placeholder": "Diagramm oder gewünschte Daten- bzw. Textanalyse beschreiben…",
    "send": "Senden",
    "stop": "Stoppen",
    "attach": "Bild, Tabelle oder Text hinzufügen",
    "remove": "Entfernen",
    "settings": "Rcoder-Einstellungen",
    "settingsUnavailable": "Host-Einstellungen noch nicht bereit. Rcoder über die DSH-Einstellungen öffnen.",
    "settingsFile": "Lokale Konfigurationsdatei",
    "newChat": "Neuer Chat",
    "rReady": "R bereit",
    "rMissing": "R nicht eingerichtet",
    "rChecking": "Wird geprüft",
    "you": "Du",
    "copy": "Kopieren",
    "copied": "Kopiert",
    "copyImage": "Bild kopieren",
    "attachImage": "An Chat anhängen",
    "imageAttached": "Bild angehängt",
    "imageLimit": "Maximal 4 Bilder. Zuerst eines entfernen.",
    "receivedOutput": "Zeichen empfangen",
    "refinementRound": "Überarbeitung",
    "morePlots": "+$1 weitere Abbildung(en)",
    "copyCode": "Code kopieren",
    "collapse": "Code einklappen",
    "expand": "Code ausklappen",
    "imageCopied": "Bild in die Zwischenablage kopiert",
    "codeCopied": "Code in die Zwischenablage kopiert",
    "copyFailed": "Kopieren fehlgeschlagen. Zwischenablageberechtigungen prüfen.",
    "run": "Ausführen",
    "running": "Wird ausgeführt…",
    "code": "R-Code",
    "output": "Ausgabe",
    "plot": "Diagramm",
    "download": "Bild herunterladen",
    "noPlot": "Code ausgeführt, aber kein Diagramm. Prüfen, ob das Skript es am Ende ausgibt.",
    "runOk": "Erfolgreich ausgeführt",
    "runFail": "Ausführung fehlgeschlagen",
    "runSkipped": "Code erstellt (nicht automatisch ausgeführt)",
    "thinking": "Diagramm wird analysiert…",
    "generationDetails": "Generierungsverlauf",
    "executing": "Wird mit lokalem R gerendert…",
    "repairing": "Ausführung fehlgeschlagen. Automatische Reparatur…",
    "reviewing": "Referenz und Ergebnis werden verglichen…",
    "refining": "Visuelle Anpassung (maximal zweimal)…",
    "reRunning": "Wird erneut gerendert…",
    "coding": "R-Code wird vervollständigt…",
    "ready": "Code erstellt",
    "stopped": "Gestoppt",
    "error": "Fehler",
    "retry": "Erneut versuchen",
    "warning": "Hinweis",
    "clear": "Alle Chats löschen",
    "confirm": "Bestätigen",
    "cancel": "Abbrechen",
    "continue": "Fortfahren",
    "delete": "Löschen",
    "loading": "Wird geladen…",
    "close": "Schließen",
    "save": "Speichern",
    "saving": "Wird gespeichert…",
    "saved": "Gespeichert",
    "test": "Testen",
    "testing": "Wird getestet…",
    "detect": "Automatisch erkennen",
    "detecting": "Wird erkannt…",
    "pathLabel": "R-Installationsverzeichnis",
    "pathHint": "Ordner mit bin\\Rscript.exe oder vollständigen Pfad zu Rscript.exe angeben.",
    "autoRun": "Nach der Generierung lokal ausführen",
    "timeout": "Zeitlimit (Sekunden)",
    "candidates": "Erkannte R-Installationen",
    "use": "Verwenden",
    "settingsIntro": "Lokales R wird verwendet. Einstellungen liegen in .rcoder/settings.json im Plugin-Ordner; wird beim Speichern erstellt.",
    "about": "Über Rcoder",
    "aboutText": "Rcoder erstellt R-Code aus Bildern und Anweisungen und rendert PNG mit lokalem R. Die KI kann irren; Code und Ergebnis prüfen.",
    "failedRequest": "Anfrage fehlgeschlagen",
    "rNotFound": "Lokales R nicht gefunden. Installationsordner in den Einstellungen wählen.",
    "imageOnly": "Referenzbild hinzufügen oder Beschreibung eingeben.",
    "model": "Modell",
    "selectModel": "Modell auswählen",
    "searchModels": "Modell oder Anbieter suchen…",
    "reasoningEffort": "Denkaufwand",
    "modelDefaultEffort": "Modellstandard",
    "modelUnavailable": "Modell nicht verfügbar. Bitte neu auswählen.",
    "noModels": "Keine passenden Modelle verfügbar",
    "textOnly": "Nur Text",
    "modelNeedsVision": "Ein bildfähiges Modell auswählen",
    "vision": "Bildverarbeitung",
    "visionUnknown": "Unbekannt",
    "noVision": "Das Standardmodell gibt keine Bildunterstützung an; Details könnten unerkannt bleiben.",
    "uiError": "Fehler beim Anzeigen der Oberfläche",
    "conversation": "Chat",
    "emptyConversation": "Noch keine Chats.",
    "conversations": "Chatliste",
    "searchConversations": "Chats suchen…",
    "noConversations": "Keine Chats. Mit + einen erstellen",
    "noSearchResults": "Keine passenden Chats",
    "deleteConversation": "Chat löschen",
    "deleteConfirm": "Chat und lokale Werke löschen? Eingereichte Diagramme bleiben erhalten. Nicht rückgängig zu machen.",
    "messageCount": "Nachrichten",
    "gallery": "Werke dieses Chats",
    "uncategorized": "Ohne Kategorie",
    "submitChart": "In der Community einreichen",
    "submitChartHint": "Bild und R-Code prüfen und zur Freigabe einreichen.",
    "chartTitle": "Titel (maximal 10 Zeichen)",
    "chartCategory": "Kategorie",
    "chartTags": "Tags (maximal 3, durch Kommas getrennt)",
    "chartSubmitter": "Autor (optional)",
    "author": "Autor",
    "anonymous": "Anonym",
    "submit": "Einreichen",
    "submitting": "Wird eingereicht…",
    "submitted": "Eingereicht, wartet auf Freigabe",
    "submitFailed": "Einreichen fehlgeschlagen",
    "submitNetworkError": "Netzwerkfehler oder Zeitüberschreitung. Einreichung unbestätigt; nicht sofort erneut senden.",
    "submitImageLimit": "Bild darf nicht leer sein und maximal 2 MB groß sein.",
    "submitImageType": "Nur PNG, JPEG und statisches WebP werden akzeptiert.",
    "submitFieldsInvalid": "Titel: 10 Zeichen; Kategorie: 40; R-Code: 128 KB. 3 Tags mit je 40 Zeichen. Spitzname: 12 ASCII- oder 6 andere Zeichen.",
    "galleryEmpty": "Erstellte Diagramme und R-Code erscheinen hier",
    "selectAll": "Alle auswählen",
    "clearSelection": "Auswahl aufheben",
    "downloadSelected": "Auswahl herunterladen",
    "downloadAll": "Alles herunterladen",
    "deleteSelected": "Löschen",
    "deleteArtifactsConfirm": "Ausgewählte lokale Werke und Fragen löschen? Eingereichte Diagramme bleiben erhalten. Nicht rückgängig zu machen.",
    "generatingNoDelete": "Während der Generierung können Werke nicht gelöscht werden.",
    "downloadZip": "ZIP herunterladen",
    "view": "Ansehen",
    "codeLines": "Zeilen",
    "imagesCount": "Bilder",
    "selectedCount": "ausgewählt",
    "clearConfirm": "Alle lokalen Chats und Werke löschen? Eingereichte Diagramme bleiben erhalten. Nicht rückgängig zu machen.",
    "openConversations": "Chatliste öffnen",
    "closeConversations": "Chatliste schließen",
    "openGallery": "Chatwerke öffnen",
    "closeGallery": "Chatwerke schließen",
    "artifact": "Werk",
    "image": "Bild",
    "previous": "Zurück",
    "next": "Weiter",
    "userImage": "Hochgeladenes Bild",
    "generatedImage": "Generiertes Bild",
    "zoomImage": "Zum Vergrößern klicken",
    "imageViewer": "Bildvorschau",
    "packagesHint": "Fehlende R-Pakete werden von CRAN installiert und der Code erneut ausgeführt.",
    "installPackage": "R-Paket installieren",
    "installingPackages": "R-Pakete werden installiert",
    "installed": "Installiert",
    "installFailed": "Installation fehlgeschlagen",
    "refresh": "Aktualisieren",
    "autoInstall": "Fehlende Pakete automatisch installieren",
    "cranMirror": "CRAN-Spiegelserver",
    "autoInstalled": "Automatisch installiert",
    "busyConfirm": "Eine Antwort wird generiert. Fortfahren stoppt sie. Fortfahren?",
    "notImage": "Nur Bilddateien werden unterstützt.",
    "someSkipped": "Dateien übersprungen: Bilder bis 10 MB, CSV/TSV/XLSX/XLS/TXT bis 25 MB.",
    "characters": "Zeichen",
    "exportConversation": "Chat exportieren (.md)",
    "exportFailed": "Export fehlgeschlagen. Bitte erneut versuchen.",
    "storageWarning": "Speichern fehlgeschlagen. Vor dem Verlassen Chat exportieren und Diagramme herunterladen.",
    "streamInterrupted": "Antwort unterbrochen. Bitte erneut versuchen.",
    "localPathWarning": "Relative Pfade verwenden und auf private Daten prüfen.",
    "submissionCode": "R-Code zur Einreichung (Original bleibt erhalten)",
    "dataNotice": "Dateien bleiben lokal. Pfade, Spaltennamen und Auszüge gehen an das gewählte Modell.",
    "cacheIncomplete": "Cache unvollständig. Zum Wiederholen aktualisieren.",
    "runNotice": "R läuft mit Ihren lokalen Rechten. Automatische Ausführung und Installation lassen sich in den Einstellungen deaktivieren.",
    "uiLanguage": "de",
    "nav": "Rcoder Diagramme",
    "title": "Rcoder Diagramme",
    "assistant": "Rcoder"
  },
  "ru": {
    "openGallerySite": "Открыть галерею сообщества в браузере",
    "shareStar": "Если Rcoder вам пригодился, поставьте звезду на GitHub!",
    "copyIntro": "Скопировать текст",
    "shareIntro": "Отправьте Rcoder изображение графика, чтобы получить редактируемый код R и построить график на своём компьютере.",
    "shareInstall": "В DeepSeek Harness откройте «Плагины → Добавить плагин → npm» и установите dsh-rcoder-ggplot.",
    "sharePlugin": "Поделиться плагином Rcoder",
    "copyLink": "Копировать ссылку",
    "weibo": "Weibo",
    "defaultImagePrompt": "Воссоздайте этот график.",
    "visualRefinement": "Автоматически сравнивать и уточнять по образцу",
    "defaultDataPrompt": "Проанализируйте этот файл данных.",
    "chatTab": "Чат",
    "libraryTab": "Сообщество",
    "libraryAll": "Все графики",
    "libraryTags": "Все теги",
    "tagFilters": "Фильтр по тегам",
    "libraryEmpty": "Нет подходящих опубликованных графиков",
    "libraryError": "Синхронизация не удалась; кэш сохранён. Проверьте сеть и хранилище.",
    "partialCode": "Частичный просмотр",
    "lastSynced": "Последняя синхронизация",
    "notSynced": "Ещё не синхронизировано",
    "libraryPreview": "Доступна только часть кода R",
    "librarySearch": "Поиск по названию или тегам…",
    "selectionMode": "Выбрать",
    "endSelection": "Завершить выбор",
    "nickname": "Псевдоним по умолчанию",
    "nicknameHint": "До 12 символов ASCII или 6 других. Необязательно.",
    "nicknameTooLong": "Сократите псевдоним в настройках: 12 символов ASCII или 6 других.",
    "nicknameEmpty": "Псевдоним не задан",
    "nicknameSaveFailed": "Не удалось сохранить псевдоним. Проверьте доступ к хранилищу.",
    "downloadFailed": "Не удалось скачать изображение. Проверьте сеть и CORS.",
    "tagline": "Воссоздание графиков в R",
    "emptyTitle": "Из изображения в исполняемый код R",
    "emptySubtitle": "Загрузите образец или данные и опишите результат. Rcoder создаст код и построит график в локальном R.",
    "emptyHint": "Перетащите изображения, CSV, Excel или TXT либо вставьте через Ctrl+V",
    "trySample": "Попробовать пример",
    "sampleLoading": "Загрузка примера…",
    "samplePrompt": "Воссоздайте график, сохранив цвета, заголовок и компоновку.",
    "example1": "Воссоздать компоновку и цвета",
    "example2": "Создать исполняемый код ggplot2",
    "example3": "Оформить график для публикации",
    "placeholder": "Опишите график или нужный анализ данных или текста…",
    "send": "Отправить",
    "stop": "Остановить",
    "attach": "Добавить изображение, таблицу или текст",
    "remove": "Убрать",
    "settings": "Настройки Rcoder",
    "settingsUnavailable": "Настройки ещё не готовы. Откройте Rcoder через настройки DSH.",
    "settingsFile": "Локальный файл настроек",
    "newChat": "Новый чат",
    "rReady": "R готов",
    "rMissing": "R не настроен",
    "rChecking": "Проверка",
    "you": "Вы",
    "copy": "Копировать",
    "copied": "Скопировано",
    "copyImage": "Копировать изображение",
    "attachImage": "Прикрепить к чату",
    "imageAttached": "Изображение прикреплено",
    "imageLimit": "Максимум 4 изображения. Сначала удалите одно.",
    "receivedOutput": "символов получено",
    "refinementRound": "Итерация",
    "morePlots": "Ещё $1 рис.",
    "copyCode": "Копировать код",
    "collapse": "Свернуть код",
    "expand": "Развернуть код",
    "imageCopied": "Изображение скопировано в буфер",
    "codeCopied": "Код скопирован в буфер",
    "copyFailed": "Не удалось скопировать. Проверьте доступ к буферу обмена.",
    "run": "Выполнить",
    "running": "Выполнение…",
    "code": "Код R",
    "output": "Вывод",
    "plot": "Результат",
    "download": "Скачать изображение",
    "noPlot": "Код выполнен, но график не создан. Проверьте его вывод в конце скрипта.",
    "runOk": "Выполнено успешно",
    "runFail": "Ошибка выполнения",
    "runSkipped": "Код создан (без автоматического запуска)",
    "thinking": "Анализ графика…",
    "generationDetails": "Ход генерации",
    "executing": "Построение в локальном R…",
    "repairing": "Ошибка выполнения. Автоисправление…",
    "reviewing": "Сравнение образца и результата…",
    "refining": "Уточнение вида (до 2 раз)…",
    "reRunning": "Повторное построение…",
    "coding": "Дополнение кода R…",
    "ready": "Код создан",
    "stopped": "Остановлено",
    "error": "Ошибка",
    "retry": "Повторить",
    "warning": "Уведомление",
    "clear": "Удалить все чаты",
    "confirm": "Подтвердить",
    "cancel": "Отмена",
    "continue": "Продолжить",
    "delete": "Удалить",
    "loading": "Загрузка…",
    "close": "Закрыть",
    "save": "Сохранить",
    "saving": "Сохранение…",
    "saved": "Сохранено",
    "test": "Проверить",
    "testing": "Проверка…",
    "detect": "Автоопределение",
    "detecting": "Определение…",
    "pathLabel": "Каталог установки R",
    "pathHint": "Укажите папку с bin\\Rscript.exe или полный путь к Rscript.exe.",
    "autoRun": "Запускать локально после генерации",
    "timeout": "Тайм-аут выполнения (сек.)",
    "candidates": "Найденные установки R",
    "use": "Использовать",
    "settingsIntro": "Используется локальный R. Настройки — в .rcoder/settings.json в каталоге плагина; файл создаётся при сохранении.",
    "about": "О плагине",
    "aboutText": "Rcoder создаёт код R по образцам и описанию и строит PNG в локальном R. ИИ может ошибаться; проверяйте код и результат.",
    "failedRequest": "Ошибка запроса",
    "rNotFound": "Локальный R не найден. Укажите каталог установки в настройках.",
    "imageOnly": "Добавьте образец или введите описание.",
    "model": "Модель",
    "selectModel": "Выбрать модель",
    "searchModels": "Поиск модели или поставщика…",
    "reasoningEffort": "Уровень рассуждения",
    "modelDefaultEffort": "По умолчанию для модели",
    "modelUnavailable": "Модель недоступна. Выберите другую.",
    "noModels": "Нет подходящих доступных моделей",
    "textOnly": "Только текст",
    "modelNeedsVision": "Выберите модель с поддержкой изображений",
    "vision": "Зрение",
    "visionUnknown": "Неизвестно",
    "noVision": "Модель по умолчанию не заявляет поддержку изображений; детали могут быть не распознаны.",
    "uiError": "Ошибка отображения интерфейса",
    "conversation": "Чат",
    "emptyConversation": "Чатов пока нет.",
    "conversations": "Список чатов",
    "searchConversations": "Поиск чатов…",
    "noConversations": "Нет чатов. Нажмите +, чтобы создать",
    "noSearchResults": "Нет подходящих чатов",
    "deleteConversation": "Удалить чат",
    "deleteConfirm": "Удалить чат и локальные работы? Отправленные графики сохранятся. Действие необратимо.",
    "messageCount": "сообщений",
    "gallery": "Работы этого чата",
    "uncategorized": "Без категории",
    "submitChart": "Отправить в сообщество",
    "submitChartHint": "Проверьте изображение и код R и отправьте на модерацию.",
    "chartTitle": "Название (до 10 символов)",
    "chartCategory": "Категория",
    "chartTags": "Теги (до 3, через запятую)",
    "chartSubmitter": "Автор (необязательно)",
    "author": "Автор",
    "anonymous": "Аноним",
    "submit": "Отправить",
    "submitting": "Отправка…",
    "submitted": "Отправлено, ожидает модерации",
    "submitFailed": "Ошибка отправки",
    "submitNetworkError": "Ошибка сети или тайм-аут. Результат неизвестен; не повторяйте сразу.",
    "submitImageLimit": "Изображение не должно быть пустым и превышать 2 МБ.",
    "submitImageType": "Поддерживаются только PNG, JPEG и статический WebP.",
    "submitFieldsInvalid": "Название: 10 символов; категория: 40; код R: 128 КБ. До 3 тегов по 40 символов. Псевдоним: 12 ASCII или 6 других.",
    "galleryEmpty": "Созданные графики и код R появятся здесь",
    "selectAll": "Выбрать всё",
    "clearSelection": "Снять выделение",
    "downloadSelected": "Скачать выбранное",
    "downloadAll": "Скачать всё",
    "deleteSelected": "Удалить",
    "deleteArtifactsConfirm": "Удалить выбранные локальные работы и вопросы? Отправленные графики сохранятся. Действие необратимо.",
    "generatingNoDelete": "Нельзя удалять работы во время генерации.",
    "downloadZip": "Скачать ZIP",
    "view": "Просмотр",
    "codeLines": "строк",
    "imagesCount": "изображений",
    "selectedCount": "выбрано",
    "clearConfirm": "Удалить все локальные чаты и работы? Отправленные графики сохранятся. Действие необратимо.",
    "openConversations": "Открыть список чатов",
    "closeConversations": "Закрыть список чатов",
    "openGallery": "Открыть работы чата",
    "closeGallery": "Закрыть работы чата",
    "artifact": "Работа",
    "image": "Изображение",
    "previous": "Предыдущее",
    "next": "Следующее",
    "userImage": "Загруженное изображение",
    "generatedImage": "Созданное изображение",
    "zoomImage": "Нажмите для увеличения",
    "imageViewer": "Просмотр изображения",
    "packagesHint": "Недостающие пакеты R устанавливаются из CRAN, затем код запускается снова.",
    "installPackage": "Установить пакет R",
    "installingPackages": "Установка пакетов R",
    "installed": "Установлено",
    "installFailed": "Ошибка установки",
    "refresh": "Обновить",
    "autoInstall": "Автоустановка недостающих пакетов",
    "cranMirror": "Зеркало CRAN",
    "autoInstalled": "Установлено автоматически",
    "busyConfirm": "Ответ создаётся. Продолжение остановит генерацию. Продолжить?",
    "notImage": "Поддерживаются только изображения.",
    "someSkipped": "Некоторые файлы пропущены: изображения до 10 МБ, CSV/TSV/XLSX/XLS/TXT до 25 МБ.",
    "characters": "символов",
    "exportConversation": "Экспорт чата (.md)",
    "exportFailed": "Ошибка экспорта. Повторите попытку.",
    "storageWarning": "Не удалось сохранить. Перед выходом экспортируйте чат и скачайте графики.",
    "streamInterrupted": "Ответ прерван. Повторите попытку.",
    "localPathWarning": "Используйте относительные пути и проверьте личные данные.",
    "submissionCode": "Код R для публикации (оригинал не изменится)",
    "dataNotice": "Файлы хранятся локально. Модель получает пути, имена столбцов и фрагменты данных.",
    "cacheIncomplete": "Не всё сохранено в кэше. Обновите для повтора.",
    "runNotice": "R использует ваши локальные права. Автозапуск и установку пакетов можно отключить в настройках.",
    "uiLanguage": "ru",
    "nav": "Rcoder Графики",
    "title": "Rcoder Графики",
    "assistant": "Rcoder"
  },
  "pt": {
    "openGallerySite": "Abrir a galeria da comunidade na web",
    "shareStar": "Se o Rcoder for útil para você, deixe uma estrela no GitHub!",
    "copyIntro": "Copiar mensagem",
    "shareIntro": "Envie a imagem de um gráfico ao Rcoder para obter código R editável e recriar o gráfico no seu computador.",
    "shareInstall": "No DeepSeek Harness, abra Plugins → Adicionar plugin → npm e instale dsh-rcoder-ggplot.",
    "sharePlugin": "Compartilhar o plugin Rcoder",
    "copyLink": "Copiar link",
    "weibo": "Weibo",
    "defaultImagePrompt": "Recrie este gráfico.",
    "visualRefinement": "Comparar e refinar automaticamente com a referência",
    "defaultDataPrompt": "Analise este arquivo de dados.",
    "chatTab": "Conversa",
    "libraryTab": "Comunidade",
    "libraryAll": "Todos os gráficos",
    "libraryTags": "Todas as etiquetas",
    "tagFilters": "Filtrar por etiquetas",
    "libraryEmpty": "Nenhum gráfico publicado corresponde",
    "libraryError": "Falha ao sincronizar; cache mantido. Verifique a conexão e o armazenamento.",
    "partialCode": "Prévia parcial",
    "lastSynced": "Última sincronização",
    "notSynced": "Ainda não sincronizado",
    "libraryPreview": "Apenas parte do código R está disponível",
    "librarySearch": "Buscar título ou etiquetas…",
    "selectionMode": "Selecionar",
    "endSelection": "Concluir seleção",
    "nickname": "Apelido padrão",
    "nicknameHint": "Até 12 caracteres ASCII ou 6 não ASCII. Opcional.",
    "nicknameTooLong": "Reduza o apelido nos ajustes: 12 caracteres ASCII ou 6 não ASCII.",
    "nicknameEmpty": "Sem apelido",
    "nicknameSaveFailed": "Não foi possível salvar o apelido. Verifique as permissões de armazenamento.",
    "downloadFailed": "Falha ao baixar a imagem. Verifique a conexão e CORS.",
    "tagline": "Recriação de gráficos em R",
    "emptyTitle": "De uma imagem a código R executável",
    "emptySubtitle": "Envie um gráfico ou dados e descreva o resultado. O Rcoder gera código e renderiza com seu R local.",
    "emptyHint": "Arraste imagens, CSV, Excel ou TXT, ou cole com Ctrl+V",
    "trySample": "Experimentar exemplo",
    "sampleLoading": "Carregando exemplo…",
    "samplePrompt": "Recrie este gráfico mantendo as cores, o título e o layout.",
    "example1": "Recriar o layout e as cores",
    "example2": "Gerar código ggplot2 executável",
    "example3": "Adaptar o gráfico para publicação",
    "placeholder": "Descreva o gráfico ou a análise de dados ou texto…",
    "send": "Enviar",
    "stop": "Parar",
    "attach": "Anexar imagem, tabela ou texto",
    "remove": "Remover",
    "settings": "Configurações do Rcoder",
    "settingsUnavailable": "Abra Rcoder nas configurações do DSH; o painel ainda não está pronto.",
    "settingsFile": "Arquivo de configuração local",
    "newChat": "Nova conversa",
    "rReady": "R pronto",
    "rMissing": "R não configurado",
    "rChecking": "Verificando",
    "you": "Você",
    "copy": "Copiar",
    "copied": "Copiado",
    "copyImage": "Copiar imagem",
    "attachImage": "Anexar à conversa",
    "imageAttached": "Imagem anexada",
    "imageLimit": "Máximo de 4 imagens. Remova uma primeiro.",
    "receivedOutput": "caracteres recebidos",
    "refinementRound": "Iteração",
    "morePlots": "+$1 imagem(ns)",
    "copyCode": "Copiar código",
    "collapse": "Recolher código",
    "expand": "Expandir código",
    "imageCopied": "Imagem copiada para a área de transferência",
    "codeCopied": "Código copiado para a área de transferência",
    "copyFailed": "Não foi possível copiar. Verifique o acesso à área de transferência.",
    "run": "Executar",
    "running": "Executando…",
    "code": "Código R",
    "output": "Saída",
    "plot": "Resultado",
    "download": "Baixar imagem",
    "noPlot": "O código foi executado sem gráficos. Verifique se o script exibe o gráfico ao final.",
    "runOk": "Execução concluída",
    "runFail": "Falha na execução",
    "runSkipped": "Código gerado (sem execução automática)",
    "thinking": "Analisando o gráfico…",
    "generationDetails": "Progresso da geração",
    "executing": "Renderizando com R local…",
    "repairing": "Falha na execução. Corrigindo…",
    "reviewing": "Comparando a referência e o resultado…",
    "refining": "Ajustando diferenças visuais (no máximo 2 vezes)…",
    "reRunning": "Renderizando novamente…",
    "coding": "Completando código R…",
    "ready": "Código gerado",
    "stopped": "Parado",
    "error": "Erro",
    "retry": "Tentar novamente",
    "warning": "Aviso",
    "clear": "Limpar todas as conversas",
    "confirm": "Confirmar",
    "cancel": "Cancelar",
    "continue": "Continuar",
    "delete": "Excluir",
    "loading": "Carregando…",
    "close": "Fechar",
    "save": "Salvar",
    "saving": "Salvando…",
    "saved": "Salvo",
    "test": "Testar",
    "testing": "Testando…",
    "detect": "Detectar",
    "detecting": "Detectando…",
    "pathLabel": "Diretório de instalação do R",
    "pathHint": "Escolha a pasta com bin\\Rscript.exe ou o caminho completo para Rscript.exe.",
    "autoRun": "Executar automaticamente após gerar",
    "timeout": "Tempo limite (segundos)",
    "candidates": "Instalações de R detectadas",
    "use": "Usar",
    "settingsIntro": "É usado seu R local. Os ajustes ficam em .rcoder/settings.json na pasta do plugin, criado ao salvar.",
    "about": "Sobre",
    "aboutText": "O Rcoder gera código R a partir de imagens e instruções e cria PNG com R local. A IA pode errar; confira o código e o resultado.",
    "failedRequest": "Falha na solicitação",
    "rNotFound": "R local não encontrado. Selecione a pasta de instalação nos ajustes.",
    "imageOnly": "Adicione uma imagem de referência ou instruções.",
    "model": "Modelo",
    "selectModel": "Selecionar modelo",
    "searchModels": "Buscar modelo ou provedor…",
    "reasoningEffort": "Nível de raciocínio",
    "modelDefaultEffort": "Padrão do modelo",
    "modelUnavailable": "Modelo indisponível. Selecione outro.",
    "noModels": "Nenhum modelo disponível corresponde",
    "textOnly": "Somente texto",
    "modelNeedsVision": "Selecione um modelo compatível com imagens",
    "vision": "Visão",
    "visionUnknown": "Desconhecido",
    "noVision": "O modelo padrão não declara suporte a imagens; detalhes podem não ser reconhecidos.",
    "uiError": "Erro ao exibir a interface",
    "conversation": "Conversa",
    "emptyConversation": "Ainda não há conversas.",
    "conversations": "Lista de conversas",
    "searchConversations": "Buscar conversas…",
    "noConversations": "Sem conversas. Clique em + para criar",
    "noSearchResults": "Nenhuma conversa corresponde",
    "deleteConversation": "Excluir conversa",
    "deleteConfirm": "Excluir esta conversa e seus trabalhos locais? Os gráficos enviados serão mantidos. Não é possível desfazer.",
    "messageCount": "mensagens",
    "gallery": "Trabalhos desta conversa",
    "uncategorized": "Sem categoria",
    "submitChart": "Enviar à comunidade",
    "submitChartHint": "Confira a imagem e o código R e envie para aprovação.",
    "chartTitle": "Título (até 10 caracteres)",
    "chartCategory": "Categoria",
    "chartTags": "Etiquetas (até 3, separadas por vírgula)",
    "chartSubmitter": "Autor (opcional)",
    "author": "Autor",
    "anonymous": "Anônimo",
    "submit": "Enviar",
    "submitting": "Enviando…",
    "submitted": "Enviado, aguardando aprovação",
    "submitFailed": "Falha no envio",
    "submitNetworkError": "Falha de rede ou tempo esgotado. Envio não confirmado; não repita de imediato.",
    "submitImageLimit": "A imagem não pode estar vazia nem exceder 2MB.",
    "submitImageType": "São aceitos apenas PNG, JPEG e WebP estático.",
    "submitFieldsInvalid": "Título: 10 caracteres; categoria: 40; código R: 128KB. Até 3 etiquetas de 40 caracteres. Apelido: 12 ASCII ou 6 não ASCII.",
    "galleryEmpty": "Os gráficos e o código R aparecerão aqui",
    "selectAll": "Selecionar tudo",
    "clearSelection": "Desmarcar",
    "downloadSelected": "Baixar seleção",
    "downloadAll": "Baixar tudo",
    "deleteSelected": "Excluir",
    "deleteArtifactsConfirm": "Excluir os trabalhos locais selecionados e suas perguntas? Os gráficos enviados serão mantidos. Não é possível desfazer.",
    "generatingNoDelete": "Não é possível excluir trabalhos durante a geração.",
    "downloadZip": "Baixar ZIP",
    "view": "Ver",
    "codeLines": "linhas",
    "imagesCount": "imagens",
    "selectedCount": "selecionados",
    "clearConfirm": "Excluir todas as conversas e trabalhos locais? Os gráficos enviados serão mantidos. Não é possível desfazer.",
    "openConversations": "Abrir lista de conversas",
    "closeConversations": "Fechar lista de conversas",
    "openGallery": "Abrir trabalhos da conversa",
    "closeGallery": "Fechar trabalhos da conversa",
    "artifact": "Trabalho",
    "image": "Imagem",
    "previous": "Anterior",
    "next": "Próximo",
    "userImage": "Imagem enviada",
    "generatedImage": "Imagem gerada",
    "zoomImage": "Clique para ampliar",
    "imageViewer": "Prévia da imagem",
    "packagesHint": "Pacotes R ausentes são instalados do CRAN e o código é executado novamente.",
    "installPackage": "Instalar pacote R",
    "installingPackages": "Instalando pacotes R",
    "installed": "Instalado",
    "installFailed": "Falha na instalação",
    "refresh": "Atualizar",
    "autoInstall": "Instalar pacotes ausentes automaticamente",
    "cranMirror": "Espelho CRAN",
    "autoInstalled": "Instalado automaticamente",
    "busyConfirm": "Uma resposta está sendo gerada. Continuar interromperá a geração. Continuar?",
    "notImage": "Somente arquivos de imagem são aceitos.",
    "someSkipped": "Arquivos ignorados: imagens até 10MB, CSV/TSV/XLSX/XLS/TXT até 25MB.",
    "characters": "caracteres",
    "exportConversation": "Exportar conversa (.md)",
    "exportFailed": "Falha na exportação. Tente novamente.",
    "storageWarning": "Falha ao salvar. Exporte a conversa e baixe os gráficos antes de sair.",
    "streamInterrupted": "Resposta interrompida. Tente novamente.",
    "localPathWarning": "Use caminhos relativos e verifique se há dados privados.",
    "submissionCode": "Código R para envio (original mantido)",
    "dataNotice": "Arquivos ficam no dispositivo. O modelo recebe caminhos, nomes de colunas e amostras.",
    "cacheIncomplete": "Cache incompleto. Atualize para tentar novamente.",
    "runNotice": "O R usa suas permissões locais. Desative a execução e a instalação automáticas nas configurações.",
    "uiLanguage": "pt",
    "nav": "Rcoder Gráficos",
    "title": "Rcoder Gráficos",
    "assistant": "Rcoder"
  }
}
    const UPLOAD_LOCALES = {
  "ja": {
    "One submission per minute. Please try again shortly.": "投稿は 1 分に 1 回までです。少し待って再試行してください。",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "同じ IP からの投稿が 1 日 30 件の上限に達しました。北京時間の午前 0 時にリセットされます。",
    "Use at most 3 tags, each 1–40 characters long.": "タグは最大 3 個、各 1～40 文字にしてください。",
    "Nickname must fit 6 Chinese or 12 English characters.": "ニックネームは ASCII 12 文字／その他 6 文字以内にしてください。",
    "The image must be nonempty and no larger than 2MB.": "画像は空でなく、2MB 以下にしてください。",
    "R code must not exceed 128KB.": "R コードは 128KB 以下にしてください。",
    "Convert TIFF to PNG before submitting.": "TIFF を PNG に変換して投稿してください。",
    "Use PNG, JPEG or static WebP.": "PNG、JPEG、静止 WebP を使用してください。",
    "Invalid image content. Export the image again.": "画像内容が無効です。再度書き出してください。",
    "Invalid image dimensions (maximum 64 million pixels).": "画像サイズが無効です（最大 6400 万画素）。",
    "Please submit a static chart.": "静止画像を投稿してください。",
    "The image content does not match its declared type.": "画像内容が指定形式と一致しません。",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "タイトル（1～10 文字）、分類（1～40）、モデル（240 以下）を確認してください。",
    "This app origin is not allowed by the chart service.": "このアプリのオリジンは許可されていません。",
    "The chart service is not configured yet.": "図の投稿サービスは未設定です。",
    "The chart database is not configured.": "図のデータベースが未設定です。"
  },
  "es": {
    "One submission per minute. Please try again shortly.": "Solo un envío por minuto. Inténtalo en breve.",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "Se alcanzó el límite diario de 30 envíos por IP. Se restablece a medianoche, hora de Pekín.",
    "Use at most 3 tags, each 1–40 characters long.": "Usa hasta 3 etiquetas de 1–40 caracteres.",
    "Nickname must fit 6 Chinese or 12 English characters.": "Apodo: hasta 12 caracteres ASCII o 6 no ASCII.",
    "The image must be nonempty and no larger than 2MB.": "La imagen no debe estar vacía ni superar 2MB.",
    "R code must not exceed 128KB.": "El código R no debe superar 128KB.",
    "Convert TIFF to PNG before submitting.": "Convierte TIFF a PNG antes de enviar.",
    "Use PNG, JPEG or static WebP.": "Usa PNG, JPEG o WebP estático.",
    "Invalid image content. Export the image again.": "Imagen no válida. Expórtala de nuevo.",
    "Invalid image dimensions (maximum 64 million pixels).": "Dimensiones no válidas (máximo 64 millones de píxeles).",
    "Please submit a static chart.": "Envía un gráfico estático.",
    "The image content does not match its declared type.": "La imagen no coincide con el tipo declarado.",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "Revisa título (1–10 caracteres), categoría (1–40) y modelo (hasta 240).",
    "This app origin is not allowed by the chart service.": "El servicio de gráficos no permite el origen de esta app.",
    "The chart service is not configured yet.": "El servicio de gráficos aún no está configurado.",
    "The chart database is not configured.": "La base de datos de gráficos no está configurada."
  },
  "fr": {
    "One submission per minute. Please try again shortly.": "Un envoi par minute. Réessayez dans un instant.",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "La limite quotidienne de 30 envois par IP est atteinte. Elle se réinitialise à minuit, heure de Pékin.",
    "Use at most 3 tags, each 1–40 characters long.": "Utilisez au plus 3 étiquettes de 1 à 40 caractères.",
    "Nickname must fit 6 Chinese or 12 English characters.": "Pseudonyme : 12 caractères ASCII ou 6 non ASCII maximum.",
    "The image must be nonempty and no larger than 2MB.": "L’image doit être non vide et ne pas dépasser 2 Mo.",
    "R code must not exceed 128KB.": "Le code R ne doit pas dépasser 128 Ko.",
    "Convert TIFF to PNG before submitting.": "Convertissez le TIFF en PNG avant l’envoi.",
    "Use PNG, JPEG or static WebP.": "Utilisez PNG, JPEG ou WebP statique.",
    "Invalid image content. Export the image again.": "Contenu d’image invalide. Exportez à nouveau.",
    "Invalid image dimensions (maximum 64 million pixels).": "Dimensions invalides (64 millions de pixels maximum).",
    "Please submit a static chart.": "Soumettez un graphique statique.",
    "The image content does not match its declared type.": "Le contenu de l’image ne correspond pas au type déclaré.",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "Vérifiez titre (1–10 caractères), catégorie (1–40) et modèle (240 maximum).",
    "This app origin is not allowed by the chart service.": "L’origine de cette application n’est pas autorisée.",
    "The chart service is not configured yet.": "Le service de graphiques n’est pas encore configuré.",
    "The chart database is not configured.": "La base de données des graphiques n’est pas configurée."
  },
  "de": {
    "One submission per minute. Please try again shortly.": "Eine Einreichung pro Minute. Bitte kurz warten.",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "Das Tageslimit von 30 Einreichungen pro IP ist erreicht. Es wird um Mitternacht Pekinger Zeit zurückgesetzt.",
    "Use at most 3 tags, each 1–40 characters long.": "Maximal 3 Tags mit je 1–40 Zeichen verwenden.",
    "Nickname must fit 6 Chinese or 12 English characters.": "Spitzname: höchstens 12 ASCII- oder 6 andere Zeichen.",
    "The image must be nonempty and no larger than 2MB.": "Das Bild darf nicht leer sein und maximal 2 MB groß sein.",
    "R code must not exceed 128KB.": "R-Code darf maximal 128 KB groß sein.",
    "Convert TIFF to PNG before submitting.": "TIFF vor dem Einreichen in PNG umwandeln.",
    "Use PNG, JPEG or static WebP.": "PNG, JPEG oder statisches WebP verwenden.",
    "Invalid image content. Export the image again.": "Ungültiger Bildinhalt. Bild erneut exportieren.",
    "Invalid image dimensions (maximum 64 million pixels).": "Ungültige Bildgröße (maximal 64 Millionen Pixel).",
    "Please submit a static chart.": "Bitte ein statisches Diagramm einreichen.",
    "The image content does not match its declared type.": "Bildinhalt entspricht nicht dem angegebenen Typ.",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "Titel (1–10 Zeichen), Kategorie (1–40) und Modell (bis 240) prüfen.",
    "This app origin is not allowed by the chart service.": "Die Herkunft dieser App ist nicht zugelassen.",
    "The chart service is not configured yet.": "Der Diagrammdienst ist noch nicht konfiguriert.",
    "The chart database is not configured.": "Die Diagrammdatenbank ist nicht konfiguriert."
  },
  "ru": {
    "One submission per minute. Please try again shortly.": "Одна отправка в минуту. Повторите чуть позже.",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "Достигнут дневной лимит в 30 отправок с одного IP. Он сбрасывается в полночь по пекинскому времени.",
    "Use at most 3 tags, each 1–40 characters long.": "Используйте до 3 тегов по 1–40 символов.",
    "Nickname must fit 6 Chinese or 12 English characters.": "Псевдоним: до 12 символов ASCII или 6 других.",
    "The image must be nonempty and no larger than 2MB.": "Изображение не должно быть пустым и превышать 2 МБ.",
    "R code must not exceed 128KB.": "Код R не должен превышать 128 КБ.",
    "Convert TIFF to PNG before submitting.": "Перед отправкой преобразуйте TIFF в PNG.",
    "Use PNG, JPEG or static WebP.": "Используйте PNG, JPEG или статический WebP.",
    "Invalid image content. Export the image again.": "Некорректное содержимое изображения. Экспортируйте заново.",
    "Invalid image dimensions (maximum 64 million pixels).": "Некорректный размер изображения (до 64 миллионов пикселей).",
    "Please submit a static chart.": "Отправьте статический график.",
    "The image content does not match its declared type.": "Содержимое изображения не соответствует заявленному типу.",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "Проверьте название (1–10 символов), категорию (1–40) и модель (до 240).",
    "This app origin is not allowed by the chart service.": "Источник этого приложения не разрешён сервисом графиков.",
    "The chart service is not configured yet.": "Сервис графиков ещё не настроен.",
    "The chart database is not configured.": "База данных графиков не настроена."
  },
  "pt": {
    "One submission per minute. Please try again shortly.": "Um envio por minuto. Tente novamente em instantes.",
    "Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.": "O limite diário de 30 envios por IP foi atingido. Ele é reiniciado à meia-noite, no horário de Pequim.",
    "Use at most 3 tags, each 1–40 characters long.": "Use até 3 etiquetas de 1–40 caracteres.",
    "Nickname must fit 6 Chinese or 12 English characters.": "Apelido: até 12 caracteres ASCII ou 6 não ASCII.",
    "The image must be nonempty and no larger than 2MB.": "A imagem não pode estar vazia nem exceder 2MB.",
    "R code must not exceed 128KB.": "O código R não pode exceder 128KB.",
    "Convert TIFF to PNG before submitting.": "Converta TIFF em PNG antes de enviar.",
    "Use PNG, JPEG or static WebP.": "Use PNG, JPEG ou WebP estático.",
    "Invalid image content. Export the image again.": "Conteúdo de imagem inválido. Exporte novamente.",
    "Invalid image dimensions (maximum 64 million pixels).": "Dimensões inválidas (máximo de 64 milhões de pixels).",
    "Please submit a static chart.": "Envie um gráfico estático.",
    "The image content does not match its declared type.": "O conteúdo da imagem não corresponde ao tipo declarado.",
    "Check the title (1–10 characters), category (1–40), and model (up to 240).": "Confira título (1–10 caracteres), categoria (1–40) e modelo (até 240).",
    "This app origin is not allowed by the chart service.": "A origem deste aplicativo não é permitida pelo serviço.",
    "The chart service is not configured yet.": "O serviço de gráficos ainda não está configurado.",
    "The chart database is not configured.": "O banco de dados de gráficos não está configurado."
  }
}
    // END GENERATED EXTRA LOCALES

    const WORKBENCH_CSS = `
.rcoder-workbench{--rc-accent:#1d4ed8;--rc-surface:var(--dsw-alias-bg-base);--rc-soft:color-mix(in srgb,var(--dsw-alias-bg-base) 94%,var(--dsw-alias-label-primary));--rc-line:color-mix(in srgb,var(--dsw-alias-label-primary) 10%,var(--dsw-alias-bg-base));}
.rcoder-topbar{height:58px!important;padding:0 22px!important;gap:12px!important;border-bottom-color:var(--rc-line)!important;}
.rcoder-topbar [role=status]{min-width:0}
.rcoder-top-actions{display:flex;align-items:center;flex:none;gap:4px}
.rcoder-top-actions a:focus-visible{outline:2px solid var(--rc-accent);outline-offset:2px}
.rcoder-repo{display:inline-flex;align-items:center;justify-content:center;border-radius:7px}
.rcoder-share-open,.rcoder-share button,.rcoder-share a{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:7px;padding:0 10px;height:34px;background:var(--rc-soft);color:inherit;font:inherit;cursor:pointer;text-decoration:none}
.rcoder-repo,.rcoder-share-open,.rcoder-share .rcoder-share-close{width:30px;height:30px;padding:0;flex:none;background:transparent;color:var(--dsw-alias-label-secondary)}
.rcoder-repo:hover,.rcoder-share-open:hover,.rcoder-share button:hover,.rcoder-share a:hover{background:var(--rc-line);color:var(--dsw-alias-label-primary)}
.rcoder-share{width:min(380px,92vw);box-sizing:border-box;margin:auto;border:1px solid var(--rc-line);border-radius:12px;padding:16px 18px;background:var(--rc-surface);color:var(--dsw-alias-label-primary);box-shadow:0 16px 48px #0003;font-size:13px}
.rcoder-share::backdrop{background:#10182766;backdrop-filter:blur(2px)}
.rcoder-share-row{display:flex;align-items:center;gap:8px}
.rcoder-share-row>*{flex:1}
.rcoder-share textarea{width:100%;box-sizing:border-box;border:1px solid var(--rc-line);border-radius:7px;color:inherit;background:var(--rc-soft);padding:10px 12px;font:inherit;line-height:1.6;margin:12px 0;display:block;resize:none;overflow-wrap:anywhere;field-sizing:content;max-height:50vh;user-select:text}
.rcoder-share-row button{height:auto;min-height:34px;padding-block:5px}
.rcoder-share .rcoder-share-copy{background:var(--rc-accent);color:white}
.rcoder-share-row:last-child{margin-top:14px;border-top:1px solid var(--rc-line);padding-top:10px;gap:2px;flex-wrap:wrap}
.rcoder-share-row a{background:transparent;color:var(--dsw-alias-label-secondary);padding:0 6px;flex:1 0 auto;white-space:nowrap}
.rcoder-share-row .rcoder-star{color:inherit;font-weight:600}
.rcoder-star svg{color:#d69817}
.rcoder-share .rcoder-share-copy:hover{background:#1842b6;color:white}
.rcoder-share a:focus-visible{outline:2px solid var(--rc-accent);outline-offset:2px}
@media(max-width:480px){.rcoder-topbar>a span,.rcoder-topbar [role=status] span+span{display:none}.rcoder-topbar [role=status]{padding:0!important;border:0!important}}
.rcoder-tabs{padding:3px;background:var(--rc-soft);border:1px solid var(--rc-line);border-radius:10px;gap:3px!important;}
.rcoder-tabs button{min-width:64px;padding:6px 14px!important;transition:background .15s,color .15s;}
.rcoder-tabs button[aria-selected=true]{background:var(--rc-surface)!important;color:var(--rc-accent)!important;box-shadow:0 1px 4px #00000012;}
.rcoder-workbench button:focus-visible,.rcoder-workbench summary:focus-visible{outline:2px solid var(--rc-accent);outline-offset:3px;}
.rcoder-workbench input:not([type=checkbox]):focus,.rcoder-workbench textarea:focus{outline:2px solid color-mix(in srgb,var(--rc-accent) 24%,transparent);outline-offset:1px;}
.rcoder-conversations,.rcoder-gallery,.rcoder-public-categories{background:var(--rc-soft)!important;border-color:var(--rc-line)!important;}
.rcoder-conversations>div:first-child,.rcoder-gallery>div:first-child{height:48px!important;font-size:12px;}
.rcoder-conversation-row{padding:11px!important;margin-bottom:5px!important;border-radius:10px!important;}
.rcoder-conversation-row[aria-current=true]{background:var(--rc-surface)!important;border-color:var(--rc-line)!important;box-shadow:inset 3px 0 var(--rc-accent),0 2px 6px #00000005;}
.rcoder-public-categories{padding:16px 12px!important;gap:6px!important;}
.rcoder-category{border-radius:9px!important;padding:0 12px!important;height:36px!important;}
.rcoder-category[aria-pressed=true]{color:var(--rc-accent)!important;background:color-mix(in srgb,var(--rc-accent) 9%,var(--rc-surface))!important;}
.rcoder-public-main{background:var(--rc-soft);padding:24px!important;}
.rcoder-library-heading{margin-bottom:18px!important;gap:10px!important;}
.rcoder-library-heading h2{font-size:21px!important;letter-spacing:-.03em;}
.rcoder-library-heading input{background:var(--rc-surface)!important;border-radius:9px!important;padding:9px 12px!important;}
.rcoder-tag-filters{background:var(--rc-surface);border:1px solid var(--rc-line);border-radius:12px;padding:9px 12px;margin-bottom:14px!important;}
.rcoder-tag-filters summary{font-weight:600;}
.rcoder-tag-filters button{transition:background .15s,border-color .15s;}
.rcoder-tag-filters button[aria-pressed=true]{background:color-mix(in srgb,var(--rc-accent) 9%,var(--rc-surface))!important;color:var(--rc-accent)!important;border-color:color-mix(in srgb,var(--rc-accent) 35%,var(--rc-line))!important;}
.rcoder-artifact-card{border-radius:12px!important;box-shadow:0 2px 5px #00000004;transition:box-shadow .18s,border-color .18s!important;}
.rcoder-artifact-card:hover{border-color:color-mix(in srgb,var(--rc-accent) 30%,var(--rc-line))!important;box-shadow:0 6px 20px #0000000c!important;}
.rcoder-artifact-heading{padding:10px 12px!important;background:var(--rc-surface)!important;border-bottom-color:var(--rc-line)!important;}
.rcoder-public-main .rcoder-artifact-card{margin-bottom:0!important;}
.rcoder-public-main .rcoder-artifact-card img{height:220px!important;padding:12px;box-sizing:border-box;}
.rcoder-gallery .rcoder-artifact-card img{padding:8px;box-sizing:border-box;}
.rcoder-composer{border-radius:16px!important;padding:12px 14px 9px!important;border-color:var(--rc-line)!important;box-shadow:0 4px 24px #00000009!important;transition:border-color .15s,box-shadow .15s;}
.rcoder-composer:focus-within{border-color:color-mix(in srgb,var(--rc-accent) 45%,var(--rc-line))!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--rc-accent) 7%,transparent),0 6px 24px #00000009!important;}
.rcoder-composer textarea{outline:none!important;}
.rcoder-hero h1{font-size:28px!important;letter-spacing:-.035em;}
.rcoder-hero>svg{filter:drop-shadow(0 6px 12px #1d4ed81a);}
@media(max-width:700px){.rcoder-topbar{padding:0 12px!important;gap:8px!important;}.rcoder-tabs{margin-left:4px!important;}.rcoder-tabs button{min-width:44px;padding:6px 9px!important;}.rcoder-public-main{padding:16px!important;}}
@media(prefers-reduced-motion:reduce){.rcoder-workbench *{transition:none!important;animation:none!important;}}
`

    const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace'
    const SANS = 'inherit'

    async function imagePngBlob(src) {
      const blob = await (await fetch(src)).blob()
      if (blob.type === 'image/png') return blob
      const image = new Image()
      const localUrl = URL.createObjectURL(blob)
      try {
        image.src = localUrl
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        canvas.getContext('2d').drawImage(image, 0, 0)
        return await new Promise((resolve, reject) => canvas.toBlob((png) => png ? resolve(png) : reject(new Error('PNG conversion failed')), 'image/png'))
      } finally { URL.revokeObjectURL(localUrl) }
    }

    function copyImageToClipboard(src) {
      // Start clipboard.write during the user's gesture, even when conversion is async.
      return navigator.clipboard.write([new ClipboardItem({ 'image/png': imagePngBlob(src) })])
    }

    let closeImageMenu = () => {}
    function imageMenuProps(t, onDelete) {
      return { onContextMenu(event) {
        event.preventDefault()
        event.stopPropagation()
        closeImageMenu()
        const src = event.currentTarget.src
        const name = event.currentTarget.alt || 'image.png'
        const menu = document.createElement('div')
        menu.setAttribute('role', 'menu')
        menu.setAttribute('aria-label', t('image'))
        Object.assign(menu.style, {
          position: 'fixed', left: `${event.clientX}px`, top: `${event.clientY}px`,
          zIndex: '10000', width: 'max-content', minWidth: '148px', maxWidth: 'min(260px, calc(100vw - 16px))', padding: '4px',
          boxSizing: 'border-box', maxHeight: 'calc(100vh - 16px)', overflowY: 'auto',
          background: COLORS.base, color: COLORS.text, border: `1px solid ${COLORS.border2}`,
          borderRadius: '10px', fontFamily: SANS, fontSize: '12.5px', boxShadow: '0 8px 28px #00000024',
        })
        const controller = new AbortController()
        let timer
        const close = () => { controller.abort(); clearTimeout(timer); menu.remove() }
        closeImageMenu = close
        const report = (text) => {
          if (!menu.isConnected) return
          menu.textContent = text
          menu.setAttribute('role', 'status')
          timer = setTimeout(close, 1800)
        }
        for (const [label, paths, action, danger] of [
          [t('copyImage'), '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>', async () => {
            try { await copyImageToClipboard(src); report(t('imageCopied')) }
            catch { report(t('copyFailed')) }
          }],
          [t('attachImage'), '<path d="m3 3 18 9-18 9 4-9-4-9Zm4 9h14"/>', async () => {
            try {
              let dataUrl = src
              if (!src.startsWith('data:image/')) {
                const blob = await imagePngBlob(src)
                dataUrl = await new Promise((resolve, reject) => {
                  const reader = new FileReader()
                  reader.onload = () => resolve(reader.result)
                  reader.onerror = reject
                  reader.readAsDataURL(blob)
                })
              }
              window.dispatchEvent(new CustomEvent('rcoder:attach-image', { detail: { src: dataUrl, name, respond: report } }))
            } catch { report(t('copyFailed')) }
          }],
          [t('download'), '<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>', async () => {
            try { await downloadImage(src, name); close() }
            catch { report(t('downloadFailed')) }
          }],
          ...(onDelete ? [[t('delete'), '<path d="M3 6h18M8 6V4h8v2m-10 0 1 15h10l1-15M10 10v7m4-7v7"/>', () => { close(); onDelete() }, true]] : []),
        ]) {
          if (danger) {
            const separator = document.createElement('div')
            separator.setAttribute('role', 'separator')
            Object.assign(separator.style, { height: '1px', background: COLORS.border, margin: '4px 5px' })
            menu.appendChild(separator)
          }
          const button = document.createElement('button')
          button.type = 'button'
          button.setAttribute('role', 'menuitem')
          button.setAttribute('aria-label', label)
          const icon = document.createElement('span')
          icon.setAttribute('aria-hidden', 'true')
          // Static, application-owned SVG paths; translated labels remain text nodes.
          icon.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="display:block">${paths}</svg>`
          const caption = document.createElement('span')
          caption.textContent = label
          Object.assign(caption.style, { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })
          Object.assign(icon.style, { flex: 'none', opacity: '0.85' })
          button.appendChild(icon)
          button.appendChild(caption)
          Object.assign(button.style, { display: 'flex', alignItems: 'center', gap: '9px', width: '100%', minHeight: '32px', textAlign: 'left', padding: '6px 9px', border: 'none', borderRadius: '6px', background: 'transparent', color: danger ? COLORS.error : COLORS.text, font: 'inherit', lineHeight: '20px', cursor: 'pointer' })
          const highlight = () => { button.style.background = COLORS.layer2 }
          const unhighlight = () => { button.style.background = 'transparent' }
          button.addEventListener('pointerenter', highlight)
          button.addEventListener('pointerleave', () => { if (document.activeElement !== button) unhighlight() })
          button.addEventListener('focus', highlight)
          button.addEventListener('blur', unhighlight)
          button.addEventListener('click', (event) => { event.stopPropagation(); action() })
          menu.appendChild(button)
        }
        document.body.appendChild(menu)
        const bounds = menu.getBoundingClientRect?.() || { width: 176, height: onDelete ? 146 : 104 }
        menu.style.left = `${Math.max(8, Math.min(event.clientX, window.innerWidth - bounds.width - 8))}px`
        menu.style.top = `${Math.max(8, Math.min(event.clientY, window.innerHeight - bounds.height - 8))}px`
        menu.firstChild.focus()
        const signal = controller.signal
        document.addEventListener('pointerdown', (event) => { if (!menu.contains(event.target)) close() }, { capture: true, signal })
        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' || event.key === 'Tab') close()
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            const buttons = [...menu.querySelectorAll('button')]
            const index = buttons.indexOf(document.activeElement)
            buttons[(index + (event.key === 'ArrowDown' ? 1 : buttons.length - 1)) % buttons.length]?.focus()
          }
        }, { signal })
        window.addEventListener('blur', close, { signal })
        window.addEventListener('resize', close, { signal })
        window.addEventListener('scroll', close, { capture: true, signal })
      } }
    }

    function newId() {
      try {
        if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') return globalThis.crypto.randomUUID()
      } catch {}
      return `rcoder-${Date.now()}-${Math.random().toString(16).slice(2)}`
    }

    function useMountedRef() {
      const ref = React.useRef(true)
      React.useEffect(() => {
        ref.current = true
        return () => {
          ref.current = false
        }
      }, [])
      return ref
    }

    function Icon({ size = 16, children, viewBox = '0 0 24 24', style }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          style: { display: 'block', flex: 'none', ...style },
        },
        children,
      )
    }


    function SendIcon({ size }) {
      return h(
        Icon,
        { size },
        h('path', { d: 'M12 19V5' }),
        h('path', { d: 'm5 12 7-7 7 7' }),
      )
    }

    function ShareIcon({ size }) {
      const color = 'color-mix(in srgb, #287aff 70%, var(--dsw-alias-label-primary, #1d4ed8))'
      return h(Icon, { size, style: { color } }, h('path', { d: 'M21 10l-7-7v4C6 7 3 11 3 20c3-6 6-7 11-7v4l7-7Z', strokeWidth: 2.1 }))
    }

    function CodeIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'M8 5l-7 7 7 7M16 5l7 7-7 7' }))
    }

    function StopIcon({ size }) {
      return h(Icon, { size }, h('rect', { x: 7, y: 7, width: 10, height: 10, rx: 2, fill: 'currentColor' }))
    }

    function CloseIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'M18 6 6 18M6 6l12 12' }))
    }

    function CopyIcon({ size }) {
      return h(
        Icon,
        { size },
        h('rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
        h('path', { d: 'M15 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4' }),
      )
    }

    function PlayIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'm8 5 11 7-11 7V5Z' }))
    }

    function DownloadIcon({ size }) {
      return h(
        Icon,
        { size },
        h('path', { d: 'M12 3v12' }),
        h('path', { d: 'm7 10 5 5 5-5' }),
        h('path', { d: 'M4 21h16' }),
      )
    }

    function TrashIcon({ size }) {
      return h(
        Icon,
        { size },
        h('path', { d: 'M3 6h18' }),
        h('path', { d: 'M8 6V4h8v2' }),
        h('path', { d: 'm6 6 1 15h10l1-15' }),
      )
    }

    function FileIcon({ size }) {
      return h(
        Icon,
        { size },
        h('path', { d: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z' }),
        h('path', { d: 'M14 3v6h6' }),
      )
    }

    function ImageIcon({ size }) {
      return h(
        Icon,
        { size },
        h('rect', { x: 3, y: 4, width: 18, height: 16, rx: 2.5 }),
        h('circle', { cx: 8.5, cy: 9.5, r: 1.5 }),
        h('path', { d: 'm21 15-4.5-4.5L7 20' }),
      )
    }

    function PlusIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'M12 5v14M5 12h14' }))
    }

    function GalleryIcon({ size }) {
      return h(
        Icon,
        { size },
        h('rect', { x: 3, y: 3, width: 8, height: 8, rx: 1.5 }),
        h('rect', { x: 13, y: 3, width: 8, height: 8, rx: 1.5 }),
        h('rect', { x: 3, y: 13, width: 8, height: 8, rx: 1.5 }),
        h('rect', { x: 13, y: 13, width: 8, height: 8, rx: 1.5 }),
      )
    }

    function ChevronLeftIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'm15 18-6-6 6-6' }))
    }

    function ChevronRightIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'm9 18 6-6-6-6' }))
    }

    function ChevronDownIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'm6 9 6 6 6-6' }))
    }

    function ChevronUpIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'm18 15-6-6-6 6' }))
    }

    function SlidersIcon({ size }) {
      return h(Icon, { size },
        h('path', { d: 'M4 7h5m4 0h7M4 17h9m4 0h3' }),
        h('circle', { cx: 11, cy: 7, r: 2 }),
        h('circle', { cx: 15, cy: 17, r: 2 }))
    }

    function openHostSettings(ctx) {
      const entries = ctx.slots.entries?.('sidebar.settings') || []
      for (const entry of entries) {
        const store = entry.store || entry.options?.store
        const actions = store?.create?.().actions
        if (actions?.openSection) { actions.openSection(NS); return true }
      }
      return false
    }

    function ListIcon({ size }) {
      return h(
        Icon,
        { size },
        h('path', { d: 'M4 6h16M4 12h16M4 18h10' }),
      )
    }

    function Logo({ size = 32, muted = false }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 32 32', fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', flex: 'none', opacity: muted ? 0.7 : 1 },
      },
      h('rect', { width: 32, height: 32, rx: 8, fill: '#1d4ed8' }),
      h('path', { fill: '#fff', d: 'M10.2 8.4h6.1c3.05 0 5.05 1.7 5.05 4.25 0 1.95-1.15 3.35-3.05 3.95l3.55 6.55h-3.15l-3.3-6.2h-2.05v6.2H10.2V8.4zm3.15 2.4v3.85h2.75c1.55 0 2.4-.75 2.4-1.95s-.85-1.9-2.4-1.9H13.35z' }))
    }

    function RcoderIcon({ size = 20 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor',
        'aria-hidden': true, style: { display: 'block', flex: 'none' },
      }, h('path', { d: 'M6 4h6.1c3.05 0 5.05 1.7 5.05 4.25 0 1.95-1.15 3.35-3.05 3.95l3.55 6.55H14.5l-3.3-6.2H9.15v6.2H6V4zm3.15 2.4v3.85h2.75c1.55 0 2.4-.75 2.4-1.95s-.85-1.9-2.4-1.9H9.15z' }))
    }

    function Button({ children, onClick, disabled, variant = 'ghost', title, type = 'button', style, 'aria-expanded': expanded, 'aria-label': label, 'aria-haspopup': popup }) {
      const base = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        height: 32,
        padding: '0 12px',
        borderRadius: 8,
        border: '1px solid transparent',
        fontSize: 13,
        fontFamily: SANS,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        whiteSpace: 'nowrap',
        transition: 'background 120ms ease, border-color 120ms ease',
        ...style,
      }
      if (variant === 'primary') {
        Object.assign(base, {
          background: COLORS.brand,
          color: '#ffffff',
          borderColor: 'transparent',
        })
      } else if (variant === 'danger') {
        Object.assign(base, {
          background: COLORS.error,
          color: '#ffffff',
          borderColor: 'transparent',
        })
      } else if (variant === 'solid') {
        Object.assign(base, {
          background: COLORS.layer2,
          color: COLORS.text,
          borderColor: COLORS.border,
        })
      } else {
        Object.assign(base, {
          background: 'transparent',
          color: COLORS.sub,
          borderColor: 'transparent',
        })
      }
      return h('button', { type, title, onClick, disabled, 'aria-label': label, 'aria-haspopup': popup, 'aria-expanded': expanded, className: 'rcoder-button', style: base }, children)
    }

    function Pill({ children, tone = 'idle', style, className }) {
      const toneColor =
        tone === 'success' ? COLORS.success : tone === 'warn' ? COLORS.warn : tone === 'error' ? COLORS.error : COLORS.idle
      return h(
        'span',
        {
          className,
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            height: 24,
            padding: '0 9px',
            borderRadius: 999,
            background: COLORS.layer2,
            border: `1px solid ${COLORS.border}`,
            color: COLORS.sub,
            fontSize: 12,
            whiteSpace: 'nowrap',
            ...style,
          },
        },
        h('span', { style: { width: 6, height: 6, borderRadius: 999, background: toneColor, flex: 'none' } }),
        children,
      )
    }

    let requestLanguage = () => 'zh'

    function uploadErrorMessage(result, t, status) {
      const error = result?.error
      const language = t('uiLanguage')
      if (!['en', ...Object.keys(EXTRA_LOCALES)].includes(language)) return error?.message || `${t('submitFailed')} (HTTP ${status})`
      const messages = {
        RATE_LIMITED: 'One submission per minute. Please try again shortly.',
        DAILY_UPLOAD_LIMIT_REACHED: 'Daily limit of 30 submissions per IP reached. The limit resets at midnight Beijing time.',
        INVALID_TAGS: 'Use at most 3 tags, each 1–40 characters long.',
        INVALID_SUBMITTER: 'Nickname must fit 6 Chinese or 12 English characters.',
        IMAGE_TOO_LARGE: 'The image must be nonempty and no larger than 2MB.',
        CODE_TOO_LARGE: 'R code must not exceed 128KB.',
        TIFF_NEEDS_CONVERSION: 'Convert TIFF to PNG before submitting.',
        UNSUPPORTED_IMAGE: 'Use PNG, JPEG or static WebP.',
        INVALID_IMAGE: 'Invalid image content. Export the image again.',
        INVALID_DIMENSIONS: 'Invalid image dimensions (maximum 64 million pixels).',
        ANIMATION_NOT_SUPPORTED: 'Please submit a static chart.',
        MIME_MISMATCH: 'The image content does not match its declared type.',
        INVALID_FIELD: 'Check the title (1–10 characters), category (1–40), and model (up to 240).',
        ORIGIN_NOT_ALLOWED: 'This app origin is not allowed by the chart service.',
        SECRET_NOT_CONFIGURED: 'The chart service is not configured yet.',
        R2_URL_NOT_CONFIGURED: 'The chart service image URL is not configured.',
        R2_NOT_CONFIGURED: 'Image storage is not configured.',
        BINDINGS_NOT_CONFIGURED: 'The chart database is not configured.',
      }
      const english = messages[error?.code]
      return (english && (UPLOAD_LOCALES[language]?.[english] || english)) || (error?.message && !/[\u3400-\u9fff]/.test(error.message) ? error.message : `${t('submitFailed')} (${error?.code || status})`)
    }

    async function api(path, options = {}) {
      const response = await fetch(path, {
        ...options,
        headers: { 'content-type': 'application/json', 'accept-language': requestLanguage(), ...(options.headers || {}) },
      })
      const text = await response.text()
      let data
      try {
        data = text ? JSON.parse(text) : {}
      } catch {
        data = {}
      }
      if (!response.ok) {
        const message = data?.error?.message || `HTTP ${response.status}`
        throw new Error(message)
      }
      return data
    }

    function useRcoderState() {
      const [state, setState] = React.useState(null)
      const [loading, setLoading] = React.useState(true)
      const [error, setError] = React.useState('')
      const reload = React.useCallback(async () => {
        try {
          const next = await api('/api/rcoder/state')
          setState(next)
          setError('')
          return next
        } catch (cause) {
          setError(String(cause?.message ?? cause))
          return undefined
        } finally {
          setLoading(false)
        }
      }, [])
      React.useEffect(() => {
        void reload()
      }, [reload, requestLanguage()])
      return { state, setState, loading, error, reload }
    }

    const modelKey = (provider, model) => JSON.stringify([provider, model])

    function initialModelSelection(directory, hasImages) {
      const available = (directory?.providers || []).flatMap((provider) => (provider.models || [])
        .filter((model) => model.id && !model.error && (!hasImages || !model.inputModalities || model.inputModalities.includes('image')))
        .map((model) => ({ provider: provider.id, model: model.id, vision: model.inputModalities?.includes('image') })))
      const preferred = available.find((item) => item.provider === directory?.selection?.provider && item.model === directory?.selection?.model)
      const selected = preferred || available.find((item) => item.vision) || available[0]
      return selected ? { provider: selected.provider, model: selected.model } : null
    }

    function ModelSelector({ t, selection, onChange, disabled, hasImages }) {
      const [directory, setDirectory] = React.useState(null)
      const [error, setError] = React.useState('')
      const [loading, setLoading] = React.useState(false)
      const [open, setOpen] = React.useState(false)
      const [search, setSearch] = React.useState('')
      const alive = useMountedRef()
      const rootRef = React.useRef(null)
      React.useEffect(() => {
        if (!open) return
        const dismiss = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false) }
        const escape = (event) => {
          if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); rootRef.current?.querySelector('button')?.focus() }
        }
        document.addEventListener('pointerdown', dismiss)
        document.addEventListener('focusin', dismiss)
        rootRef.current?.addEventListener('keydown', escape)
        const root = rootRef.current
        return () => {
          document.removeEventListener('pointerdown', dismiss)
          document.removeEventListener('focusin', dismiss)
          root?.removeEventListener('keydown', escape)
        }
      }, [open])
      const refresh = React.useCallback(async () => {
        setLoading(true)
        try {
          const data = await api('/api/rcoder/models')
          if (alive.current) { setDirectory(data); setError('') }
        } catch (cause) {
          if (alive.current) setError(String(cause?.message ?? cause))
        } finally { if (alive.current) setLoading(false) }
      }, [alive])
      React.useEffect(() => { void refresh() }, [refresh])
      const providers = directory?.providers || []
      React.useEffect(() => {
        if (selection || disabled || !directory) return
        const initial = initialModelSelection(directory, hasImages)
        if (initial) onChange(initial)
      }, [directory, selection, disabled, hasImages, onChange])
      const provider = providers.find((item) => item.id === selection?.provider)
      const chosen = provider?.models?.find((item) => item.id === selection?.model)
      const value = selection ? modelKey(selection.provider, selection.model) : ''
      const name = chosen?.name || selection?.model
      const label = selection ? `${provider?.name || selection.provider} / ${name}` : t('selectModel')
      const compactName = String(name || t('selectModel')).split('/').pop()
      const compactLabel = `${compactName}${selection?.reasoningEffort ? ` · ${selection.reasoningEffort}` : ''}`
      const query = search.trim().toLowerCase()
      const groups = providers.map((item) => ({ ...item, models: (item.models || []).filter((model) => model.id && (!query || `${item.name || ''} ${item.id} ${model.name || ''} ${model.id}`.toLowerCase().includes(query))) })).filter((item) => item.models.length)
      const controlStyle = { maxWidth: '100%', minWidth: 0, height: 30, border: `1px solid ${COLORS.border}`, borderRadius: 7, background: COLORS.layer1, color: COLORS.text, fontFamily: SANS, fontSize: 12, padding: '0 7px' }
      return h('div', { ref: rootRef, style: { minWidth: 0, maxWidth: 'min(46vw, 290px)', flex: '0 1 auto' } },
        h(Button, { disabled, title: label, onClick: () => { setOpen(!open); if (!open) { setSearch(''); void refresh() } }, style: { maxWidth: '100%', height: 28, fontSize: 12, padding: '0 6px' }, 'aria-expanded': open }, h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis' } }, `${compactLabel} ▾`)),
        open ? h('div', { role: 'group', 'aria-label': t('model'), style: { position: 'absolute', bottom: 'calc(100% + 8px)', right: 0, zIndex: 40, width: 'min(420px, 100%)', maxHeight: 'min(360px, 50vh)', overflowY: 'auto', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', gap: 8, padding: 12, border: `1px solid ${COLORS.border}`, borderRadius: 10, background: COLORS.base, boxShadow: '0 6px 24px rgba(0,0,0,.14)' } },
          h('span', { title: label, style: { width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 12, color: COLORS.sub } }, label),
          h('input', { type: 'search', value: search, onChange: (event) => setSearch(event.target.value), placeholder: t('searchModels'), 'aria-label': t('searchModels'), style: { ...controlStyle, width: '100%', boxSizing: 'border-box' } }),
          h('select', { value, disabled: disabled || loading, 'aria-label': t('model'), style: { ...controlStyle, flex: '1 1 220px' }, onChange: (event) => {
            if (!event.target.value) return
            const [provider, model] = JSON.parse(event.target.value)
            onChange({ provider, model })
          } },
            !selection ? h('option', { value: '', disabled: true }, t('selectModel')) : null,
            selection && !groups.some((group) => group.id === selection.provider && group.models.some((model) => model.id === selection.model)) ? h('option', { value, disabled: true }, label) : null,
            groups.map((group) => h('optgroup', { key: group.id, label: group.name || group.id }, group.models.map((model) => {
              const vision = model.inputModalities?.includes('image')
              const unsupported = model.inputModalities && !vision
              return h('option', { key: model.id, value: modelKey(group.id, model.id), disabled: Boolean(model.error || (hasImages && unsupported)) }, `${model.name || model.id} · ${vision ? t('vision') : unsupported ? t('textOnly') : `${t('vision')} ?`}${model.error ? ' ⚠' : ''}`)
            }))),
          ),
          chosen?.reasoning?.efforts?.length ? h('select', { value: selection.reasoningEffort || '', disabled, 'aria-label': t('reasoningEffort'), style: controlStyle, onChange: (event) => onChange({ provider: selection.provider, model: selection.model, ...(event.target.value ? { reasoningEffort: event.target.value } : {}) }) },
            h('option', { value: '' }, t('modelDefaultEffort')),
            chosen.reasoning.efforts.map((effort) => h('option', { key: effort.id, value: effort.id }, effort.name || effort.id)),
          ) : null,
          h(Button, { disabled: loading, onClick: () => void refresh(), style: { height: 30 } }, loading ? t('loading') : t('refresh')),
          error ? h('span', { role: 'alert' }, error) : null,
          !loading && directory && !groups.length ? h('span', { role: 'status' }, t('noModels')) : null,
          directory && selection && (!chosen || chosen.error) ? h('span', { role: 'alert' }, t('modelUnavailable')) : null,
          chosen?.inputModalities && !chosen.inputModalities.includes('image') && hasImages ? h('span', { role: 'alert' }, t('modelNeedsVision')) : null,
        ) : null,
      )
    }

    function renderInline(text, keyPrefix) {
      const nodes = []
      const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g
      let last = 0
      let match
      let index = 0
      while ((match = regex.exec(text)) !== null) {
        if (match.index > last) nodes.push(text.slice(last, match.index))
        const token = match[0]
        if (token.startsWith('**')) {
          nodes.push(h('strong', { key: `${keyPrefix}-b-${index++}`, style: { fontWeight: 650 } }, token.slice(2, -2)))
        } else {
          nodes.push(
            h(
              'code',
              {
                key: `${keyPrefix}-c-${index++}`,
                style: {
                  fontFamily: MONO,
                  fontSize: '0.9em',
                  background: COLORS.layer2,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 4,
                  padding: '1px 4px',
                },
              },
              token.slice(1, -1),
            ),
          )
        }
        last = match.index + token.length
      }
      if (last < text.length) nodes.push(text.slice(last))
      return nodes
    }

    function RichText({ text, tone }) {
      const lines = String(text || '').split(/\r?\n/)
      const blocks = []
      let list = null
      let paragraph = []
      let key = 0
      const flushParagraph = () => {
        if (!paragraph.length) return
        blocks.push(
          h(
            'p',
            { key: `p-${key++}`, style: { margin: '0 0 8px', lineHeight: 1.62 } },
            renderInline(paragraph.join('\n'), `p-${key}`),
          ),
        )
        paragraph = []
      }
      const flushList = () => {
        if (!list) return
        blocks.push(
          h(
            'ul',
            { key: `l-${key++}`, style: { margin: '0 0 10px', paddingLeft: 20, lineHeight: 1.62 } },
            list.map((item, i) => h('li', { key: i, style: { marginBottom: 3 } }, renderInline(item, `li-${key}-${i}`))),
          ),
        )
        list = null
      }
      for (const rawLine of lines) {
        const line = rawLine.trimEnd()
        if (!line.trim()) {
          flushParagraph()
          flushList()
          continue
        }
        const bullet = line.match(/^\s*[-*•]\s+(.*)$/)
        const numbered = line.match(/^\s*\d+[.)]\s+(.*)$/)
        if (bullet || numbered) {
          flushParagraph()
          if (!list) list = []
          list.push((bullet || numbered)[1])
          continue
        }
        flushList()
        const heading = line.match(/^(#{1,4})\s+(.*)$/)
        if (heading) {
          flushParagraph()
          const level = heading[1].length
          blocks.push(
            h(
              level <= 2 ? 'h3' : 'h4',
              {
                key: `h-${key++}`,
                style: {
                  margin: '14px 0 8px',
                  fontSize: level <= 2 ? 16 : 14,
                  fontWeight: 650,
                  lineHeight: 1.4,
                },
              },
              renderInline(heading[2], `h-${key}`),
            ),
          )
          continue
        }
        paragraph.push(line)
      }
      flushParagraph()
      flushList()
      if (!blocks.length && text) {
        blocks.push(h('p', { key: 'plain', style: { margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.62 } }, text))
      }
      return h('div', { style: { color: tone === 'error' ? COLORS.error : COLORS.text, fontSize: 14 } }, blocks)
    }

    function CodeCard({ t, code, onRun, running, fill = false, showCopy = true, codeTruncated = false }) {
      const [copied, setCopied] = React.useState(false)
      const [collapsed, setCollapsed] = React.useState(false)
      const highlighted = React.useMemo(() => highlightR(code), [code])
      const lineCount = code.split('\n').length
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(code)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {}
      }
      return h(
        'div',
        {
          className: 'rcoder-code-card',
          style: {
            '--dsw-alias-label-primary': '#e6edf3', '--dsw-alias-label-secondary': '#a5b4c3', '--dsw-alias-bg-layer-2': '#161b22', '--dsw-alias-border-l1': '#30363d', '--dsw-alias-brand-primary': '#79c0ff',
            marginTop: fill ? 0 : 12,
            display: fill ? 'flex' : undefined,
            flexDirection: fill ? 'column' : undefined,
            height: fill ? (collapsed ? 'auto' : '100%') : undefined,
            minHeight: 0,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 10,
            overflow: 'hidden',
            background: '#0d1117',
          },
        },
        h('style', null, '.rcoder-code-card .token.comment{color:#8b949e;font-style:italic}.rcoder-code-card .token.keyword{color:#ff7b72}.rcoder-code-card .token.string{color:#a5d6ff}.rcoder-code-card .token.number,.rcoder-code-card .token.boolean{color:#79c0ff}.rcoder-code-card .token.function{color:#d2a8ff}.rcoder-code-card .token.parameter{color:#ffa657}.rcoder-code-card .token.operator{color:#f2cc60}.rcoder-code-card .token.punctuation{color:#b1bac4}.rcoder-code-card .token.ellipsis{color:#79c0ff}.rcoder-code-card code::selection,.rcoder-code-card code *::selection{background:#264f78}'),
        h(
          'div',
          {
            style: {
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px 6px 12px',
              borderBottom: collapsed ? 'none' : `1px solid ${COLORS.border}`,
              color: COLORS.sub,
              fontSize: 12,
            },
          },
          h('span', { style: { fontWeight: 600, letterSpacing: '0.02em' } }, t('code')),
          codeTruncated ? h('span', { style: { fontSize: 10.5, color: '#f2cc60', padding: '1px 5px', border: '1px solid #30363d', borderRadius: 4 } }, t('partialCode')) : null,
          collapsed ? h('span', { style: { fontSize: 10.5, color: COLORS.sub } }, `${lineCount} ${t('codeLines')}`) : null,
          h('span', { style: { flex: 1 } }),
          showCopy
            ? h(Button, { onClick: copy, title: t('copy'), style: { height: 26, padding: '0 8px', fontSize: 12 } }, h(CopyIcon, { size: 13 }), copied ? t('copied') : t('copy'))
            : null,
          onRun
            ? h(
                Button,
                {
                  onClick: onRun,
                  disabled: running,
                  title: t('run'),
                  style: { height: 26, padding: '0 8px', fontSize: 12, color: COLORS.brand },
                },
                h(PlayIcon, { size: 12 }),
                running ? t('running') : t('run'),
              )
            : null,
          h(
            Button,
            {
              onClick: () => setCollapsed((value) => !value),
              title: collapsed ? t('expand') : t('collapse'),
              'aria-expanded': !collapsed,
              style: { width: 26, height: 26, padding: 0 },
            },
            collapsed ? h(ChevronDownIcon, { size: 14 }) : h(ChevronUpIcon, { size: 14 }),
          ),
        ),
        collapsed
          ? null
          : h(
              'pre',
              {
                style: {
                  margin: 0,
                  padding: '12px 14px',
                  flex: fill ? 1 : undefined,
                  minHeight: fill ? 0 : undefined,
                  maxHeight: fill ? 'none' : 420,
                  overflow: 'auto',
                  fontFamily: MONO,
                  fontSize: 12.5,
                  lineHeight: 1.55,
                  color: COLORS.text,
                  whiteSpace: 'pre',
                },
              },
              h('code', { className: 'language-r', dangerouslySetInnerHTML: { __html: highlighted } }),
            ),
      )
    }

    // Host checks decoded pixels. Legacy results must never be deleted based on file size.
    function meaningfulPlots(plots) {
      const seen = new Set()
      return (Array.isArray(plots) ? plots : []).filter(plot => {
        if (!plot?.dataUrl || seen.has(plot.dataUrl)) return false
        seen.add(plot.dataUrl)
        return true
      })
    }

    function PlotFigure({ t, plot, index, messageId, onOpenImage }) {
      return h(
        'figure',
        {
          style: {
            margin: 0,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 10,
            overflow: 'hidden',
            background: '#ffffff',
          },
        },
        h('img', {
          ...imageMenuProps(t),
          src: plot.dataUrl,
          alt: `${t('plot')} ${index + 1}`,
          onClick: () => onOpenImage?.(`${messageId}:plot:${index}`),
          title: t('zoomImage'),
          style: {
            display: 'block',
            width: '100%',
            maxHeight: 560,
            objectFit: 'contain',
            cursor: onOpenImage ? 'zoom-in' : 'default',
          },
        }),
        h(
          'figcaption',
          {
            style: {
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 8,
              padding: '6px 10px',
              background: COLORS.layer1,
              borderTop: `1px solid ${COLORS.border}`,
            },
          },
          h(
            'a',
            {
              href: plot.dataUrl,
              download: plot.name || `rcoder-plot-${index + 1}.png`,
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: COLORS.sub,
                fontSize: 12,
                textDecoration: 'none',
              },
            },
            h(DownloadIcon, { size: 13 }),
            t('download'),
          ),
        ),
      )
    }

    function PlotResults({ t, plots, messageId, onOpenImage }) {
      const [expanded, setExpanded] = React.useState(false)
      const visible = meaningfulPlots(plots)
      const primary = visible[0]
      if (!primary) return null
      const extras = visible.slice(1)
      return h(
        'div',
        { style: { marginTop: 10, display: 'grid', gap: 10 } },
        h(PlotFigure, { t, plot: primary, index: 0, messageId, onOpenImage }),
        extras.length
          ? expanded
            ? extras.map((plot, index) => h(PlotFigure, { key: index + 1, t, plot, index: index + 1, messageId, onOpenImage }))
            : h(
                'button',
                {
                  type: 'button',
                  onClick: () => setExpanded(true),
                  style: {
                    border: `1px dashed ${COLORS.border}`,
                    borderRadius: 8,
                    background: COLORS.layer1,
                    color: COLORS.sub,
                    fontSize: 12,
                    padding: '8px 10px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  },
                },
                (t('morePlots') || '').replace('$1', String(extras.length)),
              )
          : null,
      )
    }

    function RunCard({ t, run, running, messageId, onOpenImage }) {
      if (running && !run) {
        return h(
          'div',
          {
            style: {
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: COLORS.sub,
              fontSize: 13,
            },
          },
          h(Spinner, { size: 14 }),
          t('executing'),
        )
      }
      if (!run) return null
      const ok = Boolean(run.ok)
      const hasOutput = Boolean((run.stdout && run.stdout.trim()) || (run.stderr && run.stderr.trim()) || run.error)
      return h(
        'div',
        { style: { marginTop: 12 } },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: hasOutput ? 8 : 0,
              fontSize: 12.5,
              color: COLORS.sub,
            },
          },
          h(Pill, { tone: ok ? 'success' : 'error' }, ok ? t('runOk') : t('runFail')),
          run.durationMs ? h('span', null, `${(run.durationMs / 1000).toFixed(1)}s`) : null,
          run.rVersion ? h('span', { style: { fontFamily: MONO, fontSize: 11.5 } }, `R ${run.rVersion}`) : null,
          run.code === 'TIMEOUT' ? h('span', { style: { color: COLORS.error } }, run.error || '') : null,
        ),
        run.autoInstalled
          ? h(
              'div',
              { style: { marginTop: 6, fontSize: 11.5, color: COLORS.success } },
              `${t('autoInstalled')}: ${(run.autoInstalled.packages || []).join(', ')}`,
            )
          : run.install && !run.install.ok
            ? h(
                'div',
                { style: { marginTop: 6, fontSize: 11.5, color: COLORS.error, whiteSpace: 'pre-wrap' } },
                `${t('installFailed')}: ${run.install.error || ''}\n${(run.install.stderr || '').slice(0, 600)}`,
              )
            : null,
        hasOutput
          ? h(
              'div',
              {
                style: {
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 9,
                  background: COLORS.layer2,
                  padding: '10px 12px',
                  fontFamily: MONO,
                  fontSize: 12,
                  lineHeight: 1.55,
                  whiteSpace: 'pre-wrap',
                  maxHeight: 240,
                  overflow: 'auto',
                  color: !ok ? COLORS.error : COLORS.sub,
                },
              },
              [run.error, run.stderr, run.stdout].filter((part) => part && String(part).trim()).join('\n\n'),
            )
          : null,
        run.plots && run.plots.length
          ? h(PlotResults, { t, plots: run.plots, messageId, onOpenImage })
          : ok
            ? h('div', { style: { marginTop: 8, fontSize: 12.5, color: COLORS.warn } }, t('noPlot'))
            : null,
      )
    }

    function Spinner({ size = 14 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          style: { display: 'block', animation: 'rcoder-spin 0.9s linear infinite', flex: 'none' },
          'aria-hidden': true,
        },
        h('circle', { cx: 12, cy: 12, r: 9, stroke: COLORS.border2, strokeWidth: 2.4, fill: 'none', opacity: 0.45 }),
        h('path', { d: 'M21 12a9 9 0 0 0-9-9', stroke: COLORS.brand, strokeWidth: 2.4, fill: 'none', strokeLinecap: 'round' }),
      )
    }

    function messageStatus(t, phase, packages) {
      if (phase === 'thinking') return t('thinking')
      if (phase === 'running') return t('executing')
      if (phase === 'repairing') return t('repairing')
      if (phase === 'reviewing') return t('reviewing')
      if (phase === 'refining') return t('refining')
      if (phase === 'running-repair') return t('reRunning')
      if (phase === 'coding') return t('coding')
      if (phase === 'installing') {
        const list = Array.isArray(packages) && packages.length ? `: ${packages.join(', ')}` : '…'
        return `${t('installingPackages')}${list}`
      }
      if (phase === 'ready') return t('ready')
      return ''
    }

    function AttachmentChips({ images, onRemove, t }) {
      if (!images || !images.length) return null
      return h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 } },
        images.map((image, index) =>
          h(
            'div',
            {
              key: image.id || index,
              style: {
                position: 'relative',
                width: 76,
                height: 76,
                borderRadius: 10,
                overflow: 'hidden',
                border: `1px solid ${COLORS.border}`,
                background: COLORS.layer2,
              },
            },
            h('img', { ...imageMenuProps(t), src: image.dataUrl, alt: image.name || '', style: { width: '100%', height: '100%', objectFit: 'cover' } }),
            h(
              'button',
              {
                type: 'button',
                title: t('remove'),
                onClick: () => onRemove(index),
                style: {
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  width: 20,
                  height: 20,
                  borderRadius: 999,
                  border: 'none',
                  background: 'rgba(0,0,0,0.55)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: 0,
                },
              },
              h(CloseIcon, { size: 11 }),
            ),
          ),
        ),
      )
    }

    function formatBytes(bytes) {
      const value = Number(bytes || 0)
      if (value < 1024) return `${value} B`
      if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
      return `${(value / (1024 * 1024)).toFixed(1)} MB`
    }

    function DataChips({ files, onRemove, t }) {
      if (!files || !files.length) return null
      return h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 } },
        files.map((file, index) =>
          h(
            'div',
            {
              key: file.id || `${file.name}-${index}`,
              title: file.path || file.name,
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                maxWidth: 300,
                padding: '5px 8px',
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.layer2,
                color: COLORS.text,
                fontSize: 11.5,
              },
            },
            h(FileIcon, { size: 14 }),
            h(
              'span',
              { style: { minWidth: 0, display: 'grid', gap: 1 } },
              h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, file.name || 'data'),
              h(
                'span',
                { style: { fontSize: 9.5, color: COLORS.sub, whiteSpace: 'nowrap' } },
                file.rows
                  ? `${file.rows} × ${file.cols}`
                  : file.kind === 'text' && file.chars
                    ? `${file.chars} ${t('characters')}`
                    : file.size
                      ? formatBytes(file.size)
                      : '',
              ),
            ),
            onRemove
              ? h(
                  'button',
                  {
                    type: 'button',
                    title: t('remove'),
                    onClick: () => onRemove(index),
                    style: {
                      border: 'none',
                      background: 'transparent',
                      color: COLORS.sub,
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      marginLeft: 2,
                    },
                  },
                  h(CloseIcon, { size: 11 }),
                )
              : null,
          ),
        ),
      )
    }

    function UserMessage({ message, t, onOpenImage }) {
      return h(
        'div',
        { style: { display: 'flex', justifyContent: 'flex-end', marginBottom: 18 } },
        h(
          'div',
          {
            style: {
              maxWidth: '78%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 6,
            },
          },
          message.dataFiles && message.dataFiles.length
            ? h(DataChips, { files: message.dataFiles, t })
            : null,
          message.images && message.images.length
            ? h(
                'div',
                { style: { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' } },
                message.images.map((image, index) =>
                  h(
                    'button',
                    {
                      key: index,
                      type: 'button',
                      onClick: () => onOpenImage?.(`${message.id}:user:${index}`),
                      title: t('zoomImage'),
                      style: {
                        border: 'none',
                        padding: 0,
                        background: 'transparent',
                        cursor: 'zoom-in',
                        lineHeight: 0,
                        borderRadius: 10,
                      },
                    },
                    h('img', { ...imageMenuProps(t),
                      src: image.dataUrl,
                      alt: '',
                      style: {
                        maxWidth: 220,
                        maxHeight: 160,
                        objectFit: 'cover',
                        borderRadius: 10,
                        border: `1px solid ${COLORS.border}`,
                        background: COLORS.layer2,
                      },
                    }),
                  ),
                ),
              )
            : null,
          message.text
            ? h(
                'div',
                {
                  style: {
                    background: COLORS.layer2,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '14px 14px 4px 14px',
                    padding: '9px 14px',
                    fontSize: 14,
                    lineHeight: 1.55,
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                  },
                },
                message.text,
              )
            : null,
        ),
      )
    }

    function LiveStatus({ message, t }) {
      const [now, setNow] = React.useState(Date.now())
      React.useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(timer)
      }, [])
      const elapsed = Math.max(0, Math.floor((now - message.time) / 1000))
      const parts = [messageStatus(t, message.phase, message.installPackages) || t('thinking'), `${elapsed}s`]
      if (Number.isFinite(message.refinementRound)) parts.push(`${t('refinementRound')} ${message.refinementRound}/2`)
      if (message.outputChars > 0) parts.push(`${message.outputChars} ${t('receivedOutput')}`)
      return h('span', { role: 'status', 'aria-live': 'polite' }, parts.join(' · '))
    }

    function AssistantMessage({ message, t, onRun, onRetry, running, onOpenImage }) {
      const pending = message.pending
      return h(
        'div',
        { style: { display: 'flex', gap: 10, marginBottom: 20 } },
        h(
          'div',
          {
            style: {
              width: 26,
              height: 26,
              borderRadius: 8,
              background: COLORS.layer2,
              border: `1px solid ${COLORS.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
              marginTop: 1,
            },
          },
          h(Logo, { size: 18, muted: true }),
        ),
        h(
          'div',
          { style: { minWidth: 0, flex: 1, paddingTop: 2 } },
          h(
            'div',
            {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 6,
                fontSize: 12,
                color: COLORS.sub,
              },
            },
            h('span', { style: { fontWeight: 650, color: COLORS.text } }, t('assistant')),
            message.modelSelection ? h('span', { title: `${message.modelSelection.provider} / ${message.modelSelection.model}`, style: { overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 240, whiteSpace: 'nowrap' } }, `${message.modelSelection.displayName || message.modelSelection.model}${message.modelSelection.reasoningEffort ? ` · ${message.modelSelection.reasoningEffort}` : ''}`) : null,
            pending ? h(Spinner, { size: 12 }) : null,
            pending ? h(LiveStatus, { message, t }) : null,
            message.stopped ? h('span', null, t('stopped')) : null,
          ),
          pending && (message.text || message.code) ? h('details', { style: { margin: '8px 0', border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: '8px 12px', background: COLORS.layer2 } },
            h('summary', { style: { cursor: 'pointer', fontSize: 12, color: COLORS.sub } }, t('generationDetails')),
            h('div', { className: 'rcoder-scroll', style: { maxHeight: 220, overflowY: 'auto', marginTop: 8 } },
              message.text ? h(RichText, { text: message.text }) : null,
              message.code ? h(CodeCard, { t, code: message.code }) : null),
          ) : null,
          !pending && message.text ? h(RichText, { text: message.text, tone: message.error ? 'error' : undefined }) : null,
          !pending && message.code ? h(CodeCard, { t, code: message.code, onRun: onRun ? () => onRun(message) : undefined, running }) : null,
          message.run || message.runPending ? h(RunCard, { t, run: message.run, running: message.runPending, messageId: message.id, onOpenImage }) : null,
          !pending && message.code && !message.run && !message.runPending && !message.error && !message.stopped ? h('div', { style: { marginTop: 8, fontSize: 12.5, color: COLORS.sub } }, t('runSkipped')) : null,
          message.warnings && message.warnings.length
            ? h(
                'div',
                { style: { display: 'grid', gap: 4, marginTop: 8 } },
                [...new Set(message.warnings)].map((warning, index) =>
                  h(
                    'div',
                    {
                      key: index,
                      style: {
                        fontSize: 12,
                        color: COLORS.warn,
                        background: COLORS.layer2,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: 7,
                        padding: '6px 9px',
                        lineHeight: 1.45,
                      },
                    },
                    warning,
                  ),
                ),
              )
            : null,
          message.error && onRetry
            ? h(
                Button,
                {
                  variant: 'solid',
                  onClick: () => onRetry(message),
                  style: { marginTop: 10, height: 28, padding: '0 10px', fontSize: 12 },
                },
                t('retry'),
              )
            : null,
        ),
      )
    }

    function Hero({ t, onExample, onSample, sampleLoading }) {
      return h(
        'div',
        {
          className: 'rcoder-hero',
          style: {
            minHeight: 380,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 16px 24px',
          },
        },
        h(Logo, { size: 56 }),
        h('h1', { style: { margin: '18px 0 8px', fontSize: 24, lineHeight: 1.25, fontWeight: 650 } }, t('emptyTitle')),
        h('p', { style: { margin: '0 0 22px', maxWidth: 560, color: COLORS.sub, fontSize: 14, lineHeight: 1.65 } }, t('emptySubtitle')),
        h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 } },
          ['example1', 'example2', 'example3'].map((key) =>
            h(
              'button',
              {
                key,
                type: 'button',
                onClick: () => onExample(t(key)),
                style: {
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.layer1,
                  color: COLORS.sub,
                  borderRadius: 999,
                  padding: '7px 13px',
                  fontSize: 12.5,
                  cursor: 'pointer',
                  fontFamily: SANS,
                },
              },
              t(key),
            ),
          ),
        ),
        h(
          'div',
          {
            style: {
              width: '100%',
              maxWidth: 470,
              border: `1.5px dashed ${COLORS.border2}`,
              borderRadius: 12,
              padding: '14px 16px',
              color: COLORS.sub,
              fontSize: 12.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            },
          },
          h(FileIcon, { size: 15 }),
          t('emptyHint'),
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: onSample,
            disabled: sampleLoading,
            style: {
              marginTop: 12,
              border: 'none',
              background: 'transparent',
              color: COLORS.brand,
              fontSize: 12.5,
              cursor: sampleLoading ? 'progress' : 'pointer',
              padding: '4px 8px',
              fontFamily: SANS,
              opacity: sampleLoading ? 0.6 : 1,
            },
          },
          sampleLoading ? t('sampleLoading') : t('trySample'),
        ),
      )
    }

    function RPathPanel({ t, state, onSaved, compact }) {
      const settings = state?.settings || {}
      const [rPath, setRPath] = React.useState(settings.rPath || '')
      const [autoRun, setAutoRun] = React.useState(settings.autoRun !== false)
      const [visualRefinement, setVisualRefinement] = React.useState(settings.visualRefinement !== false)
      const [autoInstall, setAutoInstall] = React.useState(settings.autoInstall !== false)
      const [cranMirror, setCranMirror] = React.useState(settings.cranMirror || 'https://cloud.r-project.org')
      const [timeoutSeconds, setTimeoutSeconds] = React.useState(settings.timeoutSeconds || 90)
      const [busy, setBusy] = React.useState('')
      const [message, setMessage] = React.useState(null)
      const [candidates, setCandidates] = React.useState([])
      const status = state?.r

      React.useEffect(() => {
        setRPath(settings.rPath || '')
        setAutoRun(settings.autoRun !== false)
        setVisualRefinement(settings.visualRefinement !== false)
        setAutoInstall(settings.autoInstall !== false)
        setCranMirror(settings.cranMirror || 'https://cloud.r-project.org')
        setTimeoutSeconds(settings.timeoutSeconds || 90)
      }, [settings.rPath, settings.autoRun, settings.visualRefinement, settings.autoInstall, settings.cranMirror, settings.timeoutSeconds])

      const detect = async () => {
        setBusy('detect')
        setMessage(null)
        try {
          const result = await api('/api/rcoder/detect', { method: 'POST', body: '{}' })
          setCandidates(result.candidates || [])
          if (result.candidates && result.candidates.length) {
            const first = result.candidates[0]
            setRPath(first.script)
            setMessage({ tone: 'success', text: `${t('candidates')}：${result.candidates.length}` })
          } else {
            setMessage({ tone: 'error', text: t('rNotFound') })
          }
        } catch (cause) {
          setMessage({ tone: 'error', text: String(cause?.message ?? cause) })
        } finally {
          setBusy('')
        }
      }

      const test = async () => {
        setBusy('test')
        setMessage(null)
        try {
          const result = await api('/api/rcoder/test', { method: 'POST', body: JSON.stringify({ rPath }) })
          if (result.ok) setMessage({ tone: 'success', text: `R ${result.version} · ${result.script}` })
          else setMessage({ tone: 'error', text: result.error || t('rMissing') })
        } catch (cause) {
          setMessage({ tone: 'error', text: String(cause?.message ?? cause) })
        } finally {
          setBusy('')
        }
      }

      const save = async () => {
        setBusy('save')
        setMessage(null)
        try {
          const result = await api('/api/rcoder/settings', {
            method: 'POST',
            body: JSON.stringify({ rPath, autoRun, visualRefinement, autoInstall, timeoutSeconds, cranMirror }),
          })
          onSaved?.(result)
          if (result.r?.found) {
            setMessage({ tone: 'success', text: `${t('saved')} · R ${result.r.version || ''}`.trim() })
          } else {
            setMessage({ tone: 'error', text: result.r?.error || t('rNotFound') })
          }
        } catch (cause) {
          setMessage({ tone: 'error', text: String(cause?.message ?? cause) })
        } finally {
          setBusy('')
        }
      }

      return h(
        'div',
        { style: { display: 'grid', gap: compact ? 12 : 16 } },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 10,
              padding: '10px 12px',
              background: COLORS.layer2,
            },
          },
          h('span', {
            style: {
              width: 8,
              height: 8,
              borderRadius: 999,
              flex: 'none',
              background: status?.found ? COLORS.success : COLORS.error,
            },
          }),
          h(
            'div',
            { style: { minWidth: 0, flex: 1 } },
            h('div', { style: { fontSize: 13, fontWeight: 600 } }, status?.found ? t('rReady') : t('rMissing')),
            h(
              'div',
              { style: { fontSize: 12, color: COLORS.sub, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
              status?.found
                ? `R ${status.version || ''} · ${status.script}`
                : status?.error || t('rNotFound'),
            ),
          ),
          h(Pill, { tone: status?.found ? 'success' : 'error' }, status?.found ? `R ${status.version || ''}`.trim() : t('rMissing')),
        ),
        h(
          'label',
          { style: { display: 'grid', gap: 6 } },
          h('span', { style: { fontSize: 12.5, fontWeight: 600 } }, t('pathLabel')),
          h('input', {
            value: rPath,
            onChange: (event) => setRPath(event.target.value),
            placeholder: 'D:\\Program Files\\R\\R-4.4.2',
            spellCheck: false,
            style: {
              width: '100%',
              boxSizing: 'border-box',
              height: 36,
              borderRadius: 8,
              border: `1px solid ${COLORS.border2}`,
              background: COLORS.base,
              color: COLORS.text,
              padding: '0 10px',
              fontFamily: MONO,
              fontSize: 12.5,
              outline: 'none',
            },
          }),
          h('span', { style: { fontSize: 11.5, color: COLORS.sub, lineHeight: 1.5 } }, t('pathHint')),
        ),
        candidates.length
          ? h(
              'div',
              { style: { display: 'grid', gap: 6 } },
              h('div', { style: { fontSize: 12, color: COLORS.sub } }, t('candidates')),
              candidates.map((candidate) =>
                h(
                  'button',
                  {
                    key: candidate.script,
                    type: 'button',
                    onClick: () => setRPath(candidate.script),
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      textAlign: 'left',
                      border: `1px solid ${rPath === candidate.script ? COLORS.brand : COLORS.border}`,
                      borderRadius: 8,
                      background: COLORS.layer1,
                      color: COLORS.text,
                      padding: '8px 10px',
                      cursor: 'pointer',
                      fontFamily: MONO,
                      fontSize: 11.5,
                    },
                  },
                  h('span', { style: { color: COLORS.success, fontFamily: SANS, fontSize: 12, fontWeight: 600 } }, candidate.version || 'R'),
                  h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, candidate.script),
                ),
              ),
            )
          : null,
        h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
          h(Button, { variant: 'solid', onClick: detect, disabled: Boolean(busy) }, busy === 'detect' ? t('detecting') : t('detect')),
          h(Button, { variant: 'solid', onClick: test, disabled: Boolean(busy) }, busy === 'test' ? t('testing') : t('test')),
          h(Button, { variant: 'primary', onClick: save, disabled: Boolean(busy) }, busy === 'save' ? t('saving') : t('save')),
        ),
        message
          ? h(
              'div',
              {
                style: {
                  fontSize: 12,
                  lineHeight: 1.5,
                  color: message.tone === 'error' ? COLORS.error : COLORS.success,
                  overflowWrap: 'anywhere',
                },
              },
              message.text,
            )
          : null,
        h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' } },
          h(
            'label',
            { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, cursor: 'pointer' } },
            h('input', {
              type: 'checkbox',
              checked: autoRun,
              onChange: (event) => setAutoRun(event.target.checked),
              style: { width: 15, height: 15, accentColor: COLORS.brand },
            }),
            t('autoRun'),
          ),
          h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, cursor: 'pointer' } },
            h('input', { type: 'checkbox', checked: visualRefinement, onChange: event => setVisualRefinement(event.target.checked), style: { width: 15, height: 15, accentColor: COLORS.brand } }),
            t('visualRefinement'),
          ),
          h(
            'label',
            { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, cursor: 'pointer' } },
            h('input', {
              type: 'checkbox',
              checked: autoInstall,
              onChange: (event) => setAutoInstall(event.target.checked),
              style: { width: 15, height: 15, accentColor: COLORS.brand },
            }),
            t('autoInstall'),
          ),
          h(
            'label',
            { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5 } },
            t('timeout'),
            h('input', {
              type: 'number',
              min: 10,
              max: 300,
              value: timeoutSeconds,
              onChange: (event) => setTimeoutSeconds(Number(event.target.value)),
              style: {
                width: 66,
                height: 28,
                borderRadius: 7,
                border: `1px solid ${COLORS.border2}`,
                background: COLORS.base,
                color: COLORS.text,
                padding: '0 7px',
                fontSize: 12.5,
              },
            }),
          ),
        ),
        h(
          'label',
          { style: { display: 'grid', gap: 6 } },
          h('span', { style: { fontSize: 12, fontWeight: 600 } }, t('cranMirror')),
          h('input', {
            value: cranMirror,
            onChange: (event) => setCranMirror(event.target.value),
            spellCheck: false,
            style: {
              width: '100%',
              boxSizing: 'border-box',
              height: 32,
              borderRadius: 8,
              border: `1px solid ${COLORS.border2}`,
              background: COLORS.base,
              color: COLORS.text,
              padding: '0 9px',
              fontFamily: MONO,
              fontSize: 12,
              outline: 'none',
            },
          }),
          h('span', { style: { fontSize: 11, color: COLORS.sub, lineHeight: 1.5 } }, t('packagesHint')),
        ),
        state?.settingsFile
          ? h('div', { style: { fontSize: 11, color: COLORS.sub, fontFamily: MONO, overflowWrap: 'anywhere' } }, `${t('settingsFile')}: ${state.settingsFile}`)
          : null,
      )
    }

    function Modal({ t, open, title, subtitle, truncateSubtitle = false, icon, onClose, children, footer, actions, width = 600 }) {
      React.useEffect(() => {
        if (!open) return
        const onKey = (event) => {
          if (event.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [open, onClose])
      if (!open) return null
      return h(
        'div',
        {
          role: 'presentation',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) onClose()
          },
          style: {
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(0,0,0,0.42)',
            backdropFilter: 'blur(2px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          },
        },
        h(
          'div',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': title,
            onMouseDown: (event) => event.stopPropagation(),
            style: {
              width,
              maxWidth: '94vw',
              maxHeight: '88vh',
              display: 'flex',
              flexDirection: 'column',
              background: COLORS.overlay,
              color: COLORS.text,
              borderRadius: 14,
              border: `1px solid ${COLORS.border}`,
              boxShadow: '0 18px 60px rgba(0,0,0,0.28)',
              overflow: 'hidden',
            },
          },
          h(
            'div',
            {
              style: {
                flex: 'none',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: '16px 16px 14px 20px',
                borderBottom: `1px solid ${COLORS.border}`,
              },
            },
            icon ? h('div', { style: { flex: 'none', marginTop: 1 } }, icon) : null,
            h(
              'div',
              { style: { flex: 1, minWidth: 0 } },
              h('div', { style: { fontSize: 15, fontWeight: 650, lineHeight: 1.35 } }, title),
              subtitle
                ? h(
                    'div',
                    {
                      title: typeof subtitle === 'string' ? subtitle : undefined,
                      style: {
                        marginTop: 3,
                        fontSize: 12,
                        color: COLORS.sub,
                        lineHeight: 1.5,
                        ...(truncateSubtitle
                          ? { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }
                          : {}),
                      },
                    },
                    subtitle,
                  )
                : null,
            ),
            actions
              ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 4 } }, actions)
              : null,
            h(
              Button,
              { onClick: onClose, title: t('close'), style: { width: 28, height: 28, padding: 0 } },
              h(CloseIcon, { size: 15 }),
            ),
          ),
          h(
            'div',
            { className: 'rcoder-scroll', style: { flex: 1, minHeight: 0, overflowY: 'auto', padding: '16px 20px' } },
            children,
          ),
          footer
            ? h(
                'div',
                {
                  style: {
                    flex: 'none',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 8,
                    padding: '10px 16px',
                    borderTop: `1px solid ${COLORS.border}`,
                    background: COLORS.overlay,
                  },
                },
                footer,
              )
            : null,
        ),
      )
    }

    function ConfirmDialog({ t, state, onCancel, onConfirm }) {
      if (!state) return null
      const danger = state.tone === 'danger'
      return h(
        Modal,
        {
          t,
          open: true,
          title: state.title || t('confirm'),
          onClose: onCancel,
          width: 400,
          icon: danger
            ? h(
                'span',
                {
                  style: {
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(220, 38, 38, 0.10)',
                    color: COLORS.error,
                  },
                },
                h(TrashIcon, { size: 18 }),
              )
            : null,
          footer: h(
            'div',
            { style: { display: 'flex', gap: 8, width: '100%' } },
            h(
              Button,
              { variant: 'solid', onClick: onCancel, style: { flex: 1, height: 34 } },
              t('cancel'),
            ),
            h(
              Button,
              {
                variant: danger ? 'danger' : 'primary',
                onClick: onConfirm,
                style: { flex: 1, height: 34 },
              },
              state.confirmLabel || t('confirm'),
            ),
          ),
        },
        h(
          'div',
          { style: { fontSize: 13, lineHeight: 1.7, color: COLORS.sub, whiteSpace: 'pre-wrap' } },
          state.message,
        ),
      )
    }

    function nicknameLength(value) {
      return Array.from(String(value || '')).reduce((sum, char) => sum + (char.codePointAt(0) <= 127 ? 1 : 2), 0)
    }

    function normalizeNickname(value) {
      let result = '', length = 0
      for (const char of String(value || '').trim()) {
        length += char.codePointAt(0) <= 127 ? 1 : 2
        if (length > 12) break
        result += char
      }
      return result
    }

    function readNickname() {
      try { return String(localStorage.getItem('rcoder.submitter') || '').trim() } catch { return '' }
    }

    function NicknameSettings({ t }) {
      const [value, setValue] = React.useState(readNickname)
      const [savedValue, setSavedValue] = React.useState(readNickname)
      const [notice, setNotice] = React.useState('')
      return h('section', { style: { marginTop: 18, paddingTop: 18, borderTop: `1px solid ${COLORS.border}` } },
        h('label', { style: { display: 'grid', gap: 8, fontSize: 13, color: COLORS.text } },
          t('nickname'),
          h('input', { value, 'aria-label': t('nickname'), onChange: event => { setValue(event.nativeEvent.isComposing ? event.target.value : normalizeNickname(event.target.value)); setNotice('') }, onCompositionEnd: event => setValue(normalizeNickname(event.currentTarget.value)), style: { width: '100%', boxSizing: 'border-box', height: 34, padding: '0 10px', border: `1px solid ${COLORS.border}`, borderRadius: 7, background: COLORS.layer1, color: COLORS.text, fontFamily: SANS } }),
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, fontSize: 11.5, color: COLORS.sub } },
          h('span', { style: { flex: 1 } }, t('nicknameHint')),
          h('span', null, `${nicknameLength(value)}/12`),
          h(Button, { disabled: value.trim() === savedValue, onClick: () => { if (nicknameLength(value.trim()) > 12) { setNotice(t('nicknameTooLong')); return } try { const clean = value.trim(); localStorage.setItem('rcoder.submitter', clean); setValue(clean); setSavedValue(clean); setNotice(t('saved')) } catch { setNotice(t('nicknameSaveFailed')) } }, style: { height: 28 } }, t('save')),
        ),
        notice ? h('div', { role: 'status', style: { marginTop: 6, fontSize: 12, color: COLORS.sub } }, notice) : null,
      )
    }

    function slugify(text) {
      return String(text || '')
        .trim()
        .replace(/[\\/:*?"<>|\s]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40)
    }

    function dataUrlParts(dataUrl) {
      const comma = dataUrl.indexOf(',')
      if (comma < 0) return null
      const meta = dataUrl.slice(5, comma)
      const base64 = dataUrl.slice(comma + 1)
      const binary = atob(base64)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
      const mediaType = meta.split(';')[0] || 'image/png'
      const ext = mediaType === 'image/jpeg' ? 'jpg' : mediaType === 'image/webp' ? 'webp' : mediaType === 'image/gif' ? 'gif' : 'png'
      return { bytes, mediaType, ext }
    }

    const CRC_TABLE = (() => {
      const table = new Uint32Array(256)
      for (let n = 0; n < 256; n++) {
        let c = n
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
        table[n] = c >>> 0
      }
      return table
    })()

    function crc32(bytes) {
      let crc = 0xffffffff
      for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8)
      return (crc ^ 0xffffffff) >>> 0
    }

    function dosStamp(date) {
      const time = ((date.getHours() & 31) << 11) | ((date.getMinutes() & 63) << 5) | (Math.floor(date.getSeconds() / 2) & 31)
      const day = (((date.getFullYear() - 1980) & 127) << 9) | (((date.getMonth() + 1) & 15) << 5) | (date.getDate() & 31)
      return { time, date: day }
    }

    /** Minimal store-only ZIP writer so selected artifacts download in one file. */
    function buildZip(files) {
      const encoder = new TextEncoder()
      const stamp = dosStamp(new Date())
      const localChunks = []
      const centralChunks = []
      let offset = 0
      for (const file of files) {
        const nameBytes = encoder.encode(file.name)
        const data = file.data
        const crc = crc32(data)
        const local = new Uint8Array(30 + nameBytes.length)
        const lv = new DataView(local.buffer)
        lv.setUint32(0, 0x04034b50, true)
        lv.setUint16(4, 20, true)
        lv.setUint16(6, 0x0800, true)
        lv.setUint16(8, 0, true)
        lv.setUint16(10, stamp.time, true)
        lv.setUint16(12, stamp.date, true)
        lv.setUint32(14, crc, true)
        lv.setUint32(18, data.length, true)
        lv.setUint32(22, data.length, true)
        lv.setUint16(26, nameBytes.length, true)
        lv.setUint16(28, 0, true)
        local.set(nameBytes, 30)
        localChunks.push(local, data)

        const central = new Uint8Array(46 + nameBytes.length)
        const cv = new DataView(central.buffer)
        cv.setUint32(0, 0x02014b50, true)
        cv.setUint16(4, 20, true)
        cv.setUint16(6, 20, true)
        cv.setUint16(8, 0x0800, true)
        cv.setUint16(10, 0, true)
        cv.setUint16(12, stamp.time, true)
        cv.setUint16(14, stamp.date, true)
        cv.setUint32(16, crc, true)
        cv.setUint32(20, data.length, true)
        cv.setUint32(24, data.length, true)
        cv.setUint16(28, nameBytes.length, true)
        cv.setUint16(30, 0, true)
        cv.setUint16(32, 0, true)
        cv.setUint16(34, 0, true)
        cv.setUint16(36, 0, true)
        cv.setUint32(38, 0, true)
        cv.setUint32(42, offset, true)
        central.set(nameBytes, 46)
        centralChunks.push(central)
        offset += local.length + data.length
      }
      const centralSize = centralChunks.reduce((total, chunk) => total + chunk.length, 0)
      const eocd = new Uint8Array(22)
      const ev = new DataView(eocd.buffer)
      ev.setUint32(0, 0x06054b50, true)
      ev.setUint16(4, 0, true)
      ev.setUint16(6, 0, true)
      ev.setUint16(8, files.length, true)
      ev.setUint16(10, files.length, true)
      ev.setUint32(12, centralSize, true)
      ev.setUint32(16, offset, true)
      ev.setUint16(20, 0, true)
      return new Blob([...localChunks, ...centralChunks, eocd], { type: 'application/zip' })
    }

    function downloadBlob(blob, name) {
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = name
      anchor.style.display = 'none'
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    }

    async function downloadImage(src, name) {
      const response = await fetch(src, { signal: AbortSignal.timeout(30000) })
      if (!response.ok) throw new Error('Image request failed')
      const blob = await response.blob()
      const extension = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' }[blob.type]
      if (!extension || !blob.size) throw new Error('Unsupported image')
      const base = slugify(String(name || 'chart').replace(/\.(png|jpe?g|webp|gif)$/i, '')).slice(0, 100) || 'chart'
      downloadBlob(blob, `${base}.${extension}`)
    }

    function downloadArtifactSet(artifacts) {
      const encoder = new TextEncoder()
      const files = []
      const manifest = []
      const figures = []
      artifacts.forEach((artifact, index) => {
        const folder = `${String(index + 1).padStart(2, '0')}-${slugify(artifact.prompt || artifact.text || 'chart') || 'chart'}`
        const metadata = { model: modelName(artifact.model), title: artifact.title || '', category: artifact.category || '未分类', tags: Array.isArray(artifact.tags) ? artifact.tags.slice(0, 3) : [] }
        const entry = { folder, ...metadata, code: Boolean(artifact.code), plots: [] }
        if (artifact.code) {
          files.push({ name: `${folder}/code.R`, data: encoder.encode(artifact.code) })
        }
        if (artifact.text) {
          files.push({ name: `${folder}/analysis.md`, data: encoder.encode(artifact.text) })
        }
        ;(artifact.plots || []).forEach((plot, plotIndex) => {
          const parts = dataUrlParts(plot.dataUrl)
          if (!parts) return
          const name = `plot-${plotIndex + 1}.${parts.ext}`
          files.push({ name: `${folder}/${name}`, data: parts.bytes })
          entry.plots.push(name)
          figures.push({ id: `${artifact.id || folder}-${plotIndex + 1}`, file: `${folder}/${name}`, ...metadata })
        })
        manifest.push(entry)
      })
      files.push({ name: 'catalog.json', data: encoder.encode(JSON.stringify({ figures }, null, 2)) })
      files.push({
        name: 'manifest.json',
        data: encoder.encode(
          JSON.stringify(
            {
              generatedAt: new Date().toISOString(),
              generator: 'Rcoder',
              artifacts: manifest,
            },
            null,
            2,
          ),
        ),
      })
      downloadBlob(buildZip(files), `rcoder-artifacts-${new Date().toISOString().replace(/[:.]/g, '-')}.zip`)
    }

    const DB_NAME = 'dsh-rcoder'
    const DB_VERSION = 1
    const memoryDb = { conversations: new Map(), messages: new Map() }
    let dbPromise
    const storageListeners = new Set()
    function reportStorageFailure() {
      for (const listener of storageListeners) listener()
    }

    function openDb() {
      if (typeof indexedDB === 'undefined') { reportStorageFailure(); return Promise.resolve(null) }
      if (!dbPromise) {
        dbPromise = new Promise((resolve) => {
          let request
          try {
            request = indexedDB.open(DB_NAME, DB_VERSION)
          } catch {
            resolve(null)
            return
          }
          request.onupgradeneeded = () => {
            const db = request.result
            if (!db.objectStoreNames.contains('conversations')) {
              const store = db.createObjectStore('conversations', { keyPath: 'id' })
              store.createIndex('updatedAt', 'updatedAt')
            }
            if (!db.objectStoreNames.contains('messages')) {
              const store = db.createObjectStore('messages', { keyPath: 'id' })
              store.createIndex('conversationId', 'conversationId')
            }
          }
          request.onsuccess = () => resolve(request.result)
          request.onerror = () => resolve(null)
          request.onblocked = () => resolve(null)
        })
      }
      return dbPromise.then(db => { if (!db) reportStorageFailure(); return db })
    }

    function idbRequest(request) {
      return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
    }

    function idbDone(transaction) {
      return new Promise((resolve, reject) => {
        transaction.oncomplete = () => resolve()
        transaction.onerror = () => reject(transaction.error)
        transaction.onabort = () => reject(transaction.error)
      })
    }

    async function dbListConversations() {
      const db = await openDb()
      if (!db) return [...memoryDb.conversations.values()].sort((a, b) => b.updatedAt - a.updatedAt)
      try {
        const transaction = db.transaction('conversations', 'readonly')
        const items = await idbRequest(transaction.objectStore('conversations').getAll())
        return (items || []).sort((a, b) => b.updatedAt - a.updatedAt)
      } catch {
        reportStorageFailure()
        return []
      }
    }

    async function dbGetMessages(conversationId) {
      const db = await openDb()
      if (!db) {
        return [...memoryDb.messages.values()]
          .filter((message) => message.conversationId === conversationId)
          .sort((a, b) => a.time - b.time)
      }
      try {
        const transaction = db.transaction('messages', 'readonly')
        const index = transaction.objectStore('messages').index('conversationId')
        const items = await idbRequest(index.getAll(IDBKeyRange.only(conversationId)))
        return (items || []).sort((a, b) => a.time - b.time)
      } catch {
        reportStorageFailure()
        return []
      }
    }

    // Each turn and its sidebar summary share one transaction. Only a full restore replaces history.
    async function writeMessages(conversationId, messages, meta, { replace = false, remove = [] } = {}) {
      const records = messages.map(message => {
        const record = { ...message, conversationId, id: message.id || newId(), time: message.time || Date.now(),
          pending: false, phase: '', runPending: false }
        delete record.delta
        return record
      })
      const db = await openDb()
      if (!db) {
        if (replace) {
          for (const [key, item] of memoryDb.messages) {
            if (item.conversationId === conversationId) memoryDb.messages.delete(key)
          }
        }
        for (const key of remove) memoryDb.messages.delete(key)
        for (const record of records) memoryDb.messages.set(record.id, record)
        if (meta) memoryDb.conversations.set(conversationId, meta)
        return
      }
      try {
        const tx = db.transaction(['messages', 'conversations'], 'readwrite')
        const store = tx.objectStore('messages')
        const put = () => {
          if (meta) tx.objectStore('conversations').put(meta)
          for (const key of remove) store.delete(key)
          for (const record of records) store.put(record)
        }
        if (replace) {
          const keys = store.index('conversationId').getAllKeys(IDBKeyRange.only(conversationId))
          keys.onsuccess = () => {
            for (const key of keys.result) store.delete(key)
            put()
          }
        } else put()
        await idbDone(tx)
      } catch { reportStorageFailure() }
    }

    async function dbPutConversation(meta) {
      await writeMessages(meta.id, [], meta)
    }

    // Late R results may only patch a still-existing message with the same code.
    async function dbUpdateRun(conversationId, message, run) {
      const patch = (current, save) => {
        if (current?.conversationId === conversationId && current.code === message.code) {
          save({ ...current, run, runPending: false })
        }
      }
      const db = await openDb()
      if (!db) {
        patch(memoryDb.messages.get(message.id), record => memoryDb.messages.set(record.id, record))
        return
      }
      try {
        const tx = db.transaction('messages', 'readwrite')
        const store = tx.objectStore('messages')
        const request = store.get(message.id)
        request.onsuccess = () => patch(request.result, record => store.put(record))
        await idbDone(tx)
      } catch { reportStorageFailure() }
    }

    async function dbDeleteConversation(conversationId) {
      const db = await openDb()
      if (!db) {
        memoryDb.conversations.delete(conversationId)
        for (const [id, message] of memoryDb.messages) {
          if (message.conversationId === conversationId) memoryDb.messages.delete(id)
        }
        return
      }
      try {
        const tx = db.transaction(['conversations', 'messages'], 'readwrite')
        const store = tx.objectStore('messages')
        const keys = store.index('conversationId').getAllKeys(IDBKeyRange.only(conversationId))
        keys.onsuccess = () => {
          for (const key of keys.result) store.delete(key)
          tx.objectStore('conversations').delete(conversationId)
        }
        await idbDone(tx)
      } catch { reportStorageFailure() }
    }

    function conversationMeta(id, messages, previous) {
      const firstUser = messages.find((message) => message.role === 'user' && message.text)
      const last = [...messages].reverse().find((message) => message.text)
      return {
        id,
        title: previous?.title || (firstUser?.text || '').replace(/\s+/g, ' ').trim().slice(0, 60),
        preview: (last?.text || '').replace(/\s+/g, ' ').trim().slice(0, 120),
        createdAt: previous?.createdAt || Date.now(),
        updatedAt: Date.now(),
        messageCount: messages.length,
        modelSelection: previous?.modelSelection || null,
      }
    }

    async function persistConversation(conversationId, messages, previousMeta) {
      const meta = conversationMeta(conversationId, messages, previousMeta)
      await writeMessages(conversationId, messages, meta, { replace: true })
      return meta
    }

    function formatConversationTime(value) {
      const date = new Date(value || Date.now())
      const now = new Date()
      const hh = String(date.getHours()).padStart(2, '0')
      const mm = String(date.getMinutes()).padStart(2, '0')
      if (date.toDateString() === now.toDateString()) return `${hh}:${mm}`
      return `${date.getMonth() + 1}-${date.getDate()} ${hh}:${mm}`
    }

    function conversationMarkdown(conversation, messages, t) {
      const title = String(conversation.title || t('newChat')).replace(/[\r\n]+/g, ' ')
      const lines = [`# ${title}`, '']
      const fenced = text => {
        const longest = Math.max(2, ...(String(text).match(/`+/g) || []).map(run => run.length))
        const fence = '`'.repeat(longest + 1)
        return `${fence}r\n${text}\n${fence}`
      }
      for (const message of messages) {
        if (!['user', 'assistant'].includes(message.role)) continue
        lines.push(`## ${message.role === 'user' ? t('you') : t('assistant')}`, '')
        if (message.modelSelection?.model) lines.push(`${t('model')}: ${modelName(message.modelSelection.model)}`, '')
        if (message.text) lines.push(message.text, '')
        if (message.code) lines.push(fenced(message.code), '')
        for (const file of message.dataFiles || []) lines.push(`- ${String(file.name || '').replace(/[\r\n]/g, ' ')}`)
        if (message.dataFiles?.length) lines.push('')
        const pictures = [...(message.images || []), ...meaningfulPlots(message.run?.plots)]
        for (const picture of pictures) {
          if (/^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(picture.dataUrl || '')) lines.push(`![${t('image')}](<${picture.dataUrl}>)`, '')
        }
      }
      return lines.join('\n')
    }

    function ConversationMenu({ menu, t, onClose, onExport, onDelete }) {
      const ref = React.useRef(null)
      const [position, setPosition] = React.useState({ x: menu.x, y: menu.y })
      React.useLayoutEffect(() => {
        const bounds = ref.current.getBoundingClientRect()
        setPosition({ x: Math.max(8, Math.min(menu.x, window.innerWidth - bounds.width - 8)), y: Math.max(8, Math.min(menu.y, window.innerHeight - bounds.height - 8)) })
        ref.current.querySelector('button')?.focus()
      }, [menu])
      React.useEffect(() => {
        const outside = event => { if (!ref.current?.contains(event.target)) onClose(false) }
        const dismiss = () => onClose(false)
        document.addEventListener('pointerdown', outside, true)
        window.addEventListener('resize', dismiss)
        window.addEventListener('scroll', outside, true)
        return () => { document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', dismiss); window.removeEventListener('scroll', outside, true) }
      }, [onClose])
      const item = (label, IconComponent, action, danger = false) => h('button', {
        type: 'button', role: 'menuitem', onClick: () => { onClose(false); action(menu.id) },
        style: { width: '100%', border: 'none', borderRadius: 6, background: 'transparent', color: danger ? COLORS.error : COLORS.text, display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', fontFamily: SANS, fontSize: 12.5, cursor: 'pointer', textAlign: 'left' },
      }, h(IconComponent, { size: 15 }), label)
      return h('div', {
        ref, role: 'menu', className: 'rcoder-conversation-menu', 'aria-label': t('conversation'),
        onContextMenu: event => event.preventDefault(),
        onKeyDown: event => {
          const buttons = [...ref.current.querySelectorAll('button')]
          const index = buttons.indexOf(document.activeElement)
          if (event.key === 'Escape' || event.key === 'Tab') { if (event.key === 'Escape') event.preventDefault(); onClose(event.key === 'Escape'); return }
          if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            event.preventDefault()
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
            buttons[next]?.focus()
          }
        },
        style: { position: 'fixed', top: position.y, left: position.x, zIndex: 2000, minWidth: 200, maxWidth: 'calc(100vw - 16px)', padding: 5, border: `1px solid ${COLORS.border2}`, borderRadius: 10, background: COLORS.base, color: COLORS.text, boxShadow: '0 8px 28px #00000024' },
      }, item(t('exportConversation'), DownloadIcon, onExport), h('div', { style: { height: 1, background: COLORS.border, margin: '4px 5px' } }), item(t('delete'), TrashIcon, onDelete, true))
    }

    // This WeChat community is intentionally offered only in the Chinese UI.
    function CommunityGroupCard({ t, anchorRef, onClose }) {
      const [failed, setFailed] = React.useState(false)
      const ref = React.useRef(null)
      React.useEffect(() => { ref.current?.focus() }, [])
      React.useEffect(() => {
        const outside = event => {
          if (!ref.current?.contains(event.target) && !anchorRef.current?.contains(event.target)) onClose(false)
        }
        const escape = event => {
          if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose() }
        }
        const focusOutside = event => {
          if (!ref.current?.contains(event.target) && !anchorRef.current?.contains(event.target)) onClose(false)
        }
        document.addEventListener('pointerdown', outside, true)
        document.addEventListener('focusin', focusOutside)
        document.addEventListener('keydown', escape, true)
        return () => { document.removeEventListener('pointerdown', outside, true); document.removeEventListener('focusin', focusOutside); document.removeEventListener('keydown', escape, true) }
      }, [anchorRef, onClose])
      return h('section', {
        ref, id: 'rcoder-community-card', role: 'dialog', 'aria-label': '加入交流群', tabIndex: -1,
        style: { position: 'absolute', zIndex: 20, left: 8, right: 8, bottom: 'calc(100% + 6px)', maxHeight: 'calc(100dvh - 126px)', boxSizing: 'border-box', overflowY: 'auto', background: COLORS.base, color: COLORS.text, border: `1px solid ${COLORS.border2}`, borderRadius: 12, boxShadow: '0 6px 22px #00000018', outline: 'none', fontFamily: SANS },
      },
        h('header', { style: { display: 'flex', alignItems: 'flex-start', gap: 4, padding: '12px 8px 10px 12px', borderBottom: `1px solid ${COLORS.border}` } },
          h('a', { href: 'https://rcoder.top', target: '_blank', rel: 'noopener noreferrer', title: '访问 Rcoder 网站（新窗口打开）', 'aria-label': 'Rcoder：AI 帮您做数据分析', className: 'rcoder-community-link', style: { flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 7, color: 'inherit', textDecoration: 'none', borderRadius: 6 } },
            h(Logo, { size: 24 }),
            h('span', null,
              h('span', { style: { display: 'block', fontSize: 14, fontWeight: 650, lineHeight: 1.5 } }, 'Rcoder'),
              h('span', { style: { display: 'block', marginTop: 2, fontSize: 11.5, lineHeight: 1.5, color: COLORS.sub, textDecoration: 'underline', textUnderlineOffset: '3px', textDecorationColor: 'currentColor' } }, 'AI 帮您做数据分析'),
            ),
          ),
          h('button', { type: 'button', className: 'rcoder-button', onClick: () => onClose(), 'aria-label': t('close'), title: t('close'), style: { display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', width: 20, height: 22, padding: 0, border: 'none', borderRadius: 5, background: 'transparent', color: COLORS.sub, cursor: 'pointer' } }, h(CloseIcon, { size: 14 })),
        ),
        h('div', { style: { textAlign: 'center', padding: '10px 10px 12px' } },
          failed
            ? h('p', { role: 'status', style: { color: COLORS.sub, fontSize: 13, padding: '32px 0' } }, '二维码暂时无法加载，请稍后重试。')
            : h('img', { src: '/api/rcoder/community-qr', alt: 'Rcoder 作图微信交流群二维码', draggable: false, onError: () => setFailed(true), style: { display: 'block', width: '100%', aspectRatio: '1', objectFit: 'contain', margin: '0 auto', borderRadius: 10, background: '#fff' } }),
          h('p', { style: { margin: '10px 0 0', fontSize: 12, lineHeight: 1.5, color: COLORS.sub } }, '微信扫一扫'),
        ),
      )
    }

    function ConversationPanel({
      t,
      conversations,
      activeId,
      search,
      onSearch,
      onNew,
      onSelect,
      onDelete,
      onExport,
      onClear,
      onClose,
    }) {
      const [menu, setMenu] = React.useState(null)
      const [communityOpen, setCommunityOpen] = React.useState(false)
      const communityTrigger = React.useRef(null)
      const isChinese = t('uiLanguage') === 'zh'
      const closeCommunity = React.useCallback((restore = true) => {
        setCommunityOpen(false)
        if (restore) communityTrigger.current?.focus()
      }, [])
      React.useEffect(() => { if (!isChinese) setCommunityOpen(false) }, [isChinese])
      const closeMenu = React.useCallback((restore = true) => {
        if (restore && menu?.trigger?.isConnected) menu.trigger.focus()
        setMenu(null)
      }, [menu])
      const openMenu = (event, id, keyboard = false) => {
        event.preventDefault(); event.stopPropagation()
        const bounds = event.currentTarget.getBoundingClientRect()
        setMenu({ id, trigger: event.currentTarget, x: keyboard ? bounds.left + 12 : event.clientX, y: keyboard ? bounds.bottom : event.clientY })
      }
      const query = search.trim().toLowerCase()
      const items = query
        ? conversations.filter((conversation) =>
            `${conversation.title || ''} ${conversation.preview || ''}`.toLowerCase().includes(query),
          )
        : conversations
      return h(React.Fragment, null, h(
        'aside',
        {
          className: 'rcoder-conversations',
          style: {
            width: 224,
            flex: 'none',
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            borderRight: `1px solid ${COLORS.border}`,
            background: COLORS.layer1,
            position: 'relative',
            zIndex: 3,
          },
        },
        h(
          'div',
          {
            style: {
              height: 42,
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '0 8px 0 11px',
              borderBottom: `1px solid ${COLORS.border}`,
            },
          },
          h(ListIcon, { size: 15 }),
          h('span', { style: { fontSize: 12.5, fontWeight: 650, flex: 1 } }, t('conversations')),
          h(
            'button',
            {
              type: 'button',
              title: t('newChat'),
              onClick: onNew,
              style: {
                width: 26,
                height: 26,
                borderRadius: 7,
                border: 'none',
                background: COLORS.layer2,
                color: COLORS.text,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
              },
            },
            h(PlusIcon, { size: 14 }),
          ),
          h(
            'button',
            {
              type: 'button',
              title: t('clear'),
              onClick: onClear,
              style: { border: 'none', background: 'transparent', color: COLORS.sub, cursor: 'pointer', padding: 3, display: 'flex' },
            },
            h(TrashIcon, { size: 13 }),
          ),
          h(
            'button',
            {
              type: 'button',
              title: t('closeConversations'),
              'aria-label': t('closeConversations'),
              onClick: onClose,
              style: { border: 'none', background: 'transparent', color: COLORS.sub, cursor: 'pointer', padding: 3, display: 'flex' },
            },
            h(ChevronLeftIcon, { size: 14 }),
          ),
        ),
        h(
          'div',
          { style: { flex: 'none', padding: '8px 9px' } },
          h('input', {
            value: search,
            onChange: (event) => onSearch(event.target.value),
            placeholder: t('searchConversations'),
            style: {
              width: '100%',
              boxSizing: 'border-box',
              height: 30,
              borderRadius: 7,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.base,
              color: COLORS.text,
              padding: '0 8px',
              fontSize: 11.5,
              outline: 'none',
              fontFamily: SANS,
            },
          }),
        ),
        h(
          'div',
          { style: { flex: 1, minHeight: 0, overflowY: 'auto', padding: '0 7px 8px' }, className: 'rcoder-scroll' },
          items.length
            ? items.map((conversation) =>
                h(
                  'div',
                  {
                    key: conversation.id,
                    role: 'button',
                    tabIndex: 0,
                    className: 'rcoder-conversation-row',
                    'aria-current': conversation.id === activeId ? 'true' : undefined,
                    onContextMenu: event => openMenu(event, conversation.id),
                    onClick: () => onSelect(conversation.id),
                    onKeyDown: (event) => {
                      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) { openMenu(event, conversation.id, true); return }
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelect(conversation.id)
                      }
                    },
                    style: {
                      position: 'relative',
                      padding: '8px 9px',
                      borderRadius: 8,
                      marginBottom: 3,
                      cursor: 'pointer',
                      background: conversation.id === activeId ? COLORS.layer2 : 'transparent',
                      border: `1px solid ${conversation.id === activeId ? COLORS.border2 : 'transparent'}`,
                    },
                  },
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'baseline', gap: 6 } },
                    h(
                      'span',
                      {
                        style: {
                          flex: 1,
                          minWidth: 0,
                          fontSize: 11.8,
                          fontWeight: conversation.id === activeId ? 650 : 500,
                          color: COLORS.text,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        },
                      },
                      conversation.title || t('newChat'),
                    ),
                    h('span', { style: { fontSize: 9.5, color: COLORS.sub, flex: 'none' } }, formatConversationTime(conversation.updatedAt)),
                  ),
                  h(
                    'div',
                    {
                      style: {
                        marginTop: 2,
                        fontSize: 10.5,
                        lineHeight: 1.4,
                        color: COLORS.sub,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      },
                    },
                    conversation.preview || `${conversation.messageCount || 0} ${t('messageCount')}`,
                  ),
                ),
              )
            : h(
                'div',
                {
                  style: {
                    minHeight: 180,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: 14,
                    color: COLORS.sub,
                    fontSize: 11.5,
                    lineHeight: 1.6,
                  },
                },
                query ? t('noSearchResults') : t('noConversations'),
              ),
        ),
        isChinese ? h('div', { style: { position: 'relative', flex: 'none', borderTop: `1px solid ${COLORS.border}`, padding: '6px 8px' } },
          communityOpen ? h(CommunityGroupCard, { t, anchorRef: communityTrigger, onClose: closeCommunity }) : null,
          h('button', { ref: communityTrigger, type: 'button', className: 'rcoder-button rcoder-community-entry', onClick: () => setCommunityOpen(value => !value), 'aria-haspopup': 'dialog', 'aria-expanded': communityOpen, 'aria-controls': communityOpen ? 'rcoder-community-card' : undefined, title: '扫码加入交流群', style: { display: 'flex', alignItems: 'center', gap: 8, width: '100%', minHeight: 32, padding: '6px 8px', border: 'none', borderRadius: 7, background: 'transparent', color: COLORS.sub, fontFamily: SANS, fontSize: 12, textAlign: 'left', cursor: 'pointer' } },
            h(Icon, { size: 15 }, h('path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M15 3.13a4 4 0 0 1 0 7.75' }), h('circle', { cx: 9, cy: 7, r: 4 })),
            h('span', { style: { flex: 1 } }, '加入交流群'),
            h(ChevronRightIcon, { size: 13 }),
          ),
        ) : null,
      ), menu ? h(ConversationMenu, { menu, t, onClose: closeMenu, onExport, onDelete }) : null)
    }

    function modelName(value) { return String(value || '').split('/').map(part => part.trim()).filter(Boolean).pop() || '' }

    function chartMetadataText(artifact, t) {
      return [artifact.category || t('uncategorized'), ...(artifact.model ? [modelName(artifact.model)] : []), ...(Array.isArray(artifact.tags) ? artifact.tags.slice(0, 3).map((tag) => `#${tag}`) : [])].join(' · ')
    }

    function ChartMetadata({ artifact, t }) {
      const chip = (key, label, color, background, description = label) => h('span', {
        key, title: description, 'aria-label': description,
        style: { color, background, borderRadius: 999, padding: '2px 7px', fontSize: 10.5, lineHeight: 1.5, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      }, label)
      return h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 } },
        chip('category', artifact.category || t('uncategorized'), '#1e40af', '#dbeafe'),
        artifact.model ? chip('model', modelName(artifact.model), '#6b21a8', '#f3e8ff', `${t('model')}: ${modelName(artifact.model)}`) : null,
        ...(artifact.tags || []).slice(0, 3).map((tag, i) => chip(`tag-${i}`, `#${tag}`, '#475569', '#f1f5f9')),
        Object.prototype.hasOwnProperty.call(artifact, 'submitter') ? chip('author', artifact.submitter || t('anonymous'), '#166534', '#dcfce7', `${t('author')}: ${artifact.submitter || t('anonymous')}`) : null,
      )
    }

    function ArtifactCard({ t, artifact, selected = false, selectionMode = false, onToggle, onOpen, onDelete }) {
      const plot = artifact.plots && artifact.plots[0]
      return h(
        'div',
        {
          className: 'rcoder-artifact-card',
          style: {
            border: `1px solid ${selected ? COLORS.brand : COLORS.border}`,
            borderRadius: 10,
            background: COLORS.base,
            overflow: 'hidden',
            marginBottom: 10,
            boxShadow: selected ? `0 0 0 1px ${COLORS.brand} inset` : 'none',
          },
        },
        h(
          'div',
          {
            className: 'rcoder-artifact-heading',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 8px',
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.layer2,
            },
          },
          selectionMode ? h('input', {
            type: 'checkbox',
            checked: selected,
            onChange: onToggle,
            'aria-label': t('artifact'),
            style: { width: 14, height: 14, accentColor: COLORS.brand, cursor: 'pointer' },
          }) : null,
          h('div', { style: { flex: 1, minWidth: 0 } },
            h('div', { title: artifact.title || `${t('artifact')} #${artifact.index}`, style: { fontSize: 12.5, fontWeight: 650, color: COLORS.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.5 } }, artifact.title || `${t('artifact')} #${artifact.index}`),
          ),
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: onOpen,
            style: { display: 'block', width: '100%', border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', textAlign: 'left' },
          },
          plot
            ? h('img', { ...imageMenuProps(t, onDelete),
                src: plot.dataUrl,
                alt: artifact.title || t('artifact'), loading: 'lazy', draggable: false,
                style: { display: 'block', width: '100%', height: 180, userSelect: 'none', objectFit: 'contain', background: '#ffffff' },
              })
            : h(
                'div',
                {
                  style: {
                    height: 90,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: COLORS.sub,
                    fontSize: 11.5,
                    background: COLORS.layer2,
                  },
                },
                t('galleryEmpty'),
              ),
        ),
      )
    }

    function SidebarExpand({ side, label, onClick }) {
      return h('div', {
        style: { width: 0, flex: '0 0 0', position: 'relative', zIndex: 3 },
      }, h('button', {
        type: 'button', title: label, 'aria-label': label, 'aria-expanded': false,
        onClick, className: 'rcoder-button',
        style: { position: 'absolute', top: 7, [side]: 4, width: 24, height: 28, border: 'none', borderRadius: 6, background: COLORS.base, color: COLORS.sub, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 },
      }, h(side === 'left' ? ChevronRightIcon : ChevronLeftIcon, { size: 15 })))
    }

    function SelectionToolbar({ t, selectionMode, onModeChange, allSelected, selectedCount, onClearSelection, onSelectAll, onDownloadSelected, onDeleteSelected, busy = false }) {
      return h(
          'div',
          { style: { flex: 'none', padding: '6px 10px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: 7, fontSize: 11.5, color: COLORS.sub } },
          h(Button, { onClick: onModeChange, disabled: busy, style: { height: 28, padding: '0 5px', fontSize: 11.5 } }, selectionMode ? t('endSelection') : t('selectionMode')),
          selectionMode ? h('label', { style: { display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' } },
            h('input', {
              type: 'checkbox',
              checked: allSelected,
              onChange: () => (allSelected ? onClearSelection() : onSelectAll()),
              style: { width: 14, height: 14, accentColor: COLORS.brand, cursor: 'pointer' },
            }),
            allSelected ? t('clearSelection') : t('selectAll'),
          ) : null,
          h('span', { style: { flex: 1 } }),
          selectionMode ? h('span', null, `${selectedCount} ${t('selectedCount')}`) : null,
          ...(selectionMode ? [
            { label: t('downloadSelected'), action: onDownloadSelected, disabled: selectedCount === 0 || busy, icon: DownloadIcon, color: COLORS.sub },
            ...(onDeleteSelected ? [{ label: busy ? t('generatingNoDelete') : t('deleteSelected'), action: onDeleteSelected, disabled: selectedCount === 0 || busy, icon: TrashIcon, color: COLORS.error }] : []),
          ] : []).map(({ label, action, disabled, icon, color }) => h('button', {
            key: label,
            type: 'button',
            title: label,
            'aria-label': label,
            onClick: action,
            disabled,
            className: 'rcoder-button',
            style: { width: 28, height: 28, padding: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none', border: 'none', borderRadius: 6, background: 'transparent', color, opacity: disabled ? 0.4 : 1, cursor: disabled ? 'not-allowed' : 'pointer' },
          }, h(icon, { size: 15 }))),
        )
    }

    function GalleryPanel({
      t,
      artifacts,
      selected,
      onToggle,
      onSelectAll,
      onClearSelection,
      onDownloadSelected,
      onDeleteSelected,
      busy,
      onOpen,
      onDelete,
      onClose,
    }) {
      const [selectionMode, setSelectionMode] = React.useState(false)
      const allSelected = artifacts.length > 0 && artifacts.every((artifact) => selected.has(artifact.id))
      return h(
        'aside',
        {
          className: 'rcoder-gallery',
          style: {
            width: 318,
            flex: 'none',
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            borderLeft: `1px solid ${COLORS.border}`,
            background: COLORS.layer1,
            position: 'relative',
            zIndex: 4,
          },
        },
        h(
          'div',
          {
            style: {
              height: 42,
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '0 10px 0 12px',
              borderBottom: `1px solid ${COLORS.border}`,
            },
          },
          h(GalleryIcon, { size: 15 }),
          h('span', { style: { fontSize: 12.5, fontWeight: 650 } }, t('gallery')),
          h(
            'span',
            {
              style: {
                minWidth: 20,
                height: 18,
                padding: '0 6px',
                borderRadius: 999,
                background: COLORS.layer2,
                color: COLORS.sub,
                fontSize: 10.5,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              },
            },
            artifacts.length,
          ),
          h('span', { style: { flex: 1 } }),
          h(
            'button',
            {
              type: 'button',
              title: t('closeGallery'),
              'aria-label': t('closeGallery'),
              onClick: onClose,
              style: { border: 'none', background: 'transparent', color: COLORS.sub, cursor: 'pointer', padding: 3, display: 'flex' },
            },
            h(ChevronRightIcon, { size: 14 }),
          ),
        ),
        h(SelectionToolbar, {
          t, selectionMode, onModeChange: () => { setSelectionMode(value => !value); onClearSelection() },
          allSelected, selectedCount: selected.size, onClearSelection, onSelectAll, onDownloadSelected, onDeleteSelected, busy,
        }),
        h(
          'div',
          { style: { flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 10px 4px' }, className: 'rcoder-scroll' },
          artifacts.length
            ? artifacts.map((artifact) =>
                h(ArtifactCard, {
                  key: artifact.id,
                  t,
                  artifact,
                  selectionMode,
                  selected: selectionMode && selected.has(artifact.id),
                  onToggle: () => onToggle(artifact.id),
                  onOpen: () => onOpen(artifact),
                  onDelete: !busy && onDelete ? () => onDelete(artifact.id) : undefined,
                }),
              )
            : h(
                'div',
                {
                  style: {
                    minHeight: 220,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    textAlign: 'center',
                    color: COLORS.sub,
                    fontSize: 11.5,
                    lineHeight: 1.6,
                    padding: 16,
                  },
                },
                h(GalleryIcon, { size: 28 }),
                t('galleryEmpty'),
              ),
        ),
      )
    }

    // Check the actual submission, including file paths in comments. Keep the original script intact.
    function hasLocalPath(code) {
      const windows = /(?:^|[\s"'(=,])(?:[a-z]:[\\/]|\\{2,}[^\\\s]+\\)/im
      const unix = /(?:^|[\s"'(=,])(?:~[\\/]|\/(?![\/\s])[^"'\r\n]*\/)[^\s"']/im
      return windows.test(code) || unix.test(code) || /\bfile:\/\/|\.rcoder[\\/]data[\\/]/i.test(code)
    }

    async function submitChartToLibrary({ plot, title, category, tags, code, submitter, model = '' }, t) {
      title = title.trim()
      category = category.trim()
      submitter = submitter.trim()
      if (hasLocalPath(code)) throw new Error(t('localPathWarning'))
      if (nicknameLength(submitter) > 12) throw new Error(t('nicknameTooLong'))
      const keywords = [...new Set(tags.split(/[,，;；\n]/).map((tag) => tag.trim()).filter(Boolean))]
      if (!title || title.length > 10 || !category || category.length > 40 || !code.trim() || new TextEncoder().encode(code).length > 128 * 1024 || keywords.length > 3 || keywords.some((tag) => tag.length > 40)) throw new Error(t('submitFieldsInvalid'))
      if (!/^data:image\/(png|jpeg|webp);base64,/i.test(plot?.dataUrl || '')) throw new Error(t('submitImageType'))
      const blob = await (await fetch(plot.dataUrl)).blob()
      if (!blob.size || blob.size > 2 * 1024 * 1024) throw new Error(t('submitImageLimit'))
      const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[blob.type]
      if (!ext) throw new Error(t('submitImageType'))
      const form = new FormData()
      form.set('image', blob, `chart.${ext}`)
      form.set('title', title)
      form.set('category', category)
      form.set('model', modelName(model))
      form.set('tags', JSON.stringify(keywords))
      form.set('r_code', code)
      form.set('submitter', submitter)
      let response
      try {
        response = await fetch(`${CHART_LIBRARY_API}/upload`, { method: 'POST', body: form, signal: AbortSignal.timeout(60000) })
      } catch { throw new Error(t('submitNetworkError')) }
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok !== true || !Number.isSafeInteger(result.id)) throw new Error(uploadErrorMessage(result, t, response.status))
      return result
    }

    function submissionTitle(value) {
      const title = String(value || '').replace(/\s+/g, ' ').trim()
      if (title.length <= 10) return title
      const short = title.slice(0, 10)
      return /[A-Za-z]$/.test(short) && /^[A-Za-z]/.test(title.slice(10)) && short.includes(' ')
        ? short.slice(0, short.lastIndexOf(' ')).trim() : short
    }

    function ChartUploadDialog({ t, artifact, onClose }) {
      const [title, setTitle] = React.useState(() => submissionTitle(artifact.title || artifact.prompt || ''))
      const [category, setCategory] = React.useState(artifact.category || t('uncategorized'))
      const [tags, setTags] = React.useState(() => (artifact.tags || []).join(', '))
      const [submitter] = React.useState(readNickname)
      const [submissionCode, setSubmissionCode] = React.useState(artifact.code || '')
      const localPath = hasLocalPath(submissionCode)
      const [plotIndex, setPlotIndex] = React.useState(0)
      const [busy, setBusy] = React.useState(false)
      const [result, setResult] = React.useState(null)
      const [error, setError] = React.useState('')
      const inFlight = React.useRef(false)
      const plot = artifact.plots[plotIndex]
      const submit = async () => {
        if (inFlight.current || result) return
        inFlight.current = true
        setBusy(true)
        setError('')
        try {
          const response = await submitChartToLibrary({ plot, title, category, tags, code: submissionCode, submitter, model: modelName(artifact.model) }, t)
          setResult(response)
        } catch (cause) { setError(String(cause?.message || cause)) }
        finally { inFlight.current = false; setBusy(false) }
      }
      const disabled = busy || Boolean(result)
      const style = { width: '100%', boxSizing: 'border-box', height: 32, padding: '0 9px', border: `1px solid ${COLORS.border}`, borderRadius: 7, background: COLORS.layer1, color: COLORS.text, fontFamily: SANS, fontSize: 13 }
      const field = (label, value, setValue, maxLength) => h('label', { style: { display: 'grid', gap: 5, fontSize: 12, color: COLORS.sub } }, label, h('input', { value, maxLength, disabled, onChange: (event) => setValue(event.target.value), style }))
      return h(Modal, {
        t, open: true, title: t('submitChart'), subtitle: t('submitChartHint'), width: 540,
        onClose: () => { if (!inFlight.current) onClose() },
        footer: h(Button, { variant: 'primary', disabled: disabled || localPath || !submissionCode.trim() || !title.trim() || !category.trim(), onClick: () => void submit() }, busy ? t('submitting') : result ? t('submitted') : t('submit')),
      }, h('div', { style: { display: 'grid', gap: 12 } },
        h('img', { ...imageMenuProps(t), src: plot?.dataUrl, alt: title, style: { width: '100%', maxHeight: 200, objectFit: 'contain', background: '#ffffff', borderRadius: 7 } }),
        artifact.plots.length > 1 ? h('label', null, t('image'), h('select', { value: plotIndex, disabled, onChange: (event) => setPlotIndex(Number(event.target.value)), style }, artifact.plots.map((item, index) => h('option', { key: index, value: index }, item.name || `${t('image')} ${index + 1}`)))) : null,
        localPath ? h('div', { role: 'alert', style: { color: COLORS.warn, fontSize: 12 } }, t('localPathWarning')) : null,
        h('details', { open: hasLocalPath(artifact.code) || undefined },
          h('summary', { style: { cursor: 'pointer', fontSize: 12, color: COLORS.sub } }, t('submissionCode')),
          h('textarea', { value: submissionCode, disabled, spellCheck: false, 'aria-label': t('submissionCode'),
            onChange: event => setSubmissionCode(event.target.value), style: { ...style, padding: 8, height: 145, fontFamily: MONO, fontSize: 12 } })),
        artifact.model ? h('div', { style: { fontSize: 12, color: COLORS.sub, overflowWrap: 'anywhere' } }, `${t('model')}: ${modelName(artifact.model)}`) : null,
        field(t('chartTitle'), title, setTitle, 10),
        field(t('chartCategory'), category, setCategory, 40),
        field(t('chartTags'), tags, setTags, 512),
        h('div', { style: { fontSize: 12, color: COLORS.sub } }, `${t('chartSubmitter')}: ${submitter || t('nicknameEmpty')}`),
        result ? h('div', { role: 'status', style: { color: COLORS.success } }, `${t('submitted')} · #${result.id}`) : null,
        error ? h('div', { role: 'alert', style: { color: COLORS.error } }, error) : null,
      ))
    }

    function ArtifactDialog({ t, artifact, onClose, onDownload, onPrevious, onNext, onDelete, allowUpload = true }) {
      const [uploadOpen, setUploadOpen] = React.useState(false)
      const [tab, setTab] = React.useState('image')
      const [copied, setCopied] = React.useState(null)
      const [toast, setToast] = React.useState(null)
      const toastTimer = React.useRef(0)

      const showToast = React.useCallback((message, tone = 'success') => {
        window.clearTimeout(toastTimer.current)
        setToast({ message, tone })
        toastTimer.current = window.setTimeout(() => setToast(null), 2200)
      }, [])

      React.useEffect(() => () => window.clearTimeout(toastTimer.current), [])

      React.useEffect(() => {
        if (!artifact) return
        setTab(current => current === 'code' && artifact.code ? 'code' : (artifact.plots || []).length ? 'image' : 'code')
        setCopied(null)
        setUploadOpen(false)
      }, [artifact])

      React.useEffect(() => {
        if (!artifact || uploadOpen) return
        const onKey = (event) => {
          if (event.target?.closest?.('input, textarea, select, [contenteditable=true]')) return
          if (event.key === 'ArrowLeft' && onPrevious) { event.preventDefault(); onPrevious() }
          if (event.key === 'ArrowRight' && onNext) { event.preventDefault(); onNext() }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [artifact, onPrevious, onNext, uploadOpen])

      if (!artifact) return null
      const hasPlots = Boolean((artifact.plots || []).length)
      if (allowUpload && uploadOpen && hasPlots && artifact.code) return h(ChartUploadDialog, { key: artifact.id, t, artifact, onClose: () => setUploadOpen(false) })
      const activeTab = tab === 'image' && !hasPlots ? 'code' : tab
      const panelHeight = 'min(64vh, 620px)'

      const copyImage = async () => {
        const plot = (artifact.plots || [])[0]
        if (!plot) return
        try {
          await copyImageToClipboard(plot.dataUrl)
          setCopied('image')
          showToast(t('imageCopied'))
          setTimeout(() => setCopied(null), 1500)
        } catch {
          showToast(t('copyFailed'), 'error')
        }
      }

      const copyCode = async () => {
        if (!artifact.code) return
        try {
          await navigator.clipboard.writeText(artifact.code)
          setCopied('code')
          showToast(t('codeCopied'))
          setTimeout(() => setCopied(null), 1500)
        } catch {
          showToast(t('copyFailed'), 'error')
        }
      }

      const tabButton = (key, label) =>
        h(
          'button',
          {
            key,
            type: 'button',
            onClick: () => setTab(key),
            style: {
              height: 26,
              padding: '0 9px',
              border: `1px solid ${activeTab === key ? COLORS.border : 'transparent'}`,
              borderRadius: 6,
              background: activeTab === key ? COLORS.layer1 : 'transparent',
              color: activeTab === key ? COLORS.text : COLORS.sub,
              fontSize: 11.5,
              fontWeight: activeTab === key ? 650 : 500,
              cursor: 'pointer',
              fontFamily: SANS,
            },
          },
          label,
        )

      const arrow = (direction, handler, label) =>
        handler
          ? h(
              'button',
              {
                type: 'button',
                className: 'rcoder-nav-arrow',
                onClick: handler,
                title: label,
                'aria-label': label,
                style: {
                  position: 'absolute',
                  top: '50%',
                  [direction === 'left' ? 'left' : 'right']: 10,
                  transform: 'translateY(-50%)',
                  zIndex: 3,
                  width: 38,
                  height: 38,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '50%',
                  background: COLORS.overlay,
                  color: COLORS.text,
                  boxShadow: '0 6px 22px rgba(0,0,0,0.18)',
                  backdropFilter: 'blur(8px)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                },
              },
              direction === 'left' ? h(ChevronLeftIcon, { size: 18 }) : h(ChevronRightIcon, { size: 18 }),
            )
          : null

      return h(
        Modal,
        {
          t,
          open: true,
          title: artifact.title || `${t('artifact')} #${artifact.index}`,
          subtitle: h(ChartMetadata, { artifact, t }),
          onClose,
          width: 960,
          actions: h(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: 6 } },
            hasPlots && artifact.code
              ? h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      gap: 2,
                      padding: 2,
                      borderRadius: 8,
                      background: COLORS.layer2,
                      border: `1px solid ${COLORS.border}`,
                    },
                  },
                  tabButton('image', t('image')),
                  tabButton('code', t('code')),
                )
              : null,
            allowUpload && hasPlots && artifact.code ? h(Button, {
              onClick: () => setUploadOpen(true), title: t('submitChart'), 'aria-label': t('submitChart'), 'aria-haspopup': 'dialog',
              style: { width: 28, height: 28, padding: 0 },
            }, h(ShareIcon, { size: 17 })) : null,
            hasPlots
              ? h(
                  Button,
                  {
                    onClick: copyImage,
                    title: copied === 'image' ? t('copied') : t('copyImage'),
                    style: { width: 28, height: 28, padding: 0, color: copied === 'image' ? COLORS.success : COLORS.sub },
                  },
                  h(ImageIcon, { size: 15 }),
                )
              : null,
            artifact.code
              ? h(
                  Button,
                  {
                    onClick: copyCode,
                    title: copied === 'code' ? t('copied') : t('copyCode'),
                    style: { width: 28, height: 28, padding: 0, color: copied === 'code' ? COLORS.success : COLORS.sub },
                  },
                  h(CodeIcon, { size: 15 }),
                )
              : null,
            h(
              Button,
              { onClick: async () => { try { await onDownload() } catch { showToast(t('downloadFailed'), 'error') } }, title: t('downloadZip'), style: { width: 28, height: 28, padding: 0 } },
              h(DownloadIcon, { size: 15 }),
            ),
          ),
        },
        h(
          'div',
          {
            className: 'rcoder-artifact-detail',
            style: { position: 'relative', height: panelHeight, minHeight: 0 },
          },
          arrow('left', onPrevious, t('previous')),
          arrow('right', onNext, t('next')),
          activeTab === 'image'
            ? h(
                'div',
                {
                  style: {
                    height: '100%',
                    minHeight: 0,
                    overflow: (artifact.plots || []).length > 1 ? 'auto' : 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: (artifact.plots || []).length > 1 ? 'flex-start' : 'center',
                    gap: 10,
                  },
                },
                (artifact.plots || []).map((plot, index) =>
                  h(
                    'figure',
                    {
                      key: index,
                      style: {
                        margin: 0,
                        boxSizing: 'border-box',
                        minWidth: 0,
                        minHeight: 0,
                        width: '100%',
                        height: (artifact.plots || []).length === 1 ? '100%' : 'auto',
                        maxHeight: (artifact.plots || []).length === 1 ? '100%' : 'none',
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: 10,
                        overflow: 'hidden',
                        background: '#ffffff',
                      },
                    },
                    h('img', { ...imageMenuProps(t, onDelete),
                      src: plot.dataUrl,
                      alt: `${t('artifact')} ${index + 1}`,
                      style: { display: 'block', width: '100%', height: (artifact.plots || []).length === 1 ? '100%' : 'auto', maxWidth: '100%', maxHeight: (artifact.plots || []).length === 1 ? '100%' : 'none', objectFit: 'contain', minWidth: 0, minHeight: 0 },
                    }),
                  ),
                ),
              )
            : h(
                'div',
                { style: { height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 8 } },
                artifact.codeTruncated ? h('p', { style: { margin: 0, fontSize: 12, color: COLORS.sub } }, t('libraryPreview')) : null,
                h('div', { style: { flex: 1, minHeight: 0 } }, artifact.code ? h(CodeCard, { t, code: artifact.code, fill: true, showCopy: false, codeTruncated: artifact.codeTruncated }) : null),
              ),
        ),
        toast
          ? h(
              'div',
              {
                style: {
                  position: 'fixed',
                  left: '50%',
                  bottom: 30,
                  transform: 'translateX(-50%)',
                  zIndex: 1200,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '9px 14px',
                  borderRadius: 999,
                  background: COLORS.overlay,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.18)',
                  color: COLORS.text,
                  fontSize: 12.5,
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                },
              },
              h('span', {
                style: {
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  flex: 'none',
                  background: toast.tone === 'error' ? COLORS.error : COLORS.success,
                },
              }),
              toast.message,
            )
          : null,
      )
    }

    function ImageViewer({ t, items, index, onClose, onPrevious, onNext }) {
      const item = items[index]
      const [toast, setToast] = React.useState(null)
      const toastTimer = React.useRef(0)

      const showToast = React.useCallback((message, tone = 'success') => {
        window.clearTimeout(toastTimer.current)
        setToast({ message, tone })
        toastTimer.current = window.setTimeout(() => setToast(null), 2200)
      }, [])

      React.useEffect(() => () => window.clearTimeout(toastTimer.current), [])

      const copyImage = async () => {
        if (!item?.dataUrl) return
        try {
          await copyImageToClipboard(item.dataUrl)
          showToast(t('imageCopied'))
        } catch {
          showToast(t('copyFailed'), 'error')
        }
      }

      React.useEffect(() => {
        if (!item) return
        const onKey = (event) => {
          if (event.key === 'Escape') onClose()
          if (event.key === 'ArrowLeft' && onPrevious) onPrevious()
          if (event.key === 'ArrowRight' && onNext) onNext()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [item, onClose, onPrevious, onNext])
      if (!item) return null
      const caption =
        item.kind === 'plot'
          ? item.title || item.label || t('generatedImage')
          : item.label || t('userImage')
      return h(
        'div',
        {
          role: 'presentation',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) onClose()
          },
          style: {
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            background: 'rgba(8, 10, 14, 0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          },
        },
        h(
          'div',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': t('imageViewer'),
            onMouseDown: (event) => event.stopPropagation(),
            style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' },
          },
          h(
            'div',
            {
              style: {
                flex: 'none',
                height: 58,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '0 18px',
                color: '#ffffff',
              },
            },
            h(
              'div',
              { style: { minWidth: 0, flex: 1, display: 'flex', alignItems: 'baseline', gap: 10 } },
              h('span', { style: { fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' } }, item.kind === 'user' ? t('userImage') : t('generatedImage')),
              h(
                'span',
                { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.6)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
                `${index + 1} / ${items.length}`,
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                onClick: copyImage,
                title: t('copyImage'),
                style: {
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: 'none',
                  background: 'transparent',
                  color: toast ? (toast.tone === 'error' ? '#ff8b8b' : '#8be2a8') : 'rgba(255,255,255,0.85)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                },
              },
              h(CopyIcon, { size: 17 }),
            ),
            h(
              'button',
              {
                type: 'button',
                onClick: onClose,
                title: t('close'),
                style: {
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: 'none',
                  background: 'transparent',
                  color: 'rgba(255,255,255,0.85)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                },
              },
              h(CloseIcon, { size: 17 }),
            ),
          ),
          h(
            'div',
            {
              onMouseDown: (event) => {
                if (event.target === event.currentTarget) onClose()
              },
              style: { flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 74px 40px' },
            },
            h(
              'div',
              {
                style: {
                  width: 'min(1100px, 88vw)',
                  height: 'min(64vh, 620px)',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                  boxSizing: 'border-box',
                  background: '#ffffff',
                  borderRadius: 8,
                  boxShadow: '0 20px 80px rgba(0,0,0,0.35)',
                  overflow: 'hidden',
                },
              },
              h('img', { ...imageMenuProps(t),
                src: item.dataUrl,
                alt: item.label || t('imageViewer'),
                style: {
                  display: 'block',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                },
              }),
            ),
          ),
          caption
            ? h(
                'div',
                {
                  style: {
                    position: 'absolute',
                    left: '50%',
                    bottom: 16,
                    transform: 'translateX(-50%)',
                    maxWidth: '80vw',
                    color: 'rgba(255,255,255,0.78)',
                    fontSize: 13,
                    textAlign: 'center',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  },
                },
                caption,
              )
            : null,
          items.length > 1 && onPrevious
            ? h(
                'button',
                {
                  type: 'button',
                  onClick: onPrevious,
                  title: t('previous'),
                  style: {
                    position: 'absolute',
                    left: 18,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.28)',
                    background: 'rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                  },
                },
                h(ChevronLeftIcon, { size: 20 }),
              )
            : null,
          items.length > 1 && onNext
            ? h(
                'button',
                {
                  type: 'button',
                  onClick: onNext,
                  title: t('next'),
                  style: {
                    position: 'absolute',
                    right: 18,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.28)',
                    background: 'rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                  },
                },
                h(ChevronRightIcon, { size: 20 }),
              )
            : null,
          toast
            ? h(
                'div',
                {
                  style: {
                    position: 'absolute',
                    left: '50%',
                    bottom: 60,
                    transform: 'translateX(-50%)',
                    zIndex: 5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 14px',
                    borderRadius: 999,
                    background: 'rgba(22, 25, 31, 0.92)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                    color: '#ffffff',
                    fontSize: 12.5,
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                  },
                },
                h('span', {
                  style: {
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    flex: 'none',
                    background: toast.tone === 'error' ? '#ff8b8b' : '#8be2a8',
                  },
                }),
                toast.message,
              )
            : null,
        ),
      )
    }

    async function fetchPublicCharts(signal) {
      const items = new Map()
      let cursor = null
      do {
        const url = new URL(`${CHART_LIBRARY_API}/public/list`)
        url.searchParams.set('limit', '100')
        if (cursor !== null) url.searchParams.set('cursor', String(cursor))
        const response = await fetch(url.toString(), { signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]) })
        const result = await response.json()
        if (!response.ok || !result.ok || !Array.isArray(result.items)) throw new Error('Invalid gallery response')
        for (const item of result.items) {
          if (!Number.isSafeInteger(item.id) || !/^https:\/\//i.test(item.r2_url || '')) continue
          items.set(item.id, { ...item, tags: Array.isArray(item.tags) ? item.tags.filter(tag => typeof tag === 'string') : [] })
        }
        const next = result.next_cursor
        if (next != null && (!Number.isSafeInteger(next) || next <= 0 || (cursor !== null && next >= cursor))) throw new Error('Invalid gallery cursor')
        cursor = next ?? null
      } while (cursor !== null)
      return [...items.values()]
    }

    async function communityDb() {
      return new Promise((resolve, reject) => {
        const request = indexedDB.open('dsh-rcoder-community', 1)
        request.onupgradeneeded = () => request.result.createObjectStore('cache')
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
        request.onblocked = () => reject(new Error('Community cache blocked'))
      })
    }

    async function readCommunityCache() {
      let db
      try {
        db = await communityDb()
        const snapshot = await idbRequest(db.transaction('cache', 'readonly').objectStore('cache').get(CHART_LIBRARY_API))
        return snapshot && Array.isArray(snapshot.items) ? snapshot : null
      } catch { return null }
      finally { db?.close() }
    }

    async function writeCommunityCache(items) {
      const db = await communityDb()
      try {
        const transaction = db.transaction('cache', 'readwrite')
        const done = idbDone(transaction)
        transaction.objectStore('cache').put({ items, syncedAt: Date.now() }, CHART_LIBRARY_API)
        await done
      } finally { db.close() }
    }

    async function syncCommunityCache(cached, signal, onWarning = () => {}) {
      const rows = await fetchPublicCharts(signal)
      const previous = new Map((cached?.items || []).map(item => [item.id, item]))
      const items = rows.map(row => {
        const old = previous.get(row.id)
        return { ...row, imageDataUrl: old?.r2_url === row.r2_url ? old.imageDataUrl : null }
      })
      // Keep list order and let a failed thumbnail fall back to its public URL.
      const queue = items.filter(item => !item.imageDataUrl).values()
      async function loadImages() {
        for (const item of queue) {
          signal.throwIfAborted()
          try {
            const response = await fetch(item.r2_url, { signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]) })
            if (!response.ok) throw new Error('Community image request failed')
            const blob = await response.blob()
            if (!['image/png', 'image/jpeg', 'image/webp'].includes(blob.type) || !blob.size || blob.size > 2 * 1024 * 1024) throw new Error('Invalid community image')
            item.imageDataUrl = await new Promise((resolve, reject) => {
              const reader = new FileReader()
              reader.onload = () => resolve(reader.result)
              reader.onerror = () => reject(reader.error)
              reader.readAsDataURL(blob)
            })
          } catch { signal.throwIfAborted() }
        }
      }
      await Promise.all(Array.from({ length: 4 }, loadImages))
      signal.throwIfAborted()
      try { await writeCommunityCache(items) }
      catch { onWarning() }
      return items
    }

    async function downloadPublicSelection(items, signal) {
      const files = []
      const figures = []
      for (const item of items) {
        const response = await fetch(item.imageDataUrl || item.r2_url, { signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]) })
        if (!response.ok) throw new Error('Image download failed')
        const blob = await response.blob()
        const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[blob.type]
        if (!ext || !blob.size) throw new Error('Unsupported image')
        const name = `${item.id}-${slugify(item.title || 'chart').slice(0, 80)}.${ext}`
        files.push({ name, data: new Uint8Array(await blob.arrayBuffer()) })
        figures.push({ id: item.id, file: name, title: item.title, category: item.category, tags: item.tags })
      }
      signal.throwIfAborted()
      if (!files.length) return
      files.push({ name: 'catalog.json', data: new TextEncoder().encode(JSON.stringify({ figures }, null, 2)) })
      downloadBlob(buildZip(files), 'rcoder-community.zip')
    }

    function PublicGallery({ t, active }) {
      const [items, setItems] = React.useState([])
      const [selectionMode, setSelectionMode] = React.useState(false)
      const [selected, setSelected] = React.useState(() => new Set())
      const [downloading, setDownloading] = React.useState(false)
      const [downloadError, setDownloadError] = React.useState('')
      const downloadController = React.useRef(null)
      React.useEffect(() => () => downloadController.current?.abort(), [])
      const [category, setCategory] = React.useState('')
      const [selectedTags, setSelectedTags] = React.useState([])
      const [search, setSearch] = React.useState('')
      const [loading, setLoading] = React.useState(true)
      const [error, setError] = React.useState(false)
      const [cacheFailed, setCacheFailed] = React.useState(false)
      const [revision, setRevision] = React.useState(0)
      const [syncedAt, setSyncedAt] = React.useState(null)
      const [preview, setPreview] = React.useState(null)
      const previewArtifact = React.useMemo(() => preview ? { ...preview, index: preview.id, code: preview.r_code || '', codeTruncated: Boolean(preview.r_code_truncated), plots: [{ dataUrl: preview.imageDataUrl || preview.r2_url }] } : null, [preview])
      React.useEffect(() => {
        const controller = new AbortController()
        setLoading(true); setError(false)
        ;(async () => {
          const cached = await readCommunityCache()
          if (controller.signal.aborted) return
          if (cached) { setItems(cached.items); setSyncedAt(cached.syncedAt || null) }
          if (cached && revision === 0) return
          setCacheFailed(false)
          const rows = await syncCommunityCache(cached, controller.signal, () => {
            if (!controller.signal.aborted) setCacheFailed(true)
          })
          if (!controller.signal.aborted) {
            setItems(rows)
            setSyncedAt(Date.now())
            setPreview(current => current ? rows.find(item => item.id === current.id) || null : null)
          }
        })().catch(() => {
          if (!controller.signal.aborted) setError(true)
        }).finally(() => {
          if (!controller.signal.aborted) setLoading(false)
        })
        return () => controller.abort()
      }, [revision])
      const categories = [...new Set(items.map(item => item.category || t('uncategorized')))].sort()
      const inCategory = items.filter(item => !category || (item.category || t('uncategorized')) === category)
      const tags = [...new Set(inCategory.flatMap(item => item.tags))].sort()
      const visible = inCategory.filter(item => (!selectedTags.length || selectedTags.some(tag => item.tags.includes(tag))) && `${item.title} ${item.tags.join(' ')}`.toLowerCase().includes(search.trim().toLowerCase()))
      React.useEffect(() => { setSelected(new Set()) }, [category, selectedTags, search, items])
      const previewIndex = preview ? visible.findIndex(item => item.id === preview.id) : -1
      const downloadSelected = async () => {
        if (downloadController.current || !selected.size) return
        const controller = new AbortController()
        downloadController.current = controller
        setDownloading(true); setDownloadError('')
        try { await downloadPublicSelection(visible.filter(item => selected.has(item.id)), controller.signal) }
        catch { if (!controller.signal.aborted) setDownloadError(t('downloadFailed')) }
        finally { if (!controller.signal.aborted) { downloadController.current = null; setDownloading(false) } }
      }
      const filterButton = (label, selected, onClick, count) => h(Button, {
        key: label, onClick, className: 'rcoder-category', 'aria-pressed': selected, style: { justifyContent: 'space-between', background: selected ? COLORS.layer2 : 'transparent', color: selected ? COLORS.brand : COLORS.sub, fontWeight: selected ? 650 : 400, height: 34 },
      }, label, count === undefined ? null : h('span', { style: { fontSize: 11 } }, count))
      return h('div', { className: 'rcoder-public-layout', role: 'tabpanel', id: 'rcoder-library-panel', 'aria-labelledby': 'rcoder-library-tab', style: { display: active ? 'flex' : 'none', flex: 1, minHeight: 0 } },
        h('aside', { className: 'rcoder-public-categories rcoder-scroll', style: { width: 210, flexShrink: 0, padding: 12, boxSizing: 'border-box', borderRight: `1px solid ${COLORS.border}`, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 5 } },
          filterButton(t('libraryAll'), !category, () => { setCategory(''); setSelectedTags([]) }, items.length),
          h('div', { style: { padding: '16px 10px 5px', fontSize: 11, color: COLORS.sub } }, t('chartCategory')),
          ...categories.map(value => filterButton(value, category === value, () => { setCategory(value); setSelectedTags([]) }, items.filter(item => (item.category || t('uncategorized')) === value).length)),
        ),
        h('main', { className: 'rcoder-public-main rcoder-scroll', style: { flex: 1, minWidth: 0, overflowY: 'auto', padding: 20 } },
          h('div', { className: 'rcoder-library-heading', style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 } },
            h('h2', { style: { margin: 0, fontSize: 18 } }, category || t('libraryAll')),
            h('span', { style: { color: COLORS.sub, fontSize: 12 } }, visible.length),
            h('span', { style: { color: COLORS.sub, fontSize: 11.5 } }, syncedAt ? `${t('lastSynced')}: ${new Date(syncedAt).toLocaleString(['zh','en',...Object.keys(EXTRA_LOCALES)].includes(t('uiLanguage')) ? t('uiLanguage') : 'zh-CN')}` : t('notSynced')),
            h('input', { value: search, onChange: event => setSearch(event.target.value), placeholder: t('librarySearch'), 'aria-label': t('librarySearch'), style: { marginLeft: 'auto', width: 210, maxWidth: '100%', border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: '7px 10px', background: COLORS.base, color: COLORS.text, fontFamily: SANS } }),
            h(Button, { onClick: () => setRevision(value => value + 1), disabled: loading }, t('refresh')),
          ),
          h('details', { className: 'rcoder-tag-filters', open: true, style: { marginBottom: 10 } },
            h('summary', { style: { cursor: 'pointer', fontSize: 12, color: COLORS.sub, padding: '4px 0', userSelect: 'none' } },
              t('tagFilters')),
            h('div', { className: 'rcoder-scroll', style: { display: 'flex', flexWrap: 'wrap', gap: 6, maxHeight: 88, overflowY: 'auto', padding: '6px 2px' } },
              ...['', ...tags].map(value => { const pressed = value ? selectedTags.includes(value) : selectedTags.length === 0; return h('button', {
                key: value, type: 'button', 'aria-pressed': pressed,
                onClick: () => setSelectedTags(previous => !value ? [] : previous.includes(value) ? previous.filter(tag => tag !== value) : [...previous, value]),
                style: { borderRadius: 999, border: `1px solid ${pressed ? COLORS.brand : COLORS.border}`, padding: '4px 11px', minHeight: 28, maxWidth: '100%', overflowWrap: 'anywhere', background: pressed ? COLORS.layer2 : COLORS.base, color: pressed ? COLORS.brand : COLORS.sub, fontFamily: SANS, fontSize: 12, cursor: 'pointer', fontWeight: pressed ? 600 : 400 },
              }, value || t('libraryTags')) }),
            ),
          ),
          h(SelectionToolbar, {
            t, selectionMode, onModeChange: () => { setSelectionMode(value => !value); setSelected(new Set()) },
            allSelected: visible.length > 0 && visible.every(item => selected.has(item.id)), selectedCount: selected.size,
            onClearSelection: () => setSelected(new Set()), onSelectAll: () => setSelected(new Set(visible.map(item => item.id))),
            onDownloadSelected: downloadSelected, busy: downloading,
          }),
          !loading && (cacheFailed || items.some(item => !item.imageDataUrl)) ? h('div', {
            role: 'status', style: { padding: 10, color: COLORS.warn, fontSize: 12 },
          }, t('cacheIncomplete')) : null,
          downloadError ? h('div', { role: 'alert', style: { padding: 10, color: COLORS.error, fontSize: 12 } }, downloadError) : null,
          loading ? h('div', { role: 'status', style: { padding: 20, color: COLORS.sub } }, t('loading')) : null,
          error ? h('div', { role: 'alert', style: { padding: 20, color: COLORS.error } }, t('libraryError')) : null,
          !loading && !error && !visible.length ? h('div', { style: { padding: 20, color: COLORS.sub } }, t('libraryEmpty')) : null,
          h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', gap: 16, alignItems: 'start' } },
            ...visible.map(item => h(ArtifactCard, {
              key: item.id, t, selectionMode, selected: selectionMode && selected.has(item.id),
              onToggle: () => setSelected(previous => { const next = new Set(previous); if (next.has(item.id)) next.delete(item.id); else next.add(item.id); return next }),
              artifact: { ...item, index: item.id, plots: [{ dataUrl: item.imageDataUrl || item.r2_url }] },
              onOpen: () => setPreview(item),
            })),
          ),
        ),
        h(ArtifactDialog, {
          t, artifact: active ? previewArtifact : null, allowUpload: false,
          onPrevious: previewIndex > 0 ? () => setPreview(visible[previewIndex - 1]) : undefined,
          onNext: previewIndex >= 0 && previewIndex < visible.length - 1 ? () => setPreview(visible[previewIndex + 1]) : undefined,
          onClose: () => setPreview(null),
          onDownload: () => downloadPublicSelection([preview], new AbortController().signal),
        }),
      )
    }

    // Accept a final line without a newline, but never treat a truncated response as success.
    async function* chatEvents(response, t) {
      const reader = response.body?.getReader()
      if (!reader) throw new Error(t('streamInterrupted'))
      const decoder = new TextDecoder()
      let buffer = ''
      try {
        while (true) {
          const { done, value } = await reader.read()
          buffer += decoder.decode(value, { stream: !done })
          const lines = buffer.split('\n')
          buffer = done ? '' : lines.pop()
          for (const line of lines) {
            if (!line.trim()) continue
            let event
            try { event = JSON.parse(line) } catch { throw new Error(t('streamInterrupted')) }
            if (!event?.type || (event.type === 'done' && !event.message)) throw new Error(t('streamInterrupted'))
            yield event
            if (['done', 'error', 'stopped'].includes(event.type)) return
          }
          if (done) throw new Error(t('streamInterrupted'))
        }
      } finally {
        void reader.cancel().catch(() => {})
      }
    }

    function turnMessages(messages, user, answer, retry) {
      if (!retry) return [...messages, user, answer]
      return messages.map(item => item.id === user.id ? user : item.id === answer.id ? answer : item)
    }

    // Never include the host URL, workspace, current chart or conversation.
    const pluginURL = 'https://github.com/shalom-lab/dsh-rcoder-ggplot'
    function GallerySiteLink({ t }) {
      const label = t('openGallerySite')
      const language = t('uiLanguage') === 'zh' ? '' : '?lang=en'
      return h('a', {
        className: 'rcoder-repo', href: 'https://shalom-lab.github.io/dsh-rcoder-ggplot/' + language + '#gallery',
        target: '_blank', rel: 'noopener noreferrer', title: label, 'aria-label': label,
      }, h(ImageIcon, { size: 17 }))
    }
    function RepositoryLink() {
      const label = 'GitHub · dsh-rcoder-ggplot'
      return h('a', {
        className: 'rcoder-repo', href: pluginURL, target: '_blank', rel: 'noopener noreferrer',
        title: label, 'aria-label': label,
      }, h('svg', { width: 17, height: 17, viewBox: '0 0 16 16', fill: 'currentColor', 'aria-hidden': true },
        h('path', { d: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z' })))
    }

    function PluginShare({ t }) {
      const dialog = React.useRef(null)
      const input = React.useRef(null)
      const [feedback, setFeedback] = React.useState('')
      const url = encodeURIComponent(pluginURL)
      const title = t('sharePlugin')
      const message = [t('shareIntro'), t('shareInstall'), t('shareStar') + '\n' + pluginURL].join('\n\n')
      const text = encodeURIComponent(t('shareIntro') + '\n' + t('shareStar'))
      const platforms = [
        ['X', `https://twitter.com/intent/tweet?url=${url}&text=${text}`],
        [t('weibo'), `https://service.weibo.com/share/share.php?url=${url}&title=${text}`],
        ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
      ]
      async function copy(kind) {
        const value = kind === 'link' ? pluginURL : message
        try {
          await navigator.clipboard.writeText(value)
          setFeedback(kind)
        } catch {
          input.current?.focus()
          input.current?.setSelectionRange(message.length - value.length, message.length)
          setFeedback('copyFailed')
        }
      }
      return h(React.Fragment, null,
        h('button', {
          className: 'rcoder-share-open', type: 'button', title, 'aria-label': title, 'aria-haspopup': 'dialog',
          onClick: () => { setFeedback(''); dialog.current.showModal() },
        }, h(Icon, { size: 17 },
          h('circle', { cx: 5, cy: 12, r: 3 }), h('circle', { cx: 18, cy: 5, r: 3 }),
          h('circle', { cx: 18, cy: 19, r: 3 }), h('path', { d: 'M7.65 10.57l7.7-4.14M7.65 13.43l7.7 4.14' }))),
        h('dialog', {
          ref: dialog, className: 'rcoder-share', 'aria-label': title,
          onClick: e => {
            if (e.target !== e.currentTarget) return
            const box = e.currentTarget.getBoundingClientRect()
            if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.current.close()
          },
        },
        h('div', { className: 'rcoder-share-row' },
          h('strong', { style: { fontSize: 15 } }, title),
          h('button', { type: 'button', className: 'rcoder-share-close', 'aria-label': t('close'), title: t('close'), onClick: () => dialog.current.close() }, h(CloseIcon, { size: 16 }))),
        h('textarea', { ref: input, readOnly: true, rows: 8, value: message, 'aria-label': title }),
        h('div', { className: 'rcoder-share-row' },
          h('button', { type: 'button', className: 'rcoder-share-copy', onClick: () => copy('intro'), 'aria-live': 'polite' },
            h(CopyIcon, { size: 15 }), feedback === 'intro' ? t('copied') : t('copyIntro')),
          h('button', { type: 'button', onClick: () => copy('link'), 'aria-live': 'polite' }, feedback === 'link' ? t('copied') : t('copyLink'))),
        feedback === 'copyFailed' && h('p', { role: 'status', style: { color: COLORS.error, marginTop: 0 } }, t('copyFailed')),
        h('div', { className: 'rcoder-share-row' },
          h('a', { className: 'rcoder-star', href: pluginURL, target: '_blank', rel: 'noopener noreferrer', title: t('shareStar') },
            h(Icon, { size: 15 }, h('path', { d: 'M12 2l3 6.4 7 .9-5.1 5 1.2 7-6.1-3.4-6.1 3.4 1.2-7-5.1-5 7-.9Z' })), 'GitHub Star'),
          platforms.map(([label, href]) =>
            h('a', { key: label, href, target: '_blank', rel: 'noopener noreferrer' }, label))),
        ),
      )
    }

    function RcoderPage(props) {
      const t = props.t || ((key) => ZH[key] || key)
      const { state, setState, loading, error } = useRcoderState()
      const [activeTab, setActiveTab] = React.useState('chat')
      const [libraryVisited, setLibraryVisited] = React.useState(false)
      const [messages, setMessages] = React.useState([])
      const [conversationId, setConversationId] = React.useState(null)
      const [prompt, setPrompt] = React.useState('')
      const [images, setImages] = React.useState([])
      const [dataFiles, setDataFiles] = React.useState([])
      const [busy, setBusy] = React.useState(false)
      const [uploadNotice, setUploadNotice] = React.useState('')
      const [storageWarning, setStorageWarning] = React.useState(false)
      React.useEffect(() => {
        const warn = () => setStorageWarning(true)
        storageListeners.add(warn)
        return () => storageListeners.delete(warn)
      }, [])
      const [sampleLoading, setSampleLoading] = React.useState(false)
      const [galleryOpen, setGalleryOpen] = React.useState(() =>
        typeof window === 'undefined' ? true : window.innerWidth >= 980,
      )
      const [selected, setSelected] = React.useState(() => new Set())
      const [preview, setPreview] = React.useState(null)
      const [viewerIndex, setViewerIndex] = React.useState(null)
      const [confirmState, setConfirmState] = React.useState(null)
      const [conversations, setConversations] = React.useState([])
      const [conversationSearch, setConversationSearch] = React.useState('')
      const [listOpen, setListOpen] = React.useState(() =>
        typeof window === 'undefined' ? true : window.innerWidth >= 1180,
      )
      const [conversationLoading, setConversationLoading] = React.useState(false)
      const [dragOver, setDragOver] = React.useState(false)
      const mounted = useMountedRef()
      const scrollRef = React.useRef(null)
      const endRef = React.useRef(null)
      const textareaRef = React.useRef(null)
      React.useEffect(() => {
        const attach = (event) => {
          const { src, name, respond } = event.detail || {}
          if (typeof src !== 'string' || !src.startsWith('data:image/')) return
          if (images.length >= 4) { respond?.(t('imageLimit')); return }
          setImages((previous) => [...previous, { id: newId(), name: name || 'image.png', dataUrl: src }].slice(0, 4))
          setActiveTab('chat')
          setViewerIndex(null)
          setPreview(null)
          respond?.(t('imageAttached'))
          setTimeout(() => textareaRef.current?.focus(), 0)
        }
        window.addEventListener('rcoder:attach-image', attach)
        return () => window.removeEventListener('rcoder:attach-image', attach)
      }, [images, t])
      React.useEffect(() => () => closeImageMenu(), [])
      const fileRef = React.useRef(null)
      const abortRef = React.useRef(null)
      const deltaRef = React.useRef('')
      const rafRef = React.useRef(0)
      const assistantIdRef = React.useRef(null)
      const selectTokenRef = React.useRef(0)
      const discardedTurnsRef = React.useRef(new Set())
      const runningMessages = React.useRef(new Set())
      const confirmRef = React.useRef(null)

      const askConfirm = React.useCallback(
        (options) =>
          new Promise((resolve) => {
            const next = { ...options, resolve }
            confirmRef.current = next
            setConfirmState(next)
          }),
        [],
      )

      const settleConfirm = React.useCallback((value) => {
        const current = confirmRef.current
        confirmRef.current = null
        setConfirmState(null)
        current?.resolve(value)
      }, [])

      const scrollToEnd = React.useCallback((smooth = false) => {
        const element = endRef.current
        if (!element) return
        try {
          element.scrollIntoView({ block: 'end', behavior: smooth ? 'smooth' : 'auto' })
        } catch {
          if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
      }, [])

      const upsertConversation = React.useCallback((meta) => {
        setConversations((previous) => {
          const next = [meta, ...previous.filter((conversation) => conversation.id !== meta.id)]
          return next.sort((a, b) => b.updatedAt - a.updatedAt)
        })
      }, [])

      React.useEffect(() => {
        let alive = true
        ;(async () => {
          let list = await dbListConversations()
          let stored = ''
          try {
            stored = localStorage.getItem('rcoder.conversationId') || ''
          } catch {}
          let active = list.find((conversation) => conversation.id === stored)?.id || list[0]?.id
          if (!active) {
            active = newId()
            const meta = conversationMeta(active, [])
            await dbPutConversation(meta)
            list = [meta]
          }
          if (!alive || !mounted.current) return
          setConversations(list)
          setConversationId(active)
          try {
            localStorage.setItem('rcoder.conversationId', active)
          } catch {}
          const loaded = await dbGetMessages(active)
          if (alive && mounted.current) setMessages(loaded)
        })()
        return () => {
          alive = false
          if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
      }, [mounted])


      React.useEffect(() => {
        scrollToEnd()
      }, [messages.length, scrollToEnd])

      React.useEffect(() => {
        const element = textareaRef.current
        if (!element) return
        element.style.height = '0px'
        element.style.height = `${Math.min(190, Math.max(24, element.scrollHeight))}px`
      }, [prompt])

      const updateAssistant = React.useCallback((id, update) => {
        setMessages((previous) => previous.map((message) => (message.id === id ? { ...message, ...update(message) } : message)))
      }, [])

      const flushDelta = React.useCallback(() => {
        rafRef.current = 0
        const id = assistantIdRef.current
        const chunk = deltaRef.current
        deltaRef.current = ''
        if (!id || !chunk) return
        updateAssistant(id, (message) => ({ text: `${message.text || ''}${chunk}` }))
      }, [updateAssistant])

      const appendDelta = React.useCallback(
        (chunk) => {
          deltaRef.current += chunk
          if (!rafRef.current) rafRef.current = requestAnimationFrame(flushDelta)
        },
        [flushDelta],
      )

      const addFiles = async (fileList) => {
        const files = Array.from(fileList || []).filter(Boolean)
        const acceptedImages = []
        const acceptedData = []
        let skipped = 0
        for (const file of files) {
          const extension = String(file.name || '').split('.').pop().toLowerCase()
          const isImage = Boolean(file.type && file.type.startsWith('image/'))
          const isData = ['csv', 'tsv', 'xlsx', 'xls', 'txt', 'md'].includes(extension)
          const limit = isData ? 25 * 1024 * 1024 : 10 * 1024 * 1024
          if ((!isImage && !isData) || file.size > limit) {
            skipped += 1
            continue
          }
          const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(String(reader.result || ''))
            reader.onerror = () => reject(reader.error)
            reader.readAsDataURL(file)
          }).catch(() => '')
          if (!dataUrl) {
            skipped += 1
            continue
          }
          if (isImage) acceptedImages.push({ id: newId(), name: file.name || 'image', dataUrl })
          else acceptedData.push({ id: newId(), name: file.name || `data.${extension}`, size: file.size, extension, kind: ['txt', 'md'].includes(extension) ? 'text' : 'table', dataUrl })
        }
        if (acceptedImages.length) {
          setImages((previous) => [...previous, ...acceptedImages].slice(0, 4))
        }
        if (acceptedData.length) {
          setDataFiles((previous) => [...previous, ...acceptedData].slice(0, 3))
        }
        if (skipped) setUploadNotice(t('someSkipped'))
      }

      React.useEffect(() => {
        if (!uploadNotice) return
        const timer = setTimeout(() => setUploadNotice(''), 5000)
        return () => clearTimeout(timer)
      }, [uploadNotice])

      const onPaste = (event) => {
        const items = Array.from(event.clipboardData?.items || [])
        const files = items.filter((item) => item.kind === 'file' && item.type.startsWith('image/')).map((item) => item.getAsFile())
        if (files.length) {
          event.preventDefault()
          void addFiles(files)
        }
      }

      const onDrop = (event) => {
        event.preventDefault()
        setDragOver(false)
        if (event.dataTransfer?.files?.length) void addFiles(event.dataTransfer.files)
      }

      const stop = () => {
        if (conversationId) {
          void api('/api/rcoder/chat/cancel', {
            method: 'POST',
            body: JSON.stringify({ conversationId }),
          }).catch(() => {})
        }
        if (abortRef.current) abortRef.current.abort()
      }

      const loadSample = async () => {
        if (sampleLoading) return
        setSampleLoading(true)
        try {
          const sample = await api('/api/rcoder/sample')
          if (sample?.dataUrl) {
            setImages([{ id: newId(), name: sample.name || 'reference-bar.png', dataUrl: sample.dataUrl }])
            setPrompt(t('samplePrompt'))
            if (textareaRef.current) textareaRef.current.focus()
          }
        } catch (cause) {
          setMessages((previous) => [
            ...previous,
            {
              id: newId(),
              role: 'assistant',
              text: `${t('error')}：${String(cause?.message ?? cause)}`,
              error: true,
            },
          ])
        } finally {
          setSampleLoading(false)
        }
      }

      const newChat = async () => {
        if (busy) {
          const ok = await askConfirm({
            title: t('newChat'),
            message: t('busyConfirm'),
            confirmLabel: t('continue'),
          })
          if (!ok) return
          stop()
        }
        if (conversationId && messages.length === 0) {
          await dbDeleteConversation(conversationId)
          setConversations((previous) => previous.filter((conversation) => conversation.id !== conversationId))
        }
        const id = newId()
        const meta = conversationMeta(id, [])
        await dbPutConversation(meta)
        upsertConversation(meta)
        setConversationId(id)
        setMessages([])
        setPrompt('')
        setImages([])
        setDataFiles([])
        setSelected(new Set())
        setPreview(null)
        setViewerIndex(null)
        try {
          localStorage.setItem('rcoder.conversationId', id)
        } catch {}
        if (textareaRef.current) textareaRef.current.focus()
      }

      const selectConversation = async (id) => {
        if (!id || id === conversationId) return
        if (busy) {
          const ok = await askConfirm({
            title: t('conversations'),
            message: t('busyConfirm'),
            confirmLabel: t('continue'),
          })
          if (!ok) return
          stop()
        }
        const token = ++selectTokenRef.current
        setConversationLoading(true)
        setConversationId(id)
        setMessages([])
        setPrompt('')
        setImages([])
        setDataFiles([])
        setSelected(new Set())
        setPreview(null)
        setViewerIndex(null)
        try {
          localStorage.setItem('rcoder.conversationId', id)
        } catch {}
        let loaded = await dbGetMessages(id)
        if (token !== selectTokenRef.current) return
        if (!loaded.some((message) => message.role === 'assistant')) {
          try {
            const host = await api(`/api/rcoder/conversation?id=${encodeURIComponent(id)}`)
            if (Array.isArray(host.messages) && host.messages.length > loaded.length) {
              loaded = host.messages.map((message) => ({ ...message, pending: false, phase: '', runPending: false }))
              const meta = conversations.find((conversation) => conversation.id === id) || conversationMeta(id, loaded)
              await persistConversation(id, loaded, meta)
              upsertConversation(conversationMeta(id, loaded, meta))
            }
          } catch {}
        }
        if (token !== selectTokenRef.current) return
        setMessages(loaded)
        setConversationLoading(false)
      }

      const exportConversation = async id => {
        try {
          const conversation = conversations.find(item => item.id === id) || {}
          let transcript = id === conversationId ? messages : await dbGetMessages(id)
          if (!transcript.length) transcript = (await api(`/api/rcoder/conversation?id=${encodeURIComponent(id)}`)).messages || []
          downloadBlob(new Blob([conversationMarkdown(conversation, transcript, t)], { type: 'text/markdown;charset=utf-8' }), `${slugify(conversation.title || t('newChat')) || 'conversation'}.md`)
        } catch { setUploadNotice(t('exportFailed')) }
      }

      const deleteConversation = async (id) => {
        if (!id) return
        const confirmed = await askConfirm({
          title: t('deleteConversation'),
          message: `${conversations.find(item => item.id === id)?.title || t('newChat')}\n${t('deleteConfirm')}`,
          confirmLabel: t('delete'),
          tone: 'danger',
        })
        if (!confirmed) return
        if (id === conversationId) {
          if (assistantIdRef.current) discardedTurnsRef.current.add(assistantIdRef.current)
          if (busy) stop()
        }
        await dbDeleteConversation(id)
        try {
          await api('/api/rcoder/conversation/reset', { method: 'POST', body: JSON.stringify({ id }) })
        } catch {}
        const list = await dbListConversations()
        setConversations(list)
        if (id === conversationId) {
          if (list.length) await selectConversation(list[0].id)
          else await newChat()
        }
      }

      const send = async (retry = null) => {
        if (busy || abortRef.current || conversationLoading) return
        if (!conversations.find((item) => item.id === conversationId)?.modelSelection) {
          setUploadNotice(t('selectModel'))
          return
        }
        const requestImages = retry ? retry.userMessage.images || [] : images
        const requestFiles = retry ? retry.userMessage.dataFiles || [] : dataFiles
        const baseMessages = retry ? retry.historyMessages : messages
        const text = (retry ? retry.userMessage.text || '' : prompt).trim()
        if (!text && !requestImages.length && !requestFiles.length) return
        const id = conversationId || newId()
        if (!conversationId) setConversationId(id)
        const history = baseMessages
          .filter((message) => message && (message.role === 'user' || message.role === 'assistant') && (message.text || message.code || message.dataFiles?.length))
          .map((message) => {
            const files = message.dataFiles?.length
              ? `\n[附件数据: ${message.dataFiles.map((file) => file.path || file.name).filter(Boolean).join(', ')}]`
              : ''
            return { role: message.role, text: `${message.text || ''}${files}`, code: message.code || '' }
          })
        const userMessage = retry ? { ...retry.userMessage } : {
          id: newId(),
          role: 'user',
          text: text || (requestImages.length ? t('defaultImagePrompt') : requestFiles.length ? t('defaultDataPrompt') : ''),
          images: requestImages.map((image) => ({ dataUrl: image.dataUrl, name: image.name })),
          dataFiles: requestFiles.map(file => ({ name: file.name, size: file.size, extension: file.extension, dataUrl: file.dataUrl })),
          time: Date.now(),
        }
        const assistantId = retry?.answer.id || newId()
        const assistantTime = retry?.answer.time || Math.max(Date.now(), (userMessage.time || 0) + 1)
        assistantIdRef.current = assistantId
        deltaRef.current = ''
        const previousMeta = conversations.find((conversation) => conversation.id === id)
        const persistTurn = (answer) => {
          if (discardedTurnsRef.current.has(assistantId)) return
          const meta = conversationMeta(id, turnMessages(messages, userMessage, answer, retry), previousMeta)
          upsertConversation(meta)
          void writeMessages(id, [userMessage, answer], meta)
        }
        if (!retry) {
          const meta = conversationMeta(id, [...messages, userMessage], previousMeta)
          upsertConversation(meta)
          void writeMessages(id, [userMessage], meta)
        }
        const pending = { id: assistantId, role: 'assistant', text: '', pending: true, phase: 'thinking', time: assistantTime }
        setMessages(previous => turnMessages(previous, userMessage, pending, retry))
        if (!retry) { setPrompt(''); setImages([]); setDataFiles([]) }
        setUploadNotice('')
        setBusy(true)
        const controller = new AbortController()
        abortRef.current = controller
        const streamedWarnings = []
        const partial = { id: assistantId, role: 'assistant', time: assistantTime }
        const finishInterrupted = (text, stopped) => {
          flushDelta()
          const answer = { ...partial, text, error: !stopped, stopped, pending: false, phase: '', runPending: false }
          updateAssistant(assistantId, () => answer)
          persistTurn(answer)
        }
        try {
          const response = await fetch('/api/rcoder/chat', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'accept-language': requestLanguage() },
            signal: controller.signal,
            body: JSON.stringify({
              prompt: userMessage.text,
              images: requestImages.map((image) => ({ dataUrl: image.dataUrl, name: image.name })),
              dataFiles: requestFiles.map((file) => file.path && !file.dataUrl ? ({ name: file.name, path: file.path }) : ({
                name: file.name,
                extension: file.extension,
                data: file.dataUrl.slice(file.dataUrl.indexOf(',') + 1),
              })),
              history,
              canvas: [...baseMessages].reverse().map(message => message.canvas || message.run?.canvas).find(Boolean),
              conversationId: id,
              modelSelection: conversations.find((item) => item.id === id)?.modelSelection || null,
            }),
          })
          if (!response.ok) {
            const payload = await response.json().catch(() => ({}))
            throw new Error(payload?.error?.message || `HTTP ${response.status}`)
          }
          for await (const event of chatEvents(response, t)) {
            if (controller.signal.aborted) throw new Error(t('stopped'))
            if (event.type === 'model') {
              partial.modelSelection = { provider: event.provider, model: event.model, displayName: event.displayName, vision: event.vision, reasoningEffort: event.reasoningEffort }
              updateAssistant(assistantId, () => ({ modelSelection: partial.modelSelection }))
            } else if (event.type === 'data') {
              userMessage.dataFiles = event.files || []
              setMessages((previous) =>
                previous.map((message) => (message.id === userMessage.id ? { ...message, dataFiles: event.files || [] } : message)),
              )
            } else if (event.type === 'delta') {
              appendDelta(event.text || '')
            } else if (event.type === 'progress') {
              updateAssistant(assistantId, () => ({ outputChars: event.chars || 0 }))
            } else if (event.type === 'reset') {
              delete partial.code
              delete partial.run
              deltaRef.current = ''
              updateAssistant(assistantId, () => ({
                text: '',
                code: '',
                run: undefined,
                runPending: false,
                phase: 'thinking',
                pending: true,
              }))
            } else if (event.type === 'status') {
              updateAssistant(assistantId, () => ({ phase: event.phase, pending: true, outputChars: 0, ...(Number.isFinite(event.round) ? { refinementRound: event.round } : {}), installPackages: event.packages || [] }))
            } else if (event.type === 'warning') {
              streamedWarnings.push(event.message)
              updateAssistant(assistantId, (message) => ({ warnings: [...(message.warnings || []), event.message] }))
            } else if (event.type === 'code') {
              if (partial.code !== event.code) partial.run = undefined
              partial.code = event.code
              updateAssistant(assistantId, () => ({ code: event.code, run: partial.run }))
            } else if (event.type === 'run') {
              partial.run = event.run
              updateAssistant(assistantId, () => ({ run: event.run, runPending: false }))
            } else if (event.type === 'done') {
              flushDelta()
              if (event.dataFiles?.length) {
                userMessage.dataFiles = event.dataFiles
                setMessages((previous) =>
                  previous.map((message) => (message.id === userMessage.id ? { ...message, dataFiles: event.dataFiles } : message)),
                )
              }
              const message = event.message
              const finalMessage = {
                ...message,
                // Build before scheduling React state updates, so persistence never gets undefined.
                warnings: streamedWarnings.length ? [...new Set(streamedWarnings)] : undefined,
                id: assistantId,
                role: 'assistant',
                time: assistantTime,
                pending: false,
                phase: '',
                runPending: false,
              }
              updateAssistant(assistantId, () => finalMessage)
              persistTurn(finalMessage)
              if (event.r) setState((previous) => (previous ? { ...previous, r: event.r } : previous))
            } else if (event.type === 'error') {
              finishInterrupted(event.message || t('failedRequest'), false)
            } else if (event.type === 'stopped') {
              finishInterrupted(t('stopped'), true)
            }
          }
        } catch (cause) {
          const stopped = controller.signal.aborted
          const failure = cause instanceof TypeError ? t('streamInterrupted') : String(cause?.message || t('streamInterrupted'))
          finishInterrupted(stopped ? t('stopped') : failure, stopped)
        } finally {
          if (abortRef.current === controller) abortRef.current = null
          if (mounted.current) {
            setBusy(false)
          }
        }
      }

      const runMessageCode = async (message) => {
        if (!message.code || message.pending || runningMessages.current.has(message.id)) return
        runningMessages.current.add(message.id)
        updateAssistant(message.id, () => ({ runPending: true }))
        let run
        try {
          const result = await api('/api/rcoder/run', {
            method: 'POST', body: JSON.stringify({ code: message.code, canvas: message.canvas || message.run?.canvas }),
          })
          run = result.run
        } catch (cause) {
          run = { ok: false, code: 'REQUEST', error: String(cause?.message ?? cause), stdout: '', stderr: '', plots: [] }
        } finally {
          runningMessages.current.delete(message.id)
        }
        updateAssistant(message.id, current => current.code === message.code ? { run, runPending: false } : {})
        await dbUpdateRun(conversationId, message, run)
      }

      const retryMessage = (message) => {
        if (busy || abortRef.current) return
        const index = messages.findIndex(item => item.id === message.id)
        if (index < 0 || runningMessages.current.has(message.id)) return
        let userIndex = index - 1
        while (userIndex >= 0 && messages[userIndex].role !== 'user') userIndex -= 1
        if (userIndex < 0) return
        void send({ answer: message, userMessage: messages[userIndex], historyMessages: messages.slice(0, userIndex) })
      }

      const artifacts = React.useMemo(() => {
        const list = []
        messages.forEach((message, index) => {
          if (message.role !== 'assistant' || message.pending) return
          const plots = meaningfulPlots(message.run?.plots)
          if (!message.code && !plots.length) return
          let userMessage
          for (let i = index - 1; i >= 0; i--) {
            if (messages[i].role === 'user') {
              userMessage = messages[i]
              break
            }
          }
          list.push({
            id: message.id,
            index: list.length + 1,
            title: message.title || '',
            category: message.category || '',
            tags: Array.isArray(message.tags) ? message.tags : [],
            model: message.modelSelection?.model ? modelName(message.modelSelection.model) : '',
            code: message.code || '',
            plots,
            text: message.text || '',
            prompt: userMessage?.text || '',
            time: message.time || 0,
          })
        })
        return list
      }, [messages])

      const imageItems = React.useMemo(() => {
        const list = []
        messages.forEach((message, index) => {
          if (message.role === 'user') {
            ;(message.images || []).forEach((image, imageIndex) => {
              if (image?.dataUrl) {
                list.push({
                  id: `${message.id}:user:${imageIndex}`,
                  dataUrl: image.dataUrl,
                  kind: 'user',
                  label: message.text || '',
                })
              }
            })
          } else if (message.role === 'assistant') {
            meaningfulPlots(message.run?.plots).forEach((plot, plotIndex) => {
              if (!plot?.dataUrl) return
              let prompt = ''
              for (let i = index - 1; i >= 0; i--) {
                if (messages[i].role === 'user') {
                  prompt = messages[i].text || ''
                  break
                }
              }
              list.push({
                id: `${message.id}:plot:${plotIndex}`,
                dataUrl: plot.dataUrl,
                kind: 'plot',
                title: message.title || '',
                label: prompt,
              })
            })
          }
        })
        return list
      }, [messages])

      React.useEffect(() => {
        if (viewerIndex === null) return
        if (!imageItems.length) setViewerIndex(null)
        else if (viewerIndex >= imageItems.length) setViewerIndex(imageItems.length - 1)
      }, [imageItems.length, viewerIndex])

      const openImageViewer = (id) => {
        const index = imageItems.findIndex((item) => item.id === id)
        if (index >= 0) setViewerIndex(index)
      }

      const closeImageViewer = () => setViewerIndex(null)
      const previousImage = () => setViewerIndex((index) => (index === null || index <= 0 ? index : index - 1))
      const nextImage = () => setViewerIndex((index) => (index === null || index >= imageItems.length - 1 ? index : index + 1))

      React.useEffect(() => {
        setSelected((previous) => {
          const available = new Set(artifacts.map((artifact) => artifact.id))
          let changed = false
          const next = new Set()
          for (const id of previous) {
            if (available.has(id)) next.add(id)
            else changed = true
          }
          return changed ? next : previous
        })
      }, [artifacts])

      const toggleSelected = (id) => {
        setSelected((previous) => {
          const next = new Set(previous)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return next
        })
      }

      const clearChat = async () => {
        const all = await dbListConversations()
        if (!all.length) return
        const confirmed = await askConfirm({ title: t('clear'), message: `${t('clearConfirm')} (${all.length})`, confirmLabel: t('clear'), tone: 'danger' })
        if (!confirmed) return
        if (assistantIdRef.current) discardedTurnsRef.current.add(assistantIdRef.current)
        if (busy) stop()
        for (const item of all) {
          await dbDeleteConversation(item.id)
          try { await api('/api/rcoder/conversation/reset', { method: 'POST', body: JSON.stringify({ id: item.id }) }) } catch {}
        }
        setConversations([])
        setSelected(new Set())
        setPreview(null)
        setViewerIndex(null)
        const id = newId()
        const meta = conversationMeta(id, [])
        await dbPutConversation(meta)
        setConversations([meta])
        setConversationId(id)
        setMessages([])
        setPrompt('')
        setImages([])
        setDataFiles([])
        try { localStorage.setItem('rcoder.conversationId', id) } catch {}
      }

      const deleteSelectedArtifacts = async (targets = selected) => {
        if (busy || !targets.size) return
        const chosen = artifacts.filter((artifact) => targets.has(artifact.id))
        if (!chosen.length) return
        const confirmed = await askConfirm({
          title: t('deleteSelected'),
          message: `${t('deleteArtifactsConfirm')}\n${t('selectedCount')}: ${chosen.length}`,
          confirmLabel: t('delete'),
          tone: 'danger',
        })
        if (!confirmed) return
        const ids = new Set(chosen.map((artifact) => artifact.id))
        const remove = new Set()
        messages.forEach((message, index) => {
          if (message.role !== 'assistant' || !ids.has(message.id)) return
          remove.add(index)
          for (let i = index - 1; i >= 0; i--) {
            if (messages[i].role === 'user') {
              remove.add(i)
              break
            }
            if (messages[i].role === 'assistant') break
          }
        })
        const next = messages.filter((_, index) => !remove.has(index))
        const removedIds = new Set([...remove].map(index => messages[index].id))
        setMessages(previous => previous.filter(item => !removedIds.has(item.id)))
        setSelected(new Set())
        if (preview && ids.has(preview.id)) setPreview(null)
        if (!conversationId) return
        const previousMeta = conversations.find((conversation) => conversation.id === conversationId)
        const meta = conversationMeta(
          conversationId,
          next,
          next.length ? previousMeta : { ...(previousMeta || {}), title: '' },
        )
        await writeMessages(conversationId, [], meta, { remove: removedIds })
        upsertConversation(meta)
        try {
          await api('/api/rcoder/conversation/forget', {
            method: 'POST',
            body: JSON.stringify({ id: conversationId }),
          })
        } catch {}
      }

      const hasMessages = messages.length > 0
      const previewIndex = preview ? artifacts.findIndex((artifact) => artifact.id === preview.id) : -1
      const toggleList = () => {
        setListOpen((value) => {
          const next = !value
          if (next && typeof window !== 'undefined' && window.innerWidth < 1180) setGalleryOpen(false)
          return next
        })
      }
      const toggleGallery = () => {
        setGalleryOpen((value) => {
          const next = !value
          if (next && typeof window !== 'undefined' && window.innerWidth < 980) setListOpen(false)
          return next
        })
      }
      const status = state?.r
      const activeMeta = conversations.find((item) => item.id === conversationId)
      const selectModel = (selection) => {
        if (busy || !conversationId || conversationLoading) return
        const meta = { ...(activeMeta || conversationMeta(conversationId, messages)), modelSelection: selection }
        upsertConversation(meta)
        void dbPutConversation(meta)
      }
      const statusLabel = loading ? t('rChecking') : status?.found ? `${t('rReady')} ${status.version || ''}`.trim() : t('rMissing')

      return h(
        'div',
        {
          className: 'rcoder-workbench',
          style: {
            height: '100%',
            minHeight: 0,
            width: '100%',
            overflow: 'hidden',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            background: COLORS.base,
            color: COLORS.text,
            fontFamily: SANS,
            position: 'relative',
          },
          onDragOver: (event) => {
            event.preventDefault()
            setDragOver(true)
          },
          onDragLeave: (event) => {
            if (event.currentTarget === event.target) setDragOver(false)
          },
          onDrop,
        },
        h(
          'style',
          null,
          WORKBENCH_CSS + '@keyframes rcoder-spin{to{transform:rotate(360deg)}}' +
            '.rcoder-conversation-menu button:hover,.rcoder-conversation-menu button:focus-visible{background:var(--dsw-alias-bg-layer-2)!important;outline:none;}.rcoder-conversation-row{transition:background .12s ease,border-color .12s ease}' +
            '.rcoder-conversation-row:hover{background:var(--dsw-alias-bg-layer-2)!important}' +
            '.rcoder-conversation-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}' +
            '.rcoder-artifact-card{transition:border-color .15s ease,box-shadow .15s ease}' +
            '.rcoder-artifact-card:hover{box-shadow:0 3px 14px rgba(0,0,0,.08)}' +
            '.rcoder-button{transition:filter .12s ease}' +
            '.rcoder-button:hover:not(:disabled){filter:brightness(.95)}' +
            '.rcoder-scroll{scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2) transparent}' +
            '.rcoder-scroll::-webkit-scrollbar{width:8px;height:8px}' +
            '.rcoder-scroll::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2);border-radius:8px}' +
            '.rcoder-scroll::-webkit-scrollbar-track{background:transparent}' +
            '.rcoder-nav-arrow{opacity:0;transition:opacity .15s ease,filter .15s ease}' +
            '.rcoder-artifact-detail:hover .rcoder-nav-arrow,.rcoder-nav-arrow:focus-visible{opacity:1}' +
            '.rcoder-nav-arrow:hover{filter:brightness(.96)}' +
            '@media (hover:none){.rcoder-nav-arrow{opacity:.75}}' +
            '@media (max-width:700px){.rcoder-public-layout{flex-direction:column}.rcoder-public-categories{width:100%!important;max-height:150px;border-bottom:1px solid var(--dsw-alias-border-l2)}}' +
            '@media (max-width:1120px){.rcoder-tagline{display:none!important}}' +
            '@media (max-width:1180px){.rcoder-conversations{position:absolute!important;top:58px;left:0;bottom:0;width:min(86vw,260px)!important;box-shadow:16px 0 36px rgba(0,0,0,.18)}}' +
            '@media (max-width:980px){.rcoder-gallery{position:absolute!important;top:58px;right:0;bottom:0;width:min(86vw,340px)!important;box-shadow:-16px 0 36px rgba(0,0,0,.18)}}',
        ),
        h(
          'div',
          {
            className: 'rcoder-topbar',
            style: {
              height: 54,
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 18px',
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.base,
            },
          },
          h('a', {
            href: 'https://rcoder.top', target: '_blank', rel: 'noopener noreferrer', 'aria-label': t('title'),
            style: { display: 'inline-flex', alignItems: 'center', gap: 10, color: COLORS.text, textDecoration: 'none', flex: 'none' },
          }, h(Logo, { size: 28 }), h('span', { style: { fontSize: 15, fontWeight: 650, letterSpacing: '0.01em', whiteSpace: 'nowrap' } }, t('title'))),
          h('div', { className: 'rcoder-tabs', role: 'tablist', 'aria-label': t('title'), style: { display: 'flex', gap: 4, marginLeft: 16 } },
            ...['chat', 'library'].map(tab => h('button', { key: tab, id: `rcoder-${tab}-tab`, role: 'tab', type: 'button', 'aria-selected': activeTab === tab, 'aria-controls': `rcoder-${tab}-panel`, tabIndex: activeTab === tab ? 0 : -1,
              onClick: () => { setActiveTab(tab); if (tab === 'library') setLibraryVisited(true) },
              onKeyDown: event => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? 'chat' : event.key === 'End' ? 'library' : tab === 'chat' ? 'library' : 'chat'; setActiveTab(next); if (next === 'library') setLibraryVisited(true); document.getElementById(`rcoder-${next}-tab`)?.focus() } },
              style: { border: 'none', borderRadius: 7, padding: '7px 12px', whiteSpace: 'nowrap', background: activeTab === tab ? COLORS.layer2 : 'transparent', color: activeTab === tab ? COLORS.text : COLORS.sub, fontFamily: SANS, fontSize: 13, fontWeight: activeTab === tab ? 650 : 400, cursor: 'pointer' },
            }, t(tab === 'chat' ? 'chatTab' : 'libraryTab'))),
          ),
          h('span', { style: { flex: 1 } }),
          h(
            'div',
            {
              role: 'status',
              title: statusLabel,
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                height: 26,
                padding: '0 9px',
                borderRadius: 999,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.layer1,
                color: status?.found ? COLORS.sub : COLORS.error,
                fontSize: 12,
                fontFamily: SANS,
                maxWidth: 250,
              },
            },
            h('span', {
              style: {
                width: 6,
                height: 6,
                borderRadius: 999,
                flex: 'none',
                background: loading ? COLORS.idle : status?.found ? COLORS.success : COLORS.error,
              },
            }),
            h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, statusLabel),
          ),
          h('div', { className: 'rcoder-top-actions' },
            h(GallerySiteLink, { t }),
            h(PluginShare, { t }),
            h(RepositoryLink),
            h(Button, { onClick: () => { if (!props.openSettings?.()) setUploadNotice(t('settingsUnavailable')) }, title: t('settings'), style: { width: 30, height: 30, padding: 0 } }, h(SlidersIcon, { size: 17 })),
          ),
        ),
        error
          ? h(
              'div',
              {
                style: {
                  flex: 'none',
                  padding: '7px 18px',
                  background: COLORS.layer2,
                  borderBottom: `1px solid ${COLORS.border}`,
                  color: COLORS.error,
                  fontSize: 12,
                },
              },
              error,
            )
          : null,
        h(
          'div',
          { role: 'tabpanel', id: 'rcoder-chat-panel', 'aria-labelledby': 'rcoder-chat-tab', style: { flex: 1, minHeight: 0, display: activeTab === 'chat' ? 'flex' : 'none', flexDirection: 'row' } },
          listOpen
            ? h(ConversationPanel, {
                t,
                conversations,
                activeId: conversationId,
                search: conversationSearch,
                onSearch: setConversationSearch,
                onNew: () => void newChat(),
                onSelect: (id) => void selectConversation(id),
                onDelete: (id) => void deleteConversation(id),
                onExport: id => void exportConversation(id),
                onClear: () => void clearChat(),
                onClose: () => setListOpen(false),
              })
            : h(SidebarExpand, { side: 'left', label: t('openConversations'), onClick: toggleList }),
          h(
            'div',
            { style: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' } },
            h(
              'div',
              {
                ref: scrollRef,
                style: { flex: 1, minHeight: 0, overflowY: 'auto', padding: '20px 20px 6px' },
              },
          h(
            'div',
            { style: { maxWidth: 880, margin: '0 auto', paddingBottom: 12 } },
            conversationLoading
              ? h(
                  'div',
                  {
                    style: {
                      height: 220,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      color: COLORS.sub,
                      fontSize: 12.5,
                    },
                  },
                  h(Spinner, { size: 16 }),
                  t('loading'),
                )
              : hasMessages
              ? messages.map((message) =>
                  message.role === 'user'
                    ? h(UserMessage, { key: message.id, message, t, onOpenImage: openImageViewer })
                    : h(AssistantMessage, {
                        key: message.id,
                        message,
                        t,
                        onRun: runMessageCode,
                        onRetry: retryMessage,
                        running: message.runPending || (busy && message.id === assistantIdRef.current),
                        onOpenImage: openImageViewer,
                      }),
                )
              : h(Hero, { t, onExample: (text) => setPrompt(text), onSample: loadSample, sampleLoading }),
            h('div', { ref: endRef }),
          ),
        ),
        h(
          'div',
          { style: { flex: 'none', padding: '8px 20px 16px', background: COLORS.base } },
          h(
            'div',
            { style: { maxWidth: 880, margin: '0 auto' } },
            !hasMessages && state?.settings?.autoRun ? h('div', { style: { fontSize: 11.5, color: COLORS.sub, marginBottom: 6 } }, t('runNotice')) : null,
            storageWarning ? h('div', { role: 'alert', style: { fontSize: 12, color: COLORS.warn, marginBottom: 6 } }, t('storageWarning')) : null,
            dataFiles.length ? h('div', { style: { fontSize: 12, color: COLORS.sub, marginBottom: 6 } }, t('dataNotice')) : null,
            uploadNotice
              ? h(
                  'div',
                  { style: { marginBottom: 6, fontSize: 11.5, color: COLORS.warn, lineHeight: 1.45 } },
                  uploadNotice,
                )
              : null,
            h(AttachmentChips, { images, t, onRemove: (index) => setImages((previous) => previous.filter((_, i) => i !== index)) }),
            h(DataChips, {
              files: dataFiles,
              t,
              onRemove: (index) => setDataFiles((previous) => previous.filter((_, i) => i !== index)),
            }),
            dragOver
              ? h(
                  'div',
                  {
                    style: {
                      border: `1.5px dashed ${COLORS.brand}`,
                      borderRadius: 14,
                      padding: '10px 14px',
                      marginBottom: 8,
                      color: COLORS.brand,
                      fontSize: 12.5,
                      textAlign: 'center',
                    },
                  },
                  t('emptyHint'),
                )
              : null,
            h(
              'div',
              {
                className: 'rcoder-composer',
                style: {
                  border: `1px solid ${COLORS.border2}`,
                  borderRadius: 14,
                  background: COLORS.layer1,
                  boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
                  padding: '8px 10px 6px',
                },
              },
              h('textarea', {
                ref: textareaRef,
                value: prompt,
                onChange: (event) => setPrompt(event.target.value),
                onPaste,
                onKeyDown: (event) => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault()
                    void send()
                  }
                },
                placeholder: t('placeholder'),
                rows: 1,
                style: {
                  width: '100%',
                  boxSizing: 'border-box',
                  resize: 'none',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  color: COLORS.text,
                  fontFamily: SANS,
                  fontSize: 14,
                  lineHeight: 1.55,
                  padding: '5px 4px',
                  minHeight: 24,
                  maxHeight: 190,
                },
              }),
              h(
                'div',
                { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, position: 'relative' } },
                h(
                  'button',
                  {
                    type: 'button',
                    title: t('attach'),
                    onClick: () => fileRef.current?.click(),
                    style: {
                      width: 28,
                      height: 28,
                      borderRadius: 7,
                      border: 'none',
                      background: 'transparent',
                      color: COLORS.sub,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                    },
                  },
                  h(PlusIcon, { size: 17 }),
                ),
                h('span', { style: { flex: 1 } }),
                h(ModelSelector, { key: conversationId, t, selection: activeMeta?.modelSelection || null, onChange: selectModel, disabled: busy || conversationLoading || !conversationId, hasImages: images.length > 0 }),
                h('span', { style: { fontSize: 11.5, color: COLORS.sub, marginRight: 2 } }, `${prompt.length ? prompt.length : ''}`),
                busy
                  ? h(
                      Button,
                      { variant: 'solid', onClick: stop, title: t('stop'), style: { height: 30, padding: '0 11px' } },
                      h(StopIcon, { size: 13 }),
                      t('stop'),
                    )
                  : h(
                      Button,
                      {
                        variant: 'primary',
                        onClick: () => void send(),
                        disabled: !activeMeta?.modelSelection || (!prompt.trim() && !images.length && !dataFiles.length),
                        title: t('send'),
                        style: { height: 30, padding: '0 12px' },
                      },
                      h(SendIcon, { size: 14 }),
                      t('send'),
                    ),
              ),
            ),
          ),
        ),
          ),
          galleryOpen
            ? h(GalleryPanel, {
                t,
                artifacts,
                selected,
                onToggle: toggleSelected,
                onSelectAll: () => setSelected(new Set(artifacts.map((artifact) => artifact.id))),
                onClearSelection: () => setSelected(new Set()),
                onDownloadSelected: () => {
                  const chosen = artifacts.filter((artifact) => selected.has(artifact.id))
                  if (chosen.length) downloadArtifactSet(chosen)
                },
                onDeleteSelected: () => void deleteSelectedArtifacts(),
                onDelete: id => void deleteSelectedArtifacts(new Set([id])),
                busy,
                onOpen: (artifact) => setPreview(artifact),
                onClose: () => setGalleryOpen(false),
              })
            : h(SidebarExpand, { side: 'right', label: t('openGallery'), onClick: toggleGallery }),
        ),
        libraryVisited ? h(PublicGallery, { t, active: activeTab === 'library' }) : null,
        h('input', {
          ref: fileRef,
          type: 'file',
          accept: 'image/png,image/jpeg,image/webp,image/gif,.csv,.tsv,.xlsx,.xls,.txt,.md',
          multiple: true,
          style: { display: 'none' },
          onChange: (event) => {
            void addFiles(event.target.files)
            event.target.value = ''
          },
        }),
        h(ArtifactDialog, {
          t,
          artifact: preview,
          onDelete: !busy && preview ? () => void deleteSelectedArtifacts(new Set([preview.id])) : undefined,
          onClose: () => setPreview(null),
          onDownload: () => {
            if (preview) downloadArtifactSet([preview])
          },
          onPrevious:
            previewIndex > 0
              ? () => setPreview(artifacts[previewIndex - 1])
              : undefined,
          onNext:
            previewIndex >= 0 && previewIndex < artifacts.length - 1
              ? () => setPreview(artifacts[previewIndex + 1])
              : undefined,
        }),
        h(ConfirmDialog, {
          t,
          state: confirmState,
          onCancel: () => settleConfirm(false),
          onConfirm: () => settleConfirm(true),
        }),
        h(ImageViewer, {
          t,
          items: imageItems,
          index: viewerIndex,
          onClose: closeImageViewer,
          onPrevious: viewerIndex !== null && viewerIndex > 0 ? previousImage : undefined,
          onNext: viewerIndex !== null && viewerIndex < imageItems.length - 1 ? nextImage : undefined,
        }),
      )
    }

    function RcoderSettings(props) {
      const t = props.t || ((key) => ZH[key] || key)
      const { state, reload } = useRcoderState()
      return h(
        'div',
        { style: { maxWidth: 720, color: COLORS.text, fontFamily: SANS } },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 } },
          h(Logo, { size: 28 }),
          h('h2', { style: { margin: 0, fontSize: 18, fontWeight: 650 } }, t('settings')),
        ),
        h('p', { style: { margin: '0 0 18px', color: COLORS.sub, fontSize: 13, lineHeight: 1.65 } }, t('settingsIntro')),
        h(
          'div',
          {
            style: {
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              background: COLORS.layer1,
              padding: 16,
            },
          },
          h(RPathPanel, { t, state, onSaved: () => reload() }),
          h(NicknameSettings, { t }),
        ),
        h('h3', { style: { margin: '24px 0 8px', fontSize: 14, fontWeight: 650 } }, t('about')),
        h('p', { style: { margin: 0, color: COLORS.sub, fontSize: 12.5, lineHeight: 1.7 } }, t('aboutText')),
      )
    }

    function RcoderNavIcon(props) {
      return h(RcoderIcon, { size: props.size || 20, active: Boolean(props.active) })
    }

    class RcoderBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
      }

      static getDerivedStateFromError(error) {
        return { error }
      }

      componentDidCatch(error, info) {
        console.error('[rcoder] UI error', error, info)
      }

      render() {
        if (this.state.error) {
          const translate = this.props.t || ((key) => ZH[key] || key)
          return h(
            'div',
            {
              style: {
                margin: 24,
                padding: 16,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                background: COLORS.layer1,
                color: COLORS.error,
                fontSize: 12.5,
                lineHeight: 1.6,
                fontFamily: SANS,
              },
            },
            h('div', { style: { fontWeight: 650, marginBottom: 6 } }, translate('uiError')),
            String(this.state.error?.message ?? this.state.error),
          )
        }
        return this.props.children
      }
    }

    function safe(Component) {
      return function RcoderSafe(props) {
        return h(RcoderBoundary, { t: props.t }, h(Component, props))
      }
    }

    function localized(Component, ctx) {
      return function RcoderLocalized(props) {
        const [, setTick] = React.useState(0)
        React.useEffect(() => {
          const unsubscribe = ctx.locale.subscribe(() => setTick((value) => value + 1))
          return unsubscribe
        }, [])
        return h(Component, { ...props, t: ctx.locale.bind(NS), openSettings: () => openHostSettings(ctx) })
      }
    }

    const exported = {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN, ...EXTRA_LOCALES }), 'rcoder: dictionaries')
        const t = () => ctx.locale.bind(NS)
        requestLanguage = () => { const lang = t()('uiLanguage'); return ['zh', 'en', ...Object.keys(EXTRA_LOCALES)].includes(lang) ? lang : 'zh' }
        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: NS, locale: NS }, safe(localized(RcoderPage, ctx))),
        )
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: NS,
              order: 30,
              label: () => t()('nav'),
              locale: NS,
            },
            RcoderNavIcon,
          ),
        )
        ctx.slots.inject('settings.section.icon', () =>
          ctx.slots.register({ name: 'settings.section.icon', id: NS }, RcoderNavIcon),
        )
        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            {
              name: 'settings.section',
              id: NS,
              order: 30,
              label: () => t()('settings'),
              locale: NS,
            },
            safe(localized(RcoderSettings, ctx)),
          ),
        )
      },
    }
    if (typeof window !== 'undefined' && window.__RCODER_TEST__) {
      exported.__test = {
        PluginShare,
        RepositoryLink,
        GallerySiteLink,
        ArtifactDialog,
        RPathPanel,
        submissionTitle,
        meaningfulPlots,
        uploadErrorMessage,
        openHostSettings,
        highlightR,
        conversationMarkdown,
        buildZip,
        crc32,
        dataUrlParts,
        dbListConversations,
        dbPutConversation,
        dbUpdateRun,
        chatEvents,
        turnMessages,
        dbDeleteConversation,
        writeMessages,
        dbGetMessages,
        persistConversation,
        imageMenuProps,
        copyImageToClipboard,
        LiveStatus,
        conversationMeta,
        modelKey,
        ModelSelector,
        initialModelSelection,
        chartMetadataText,
        ArtifactCard,
        downloadArtifactSet,
        submitChartToLibrary,
        hasLocalPath,
        normalizeNickname,
        nicknameLength,
        readNickname,
        downloadImage,
        downloadPublicSelection,
        SelectionToolbar,
        fetchPublicCharts,
        readCommunityCache,
        syncCommunityCache,
        PublicGallery,
      }
    }
    return exported
  },
})
