/* Shared page chrome: top bar, left nav, right sidebar, footer, avatars. */
(function () {
  const I = window.SO_ICONS;
  const D = window.SO_DATA;

  function icon(name, cls) {
    const s = I[name] || '';
    return cls ? s.replace('class="svg-icon"', `class="svg-icon ${cls}"`) : s;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  /* Deterministic identicon (5x5 mirrored grid), similar in spirit to gravatar identicons. */
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function avatar(seed, size) {
    let h = hash(String(seed));
    const hue = h % 360;
    const color = `hsl(${hue},${45 + (h >> 9) % 30}%,${45 + (h >> 14) % 15}%)`;
    let cells = '';
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 3; x++) {
        h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
        if (h & 1) {
          cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
          if (x < 2) cells += `<rect x="${4 - x}" y="${y}" width="1" height="1"/>`;
        }
      }
    }
    return `<svg class="avatar" width="${size}" height="${size}" viewBox="-0.5 -0.5 6 6" style="background:#f0f0f0"><g fill="${color}" shape-rendering="crispEdges">${cells}</g></svg>`;
  }

  function topbar() {
    const q = new URLSearchParams(location.search).get('q') || '';
    return `
<header class="s-topbar">
  <div class="s-topbar--container">
    <a class="s-topbar--logo" href="index.html" aria-label="Stack Overflow">${icon('Logo')}</a>
    <ul class="s-topbar--nav">
      <li><a href="#">About</a></li>
      <li><a href="#">Products</a></li>
      <li><a href="#">Stack Internal</a></li>
    </ul>
    <form class="s-topbar--search" id="search" autocomplete="off">
      <input type="text" name="q" placeholder="Search…" value="${esc(q)}" aria-label="Search">
      ${icon('Search')}
    </form>
    <div class="s-topbar--content">
      <a class="s-topbar--item" href="#" title="Help">${icon('HelpFill')}</a>
      <a class="s-topbar--item" href="#" title="Stack Exchange sites">
        <svg class="svg-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M3 4.5C3 3.67 3.67 3 4.5 3h11c.83 0 1.5.67 1.5 1.5V6H3V4.5Z"/><path d="M3 7.5h14v2.5H3z"/><path d="M3 11.5h14V14H3z"/><path d="M3 15.5h14c0 .83-.67 1.5-1.5 1.5H11l-2.5 2v-2H4.5C3.67 17 3 16.33 3 15.5Z"/></svg>
      </a>
      <div class="s-topbar--btns">
        <a class="s-btn" href="#">Log in</a>
        <a class="s-btn s-btn__primary" href="#">Sign up</a>
      </div>
    </div>
  </div>
</header>`;
  }

  function leftNav(selected) {
    const aiIcon = `<svg class="svg-icon" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M3.5 3h8v1.5h-8v9h3V16l3-2.5h5V9H16v4.5c0 .83-.67 1.5-1.5 1.5h-4.5L5 19v-4H3.5C2.67 15 2 14.33 2 13.5v-9C2 3.67 2.67 3 3.5 3Z"/><path d="M15.25 1l.9 2.35 2.35.9-2.35.9-.9 2.35-.9-2.35-2.35-.9 2.35-.9.9-2.35Z"/><path d="M8 7l.6 1.4L10 9l-1.4.6L8 11l-.6-1.4L6 9l1.4-.6L8 7Z"/></svg>`;
    const item = (key, label, ic) =>
      `<li><a href="${key === 'questions' ? 'index.html' : '#'}" class="${selected === key ? 'is-selected' : ''}">${ic}<span>${label}</span></a></li>`;
    return `
<div class="left-sidebar"><div class="left-sidebar--sticky">
  <ul class="left-nav">
    ${item('home', 'Home', icon('HomeFill'))}
    ${item('questions', 'Questions', icon('QuestionFill'))}
    ${item('ai', 'AI Assist', aiIcon)}
    ${item('tags', 'Tags', icon('TagFill'))}
  </ul>
  <ul class="left-nav group">
    ${item('agents', 'Stack Overflow for Agents', icon('Assistant'))}
  </ul>
  <ul class="left-nav group">
    ${item('challenges', 'Challenges', icon('ChallengeFill'))}
    ${item('chat', 'Chat', icon('ChatFill'))}
    ${item('articles', 'Articles', icon('DocumentFill'))}
    ${item('users', 'Users', icon('UserStackFill'))}
  </ul>
  <ul class="left-nav group-lg">
    ${item('companies', 'Companies', icon('CompanyFill'))}
    ${item('story', 'Developer Story', icon('DocumentFill'))}
  </ul>
  <div class="left-nav--heading"><span>Collectives</span><a href="#" title="Explore">${icon('Plus')}</a></div>
  <div class="left-nav--text"><p>Communities for your favorite technologies.</p><a href="#">Explore all Collectives</a></div>
  <div class="left-nav--heading"><span>Stack Internal</span></div>
  <div class="left-nav--text">
    <p>Stack Overflow for your team: private, secure knowledge sharing at work.</p>
    <a href="#">Try for free</a>
  </div>
</div></div>`;
  }

  function rightSidebar() {
    const S = D.sidebar, P = S.promo;
    const metaIcon = `<svg class="svg-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 1.7h10c.4 0 .7.3.7.7v7.4c0 .4-.3.7-.7.7H5.6L3 12.8v-2.3H2c-.4 0-.7-.3-.7-.7V2.4c0-.4.3-.7.7-.7Z"/></svg>`;
    const soIcon = `<svg class="svg-icon" width="14" height="14" viewBox="0 0 14 14"><rect width="14" height="14" rx="2" fill="currentColor"/><path d="M3.5 10.2h5.8v.9H3.5zM3.7 8.7l5.6.6-.1.9-5.6-.6zM4.3 6.9l5.3 1.6-.3.8L4 7.8zM5.4 4.6l4.7 2.9-.5.8-4.7-2.9zM7.4 2.6l3.4 4.2-.7.6-3.4-4.2z" fill="#fff"/></svg>`;
    return `
<div class="promo">
  <h3>${esc(P.title)}</h3>
  <h4>${esc(P.subtitle)}</h4>
  <p class="lead">${esc(P.lead)}</p>
  <div class="code"><span class="code-text">${esc(P.code)}</span><button type="button" title="Copy" data-copy>${icon('Clipboard')}</button><span class="copied">Copied</span></div>
  <p>${esc(P.supports)}</p>
  <a class="more" href="#">${esc(P.link)}</a>
</div>
<div class="widget">
  <h3>The Overflow Blog</h3>
  <ul>${S.blog.map((t) => `<li><span class="ico"><svg class="svg-icon" width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M11.1 1.3l1.6 1.6c.4.4.4 1 0 1.4L5.2 11.8 1 13l1.2-4.2 7.5-7.5c.4-.4 1-.4 1.4 0Z"/></svg></span><a href="#">${esc(t)}</a></li>`).join('')}</ul>
  <div class="sep"></div>
  <h3>Featured on Meta</h3>
  <ul>${S.meta.map((m) => `<li><span class="ico ${m.icon}">${m.icon === 'meta' ? metaIcon : soIcon}</span><a href="#">${esc(m.text)}</a></li>`).join('')}</ul>
</div>
<div class="plain-widget">
  <h3>Custom Filters <a href="#">Create a custom filter</a></h3>
</div>
<div class="plain-widget">
  <h3>Watched Tags <a href="#">edit</a></h3>
  <div class="body" style="text-align:center">
    <p style="margin:6px 0 12px">Watch tags to curate your list of questions.</p>
    <a class="s-btn" href="#">Watch a tag</a>
  </div>
</div>
<div class="plain-widget">
  <h3>Ignored Tags <a href="#">edit</a></h3>
  <div class="body" style="text-align:center"><a class="s-btn" href="#">Add an ignored tag</a></div>
</div>
<div class="hot">
  <h4>Hot Network Questions</h4>
  <ul>${S.hot.map((h) => `<li><span class="site" style="background:${h.site}"></span><a href="#">${esc(h.text)}</a></li>`).join('')}</ul>
  <a class="more-hot" href="#">more hot questions</a>
</div>
<p style="margin:24px 0 0"><a href="#" style="display:inline-flex;gap:6px;align-items:center">${icon('Link')} Question feed</a></p>`;
  }

  function footer() {
    const col = (h, items) => `<div class="site-footer--col"><h5>${h}</h5><ul>${items.map((i) => `<li><a href="#">${i}</a></li>`).join('')}</ul></div>`;
    return `
<footer class="site-footer"><div class="site-footer--container">
  <div class="site-footer--logo"><a href="index.html">${icon('Glyph').replace('width="20" height="20"', 'width="32" height="37"')}</a></div>
  <nav class="site-footer--nav">
    ${col('Stack Overflow', ['Questions', 'Help', 'Chat'])}
    ${col('Business', ['Stack Internal', 'Stack Data Licensing', 'Stack Ads'])}
    ${col('Company', ['About', 'Press', 'Work Here', 'Legal', 'Privacy Policy', 'Terms of Service', 'Contact Us', 'Cookie Settings', 'Cookie Policy'])}
    ${col('Stack Exchange Network', ['Technology', 'Culture &amp; recreation', 'Life &amp; arts', 'Science', 'Professional', 'Business', 'API', 'Data'])}
  </nav>
  <div class="site-footer--copyright">
    <ul><li><a href="#">Blog</a></li><li><a href="#">Facebook</a></li><li><a href="#">X</a></li><li><a href="#">LinkedIn</a></li><li><a href="#">Instagram</a></li></ul>
    <p>Mock-up made for a video. Not affiliated with, or endorsed by, Stack Overflow or Stack Exchange Inc. All questions and users are fictional.</p>
  </div>
</div></footer>`;
  }

  /* Wire up behaviour shared by every page. */
  function wire() {
    const form = document.getElementById('search');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = form.q.value.trim();
        if (window.SO_onSearch) window.SO_onSearch(q);
        else location.href = 'index.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    }
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy]');
      if (btn) {
        const box = btn.closest('.code');
        const text = box.querySelector('.code-text').textContent;
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
        const tip = box.querySelector('.copied');
        tip.style.display = 'block';
        setTimeout(() => { tip.style.display = 'none'; }, 1200);
        return;
      }
      /* Dead links (#) never jump the page to the top while recording. */
      const a = e.target.closest('a[href="#"]');
      if (a) e.preventDefault();
    });
    /* "/" focuses search, like the real site. */
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        form && form.q.focus();
      }
    });
  }

  /* Plain text -> post HTML. Blank lines split paragraphs; ``` fences or
     4-space indented blocks become code; `inline` becomes code. */
  function formatBody(text) {
    const blocks = [];
    text.replace(/\r/g, '').split('```').forEach((part, i) => {
      if (i % 2 === 1) { /* inside a ``` fence; drop an optional language name */
        blocks.push(`<pre><code>${esc(part.replace(/^[\w+-]*\n/, '').replace(/\n$/, ''))}</code></pre>`);
        return;
      }
      part.split(/\n\s*\n/).forEach((p) => {
        if (!p.trim()) return;
        if (/^ {4}/.test(p)) blocks.push(`<pre><code>${esc(p.replace(/^ {4}/gm, ''))}</code></pre>`);
        else blocks.push(`<p>${esc(p.trim()).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>')}</p>`);
      });
    });
    return blocks.join('\n');
  }

  /* Questions written on ask.html, kept in localStorage so every page sees them. */
  const STORE = 'so-fake-user-questions';
  function userQuestions() {
    try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (e) { return []; }
  }
  function saveQuestion(q) {
    const list = userQuestions();
    list.unshift(q);
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (e) {}
  }
  function deleteQuestion(id) {
    const list = userQuestions().filter((q) => q.id !== id);
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (e) {}
  }
  function clearQuestions() {
    try { localStorage.removeItem(STORE); } catch (e) {}
  }
  /* Saved questions first (newest first), then the data file's list (with the ad slot). */
  function allQuestions() {
    return userQuestions().concat(D.questions);
  }

  /* Minimal syntax highlighting for Python / JavaScript code blocks. */
  const LANGS = {
    python: {
      kw: 'and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case',
      lit: 'True False None self cls',
      comment: '#[^\\n]*',
      string: '[rbfuRBFU]{0,2}"""[\\s\\S]*?"""|[rbfuRBFU]{0,2}\'\'\'[\\s\\S]*?\'\'\'|[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"|[rbfuRBFU]{0,2}\'(?:\\\\.|[^\'\\\\\\n])*\'',
      extra: '@[\\w.]+'
    },
    javascript: {
      kw: 'async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch throw try typeof var void while with yield',
      lit: 'true false null undefined this NaN Infinity',
      comment: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
      string: '`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'',
      extra: '\\/(?![*/\\s])(?:\\\\.|\\[(?:\\\\.|[^\\]\\\\])*\\]|[^/\\\\\\n])+\\/[dgimsuy]*'
    }
  };
  function highlightCode(code, lang) {
    const L = LANGS[lang];
    if (!L) return esc(code);
    const words = (list) => list.split(' ').join('|');
    const re = new RegExp(`(${L.comment})|(${L.string})|(${L.extra})|\\b(${words(L.kw)})\\b|\\b(${words(L.lit)})\\b|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b|\\b([A-Za-z_]\\w*)(?=\\()`, 'g');
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? 'hl-comment' : m[2] ? 'hl-string' : m[3] ? (lang === 'python' ? 'hl-meta' : 'hl-string') : m[4] ? 'hl-keyword' : m[5] ? 'hl-literal' : m[6] ? 'hl-number' : 'hl-title';
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  /* Highlight every <pre><code> under root. Blocks without a lang- class use fallbackLang. */
  function highlight(root, fallbackLang) {
    root.querySelectorAll('pre > code').forEach((el) => {
      const m = el.className.match(/lang-(\w+)/);
      const lang = m ? m[1] : fallbackLang;
      if (lang && LANGS[lang]) el.innerHTML = highlightCode(el.textContent, lang);
    });
  }

  window.SO = { icon, esc, fmt, avatar, topbar, leftNav, rightSidebar, footer, wire,
    formatBody, highlight, userQuestions, saveQuestion, deleteQuestion, clearQuestions, allQuestions };
})();
