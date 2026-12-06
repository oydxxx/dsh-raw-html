/**
 * 示例橱窗。四段 HTML 是写在本文件里的示例，不是会话记录。
 * 渲染调用 patch/v6-inject.js 挂出的 window.__vcpStable.render。
 */
;(function () {
  var closed = /(?:\?|&)showcase=0(?:&|$)/.test(location.search)
  var gallery = document.getElementById('gallery')
  var shut = document.getElementById('shut')
  var toast = document.getElementById('toast')
  var toastTimer = null

  function showToast(text) {
    if (!toast) return
    toast.textContent = text
    toast.hidden = false
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(function () { toast.hidden = true }, 2200)
  }

  window.__dshInput = function (text) {
    showToast('已交到输入框（演示，未发送）：' + text)
  }

  if (closed) {
    if (gallery) gallery.hidden = true
    if (shut) shut.hidden = false
    return
  }

  function lines(rows) { return rows.join('\n') }

  var samples = [
    {
      id: 'card',
      name: '卡片',
      note: 'wire · 编辑部',
      html: lines([
        '<div id="vcp-root" style="box-sizing:border-box;width:100%;max-width:920px;padding:20px 20px 16px;background:#F0F0EE;color:#1F1E1C;font-family:ui-sans-serif,system-ui,\'PingFang SC\',\'Microsoft YaHei\',sans-serif;border-radius:24px;">',
        '<style>',
        '#vcp-root .kicker{font-size:11px;letter-spacing:.28em;color:#8A8983;margin:0 0 8px;}',
        '#vcp-root .title{font-size:22px;font-weight:800;line-height:1.25;margin:0 0 8px;letter-spacing:.02em;}',
        '#vcp-root .title em{font-style:normal;color:#F5572F;}',
        '#vcp-root .lead{font-size:13.5px;line-height:1.65;color:#3A3935;margin:0 0 14px;}',
        '#vcp-root .row{display:flex;gap:10px;}',
        '#vcp-root .cell{flex:1;background:#F9F8F5;border-radius:14px;padding:12px 12px 10px;}',
        '#vcp-root .num{display:block;font-size:26px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;}',
        '#vcp-root .cap{display:block;margin-top:2px;font-size:12px;color:#6B6A64;}',
        '#vcp-root .src{font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:#8A8983;margin:12px 0 0;}',
        '</style>',
        '<p class="kicker">WIRE · 示例</p>',
        '<h2 class="title">清晨先看这一张<em>纸</em></h2>',
        '<p class="lead">灰阶承重，橙色只点标题里的一个字。下面两个数是编的。</p>',
        '<div class="row">',
        '<div class="cell"><span class="num">12</span><span class="cap">短笺</span></div>',
        '<div class="cell"><span class="num">3</span><span class="cap">未回</span></div>',
        '</div>',
        '<p class="src">EXAMPLE · NOT A DISPATCH</p>',
        '</div>'
      ])
    },
    {
      id: 'table',
      name: '表格',
      note: 'porcelain · 青瓷',
      html: lines([
        '<div id="vcp-root" style="box-sizing:border-box;width:100%;max-width:920px;padding:18px 18px 14px;background:#F7F2EB;color:#081F5C;font-family:ui-sans-serif,system-ui,\'PingFang SC\',\'Microsoft YaHei\',sans-serif;border-radius:24px;">',
        '<style>',
        '#vcp-root .kicker{font-size:11px;letter-spacing:.22em;color:#7096D1;margin:0 0 6px;}',
        '#vcp-root .title{font-size:18px;font-weight:800;margin:0 0 12px;}',
        '#vcp-root table{border-collapse:collapse;font-size:13px;}',
        '#vcp-root th{text-align:left;font-size:11px;letter-spacing:.12em;font-weight:600;color:#7096D1;padding:0 8px 8px;border-bottom:1px solid #D0E3FF;}',
        '#vcp-root td{padding:8px;border-bottom:1px solid #E4EDF8;}',
        '#vcp-root td.num,#vcp-root th.num{text-align:right;font-variant-numeric:tabular-nums;}',
        '#vcp-root td.num{font-weight:700;}',
        '#vcp-root .src{font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:#7096D1;margin:10px 0 0;}',
        '</style>',
        '<p class="kicker">PORCELAIN · 示例</p>',
        '<h2 class="title">书房这一周</h2>',
        '<table style="display:table;width:100%;max-width:100%;">',
        '<thead><tr><th>事项</th><th class="num">本周</th><th class="num">上周</th></tr></thead>',
        '<tbody>',
        '<tr><td>读完的短笺</td><td class="num">12</td><td class="num">9</td></tr>',
        '<tr><td>写下的回信</td><td class="num">4</td><td class="num">6</td></tr>',
        '<tr><td>搁下的书</td><td class="num">1</td><td class="num">2</td></tr>',
        '</tbody>',
        '</table>',
        '<p class="src">EXAMPLE · MADE-UP COUNTS</p>',
        '</div>'
      ])
    },
    {
      id: 'form',
      name: '表单',
      note: '暖纸 · input() 桥',
      html: lines([
        '<div id="vcp-root" style="box-sizing:border-box;width:100%;max-width:920px;padding:18px 18px 16px;background:#faf6ef;color:#2b2b28;font-family:ui-sans-serif,system-ui,\'PingFang SC\',\'Microsoft YaHei\',sans-serif;border-radius:24px;">',
        '<style>',
        '#vcp-root .kicker{font-size:11px;letter-spacing:.22em;color:#8a6d3b;margin:0 0 6px;}',
        '#vcp-root .title{font-size:18px;font-weight:800;margin:0 0 6px;}',
        '#vcp-root .lead{font-size:13px;line-height:1.6;color:#4a463f;margin:0 0 12px;}',
        '#vcp-root label{display:block;font-size:12px;margin:0 0 6px;}',
        '#vcp-root input{box-sizing:border-box;width:100%;height:36px;padding:0 12px;border:1px solid #e4dccb;border-radius:10px;background:#fffdf8;color:#2b2b28;font-size:13px;margin:0 0 10px;}',
        '</style>',
        '<p class="kicker">NOTE · 示例</p>',
        '<h2 class="title">要不要收下这句</h2>',
        '<p class="lead">按钮走插件的 input() 桥。这里没有聊天框，点击只提示一句。</p>',
        '<form action="#">',
        '<label for="slip">回执</label>',
        '<input id="slip" type="text" readonly value="示例：今晚把这一页读完">',
        '<button type="button" onclick="input(\'示例：今晚把这一页读完\')" style="height:32px;padding:0 14px;border:0;border-radius:999px;background:#2b2b28;color:#faf6ef;font-size:13px;font-weight:600;cursor:pointer;">交给输入框</button>',
        '</form>',
        '</div>'
      ])
    },
    {
      id: 'chart',
      name: '图块',
      note: '刻度条 · 一格十分钟',
      html: lines([
        '<div id="vcp-root" style="box-sizing:border-box;width:100%;max-width:920px;padding:18px 18px 14px;background:#F7F2EB;color:#081F5C;font-family:ui-sans-serif,system-ui,\'PingFang SC\',\'Microsoft YaHei\',sans-serif;border-radius:24px;">',
        '<style>',
        '#vcp-root .kicker{font-size:11px;letter-spacing:.22em;color:#7096D1;margin:0 0 6px;}',
        '#vcp-root .title{font-size:18px;font-weight:800;margin:0 0 2px;}',
        '#vcp-root .sub{font-size:12.5px;color:#334EAC;margin:0 0 8px;}',
        '#vcp-root .src{font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:#7096D1;margin:8px 0 0;}',
        '</style>',
        '<p class="kicker">RUNG · 示例</p>',
        '<h2 class="title">这周读了多久</h2>',
        '<p class="sub">一格是十分钟。周六最长，所以最深。数字是编的。</p>',
        '<svg viewBox="0 0 280 158" width="100%" role="img" aria-label="示例柱：一周阅读分钟">',
        '<text x="0" y="16" font-size="12" fill="#334EAC">周一</text>',
        '<rect x="40" y="6" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="6" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="6" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="94" y="6" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="116" y="16" font-size="12" font-weight="700" fill="#081F5C">40</text>',
        '<text x="0" y="38" font-size="12" fill="#334EAC">周二</text>',
        '<rect x="40" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="94" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="112" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="130" y="28" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="152" y="38" font-size="12" font-weight="700" fill="#081F5C">60</text>',
        '<text x="0" y="60" font-size="12" fill="#334EAC">周三</text>',
        '<rect x="40" y="50" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="50" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="50" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="98" y="60" font-size="12" font-weight="700" fill="#081F5C">30</text>',
        '<text x="0" y="82" font-size="12" fill="#334EAC">周四</text>',
        '<rect x="40" y="72" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="72" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="72" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="94" y="72" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="112" y="72" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="134" y="82" font-size="12" font-weight="700" fill="#081F5C">50</text>',
        '<text x="0" y="104" font-size="12" fill="#334EAC">周五</text>',
        '<rect x="40" y="94" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="94" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="94" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="94" y="94" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="116" y="104" font-size="12" font-weight="700" fill="#081F5C">40</text>',
        '<text x="0" y="126" font-size="12" fill="#081F5C">周六</text>',
        '<rect x="40" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="58" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="76" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="94" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="112" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="130" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="148" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="166" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<rect x="184" y="116" width="14" height="12" rx="2" fill="#081F5C"></rect>',
        '<text x="206" y="126" font-size="12" font-weight="700" fill="#081F5C">90</text>',
        '<text x="0" y="148" font-size="12" fill="#334EAC">周日</text>',
        '<rect x="40" y="138" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="58" y="138" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="76" y="138" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="94" y="138" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<rect x="112" y="138" width="14" height="12" rx="2" fill="#334EAC"></rect>',
        '<text x="134" y="148" font-size="12" font-weight="700" fill="#081F5C">50</text>',
        '</svg>',
        '<p class="src">EXAMPLE · TEN MINUTES A RUNG</p>',
        '</div>'
      ])
    }
  ]

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  }

  function paint(stage, html) {
    stage.replaceChildren()
    var render = window.__vcpStable && window.__vcpStable.render
    if (typeof render !== 'function') {
      stage.textContent = '渲染器没有挂上。请从仓库根目录打开本页，以便加载 patch/v6-inject.js。'
      return
    }
    var tree
    try { tree = render(html, false) } catch (err) {
      stage.textContent = '渲染失败：' + (err && err.message ? err.message : err)
      return
    }
    if (!tree) {
      stage.textContent = '渲染器没有返回节点。'
      return
    }
    window.__vcpDemoMount(tree, stage)
  }

  function copyText(text) {
    function fallback() {
      return new Promise(function (resolve, reject) {
        var ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        try {
          if (!document.execCommand('copy')) throw new Error('copy failed')
          resolve()
        } catch (err) { reject(err) } finally { ta.remove() }
      })
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(fallback)
    }
    return fallback()
  }

  samples.forEach(function (sample, index) {
    var article = document.createElement('article')
    article.className = 'sample'
    article.dataset.sample = sample.id

    var head = document.createElement('div')
    head.className = 'sample-head'

    var titles = document.createElement('div')
    var h = document.createElement('h2')
    h.textContent = sample.name
    var note = document.createElement('p')
    note.textContent = sample.note + ' · 示例 ' + (index + 1)
    titles.appendChild(h)
    titles.appendChild(note)

    var actions = document.createElement('div')
    actions.className = 'actions'

    var toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'btn'
    toggle.textContent = '看源码'
    toggle.setAttribute('aria-pressed', 'false')

    var copy = document.createElement('button')
    copy.type = 'button'
    copy.className = 'btn btn-quiet'
    copy.textContent = '复制 HTML'

    actions.appendChild(toggle)
    actions.appendChild(copy)
    head.appendChild(titles)
    head.appendChild(actions)

    var stage = document.createElement('div')
    stage.className = 'stage'

    var mode = 'view'
    function renderMode() {
      var source = mode === 'source'
      toggle.textContent = source ? '看界面' : '看源码'
      toggle.setAttribute('aria-pressed', source ? 'true' : 'false')
      article.dataset.mode = mode
      if (source) {
        stage.classList.add('is-source')
        stage.replaceChildren()
        var pre = document.createElement('pre')
        pre.className = 'source'
        pre.textContent = sample.html
        stage.appendChild(pre)
      } else {
        stage.classList.remove('is-source')
        paint(stage, sample.html)
      }
    }
    function flip() {
      mode = mode === 'view' ? 'source' : 'view'
      renderMode()
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation()
      flip()
    })
    copy.addEventListener('click', function (e) {
      e.stopPropagation()
      copyText(sample.html).then(function () {
        copy.textContent = '已复制'
        showToast('已复制「' + sample.name + '」的 HTML')
        setTimeout(function () { copy.textContent = '复制 HTML' }, 1600)
      }).catch(function () {
        showToast('没复制成。请从源码视图里手动选择。')
      })
    })
    stage.addEventListener('click', function (e) {
      if (e.target.closest('button, a, input, textarea, label, pre, code')) return
      var sel = window.getSelection && String(window.getSelection())
      if (sel) return
      flip()
    })

    article.appendChild(head)
    article.appendChild(stage)
    gallery.appendChild(article)
    renderMode()
  })
})()
