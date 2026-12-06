/**
 * 演示页宿主替身。
 * patch/v6-inject.js 在 DSH 前端包里调用 bundle 的 vc / hp / f。
 * 这三样不在本仓库。这里按 tests/smoke.test.mjs 的过滤把 vdom 挂到 DOM，
 * 让 window.__vcpStable.render 的结果能被看见。
 * 安全边界与测试桩一致：丢掉 script/iframe/object/embed，
 * 只放行 onclick="input('...')", 拒绝 javascript:。
 */
var SVG_NS = 'http://www.w3.org/2000/svg'
var SVG_TAGS = {
  svg: 1, rect: 1, circle: 1, path: 1, g: 1, line: 1, polygon: 1, polyline: 1,
  ellipse: 1, text: 1, defs: 1, use: 1, filter: 1, mask: 1, stop: 1,
  clipPath: 1, animate: 1, animateTransform: 1, animateMotion: 1, tspan: 1
}
var BLOCKED = { script: 1, iframe: 1, object: 1, embed: 1 }

function hp(n) {
  var r = {}
  var parts = String(n || '').split(';')
  for (var i = 0; i < parts.length; i++) {
    var s = parts[i].indexOf(':')
    if (s === -1) continue
    var raw = parts[i].slice(0, s).trim()
    if (!raw) continue
    var c = raw.replace(/-([a-z])/g, function (_, p) { return p.toUpperCase() })
    r[c] = parts[i].slice(s + 1).trim()
  }
  return r
}

function filterStyle(sv) {
  return String(sv)
    .replace(/position\s*:\s*fixed\s*;?/gi, '')
    .replace(/z-index\s*:\s*\d{4,}\s*;?/gi, '')
    .replace(/(?<![\w-])content\s*:[^;]*;?/gi, '')
}

function allowHref(v) { return /^(https?:|mailto:|\/|#)/i.test(v) }
function allowSrc(v) { return /^(https?:|data:image\/|\/|#)/i.test(v) }

function vc(n, key) {
  if (!n) return null
  if (n.nodeType === 3) {
    if (!n.textContent) return null
    return n.textContent
  }
  if (n.nodeType !== 1) return null
  var tag = n.localName
  if (BLOCKED[tag]) return null
  var props = { key: key }
  var attrs = n.attributes
  for (var i = 0; i < attrs.length; i++) {
    var name = attrs[i].name
    var value = attrs[i].value
    if (name === 'onclick') {
      var m = /^input\s*\(\s*['"]([\s\S]*?)['"]\s*\)\s*;?\s*$/.exec(value)
      if (m) {
        props.onClick = (function (text) {
          return function (ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation()
            var fn = window.__dshInput
            if (typeof fn === 'function') fn(text)
          }
        })(m[1])
      }
      continue
    }
    if (/^on/i.test(name)) continue
    if (name === 'style') { props.style = hp(filterStyle(value)); continue }
    if (name === 'class') { props.className = value; continue }
    if (name === 'href' && !allowHref(value)) continue
    if (name === 'src' && !allowSrc(value)) continue
    if ((name === 'action' || name === 'formaction') && !allowHref(value)) continue
    if (/^\s*javascript:/i.test(value)) continue
    props[name] = value
  }
  var children = []
  for (var k = 0; k < n.childNodes.length; k++) {
    var child = vc(n.childNodes[k], k)
    if (child == null) continue
    if (typeof child === 'string' && !child.trim() && tag !== 'pre' && tag !== 'code' && tag !== 'textarea') continue
    children.push(child)
  }
  props.children = children
  return { type: tag, props: props }
}

var f = {
  Fragment: { vcpFragment: true },
  jsx: function (type, props) {
    return { type: type, props: props || {} }
  }
}

function applyStyle(el, style) {
  if (!style) return
  if (typeof style === 'string') {
    el.setAttribute('style', style)
    return
  }
  for (var k in style) {
    if (!Object.prototype.hasOwnProperty.call(style, k)) continue
    var prop = k.charAt(0) === '-' ? k : k.replace(/[A-Z]/g, function (ch) { return '-' + ch.toLowerCase() })
    try { el.style.setProperty(prop, style[k]) } catch (e) {}
  }
}

function mountVdom(node, parent) {
  if (node == null || node === false) return
  if (Array.isArray(node)) {
    for (var i = 0; i < node.length; i++) mountVdom(node[i], parent)
    return
  }
  if (typeof node === 'string' || typeof node === 'number') {
    parent.appendChild(document.createTextNode(String(node)))
    return
  }
  var type = node.type || node.tag
  var props = node.props || {}
  if (!type || type === f.Fragment || (type && type.vcpFragment)) {
    var fragKids = props.children != null ? props.children : node.children
    mountVdom(fragKids, parent)
    return
  }
  if (typeof type !== 'string') return
  var inSvg = parent && parent.namespaceURI === SVG_NS
  var el = (inSvg || SVG_TAGS[type])
    ? document.createElementNS(SVG_NS, type)
    : document.createElement(type)
  var ref = null
  if (Object.prototype.hasOwnProperty.call(node, 'ref') && typeof node.ref === 'function') ref = node.ref
  else if (typeof props.ref === 'function') ref = props.ref
  for (var key in props) {
    if (!Object.prototype.hasOwnProperty.call(props, key)) continue
    if (key === 'children' || key === 'key' || key === 'ref') continue
    var val = props[key]
    if (key === 'className') {
      el.setAttribute('class', val)
      continue
    }
    if (key === 'style') {
      applyStyle(el, val)
      continue
    }
    if (key === 'onClick' && typeof val === 'function') {
      el.addEventListener('click', val)
      continue
    }
    if (typeof val === 'function' || val == null || typeof val === 'object') continue
    try { el.setAttribute(key, String(val)) } catch (e) {}
  }
  var kids = props.children != null ? props.children : node.children
  mountVdom(kids, el)
  parent.appendChild(el)
  if (ref) {
    try { ref(el) } catch (e) {}
  }
}

window.vc = vc
window.hp = hp
window.f = f
window.__vcpDemoMount = mountVdom
