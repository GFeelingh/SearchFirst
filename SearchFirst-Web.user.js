// ==UserScript==
// @name         先搜，再刷。
// @namespace    searchfirst.local
// @version      1.4.1
// @updateURL    https://raw.githubusercontent.com/GFeelingh/SearchFirst/main/SearchFirst-Web.user.js
// @downloadURL  https://raw.githubusercontent.com/GFeelingh/SearchFirst/main/SearchFirst-Web.user.js
// @icon         data:image/png;base64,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
// @icon64       data:image/png;base64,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
// @description  打开媒体网站时先保留原本的搜索意图，再决定是否进入推荐信息流。
// @author       ChatGPT
// @match        *://*.douyin.com/*
// @match        *://*.xiaohongshu.com/*
// @match        *://*.weibo.com/*
// @match        *://*.zhihu.com/*
// @match        *://*.bilibili.com/*
// @match        *://*.douban.com/*
// @match        *://tieba.baidu.com/*
// @match        *://*.toutiao.com/*
// @match        *://*.youtube.com/*
// @match        *://x.com/*
// @match        *://www.x.com/*
// @match        *://www.twitter.com/*
// @match        *://twitter.com/*
// @match        *://*.reddit.com/*
// @match        *://*.tiktok.com/*
// @match        *://*.instagram.com/*
// @match        *://*.threads.net/*
// @match        *://*.threads.com/*
// @match        *://*.facebook.com/*
// @match        *://*.pinterest.com/*
// @match        *://*.twitch.tv/*
// @noframes
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_getTab
// @grant        GM_saveTab
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window.self) return;

  const host = location.hostname.replace(/^www\./, '');
  const sites = [
    {key:'douyin', names:['douyin.com'], label:'抖音', home:path=>['/', '/recommend', '/jingxuan', '/discover'].includes(path), search:q=>`https://www.douyin.com/search/${encodeURIComponent(q)}`},
    {key:'xiaohongshu', names:['xiaohongshu.com'], label:'小红书', home:path=>path==='/' || path==='/explore', search:q=>`https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(q)}&source=web_search_result_notes`},
    {key:'weibo', names:['weibo.com'], label:'微博', home:path=>['/', '/newlogin', '/hot/search'].includes(path), search:q=>`https://s.weibo.com/weibo?q=${encodeURIComponent(q)}`},
    {key:'zhihu', names:['zhihu.com'], label:'知乎', home:path=>path==='/' || path==='/hot' || path==='/follow', search:q=>`https://www.zhihu.com/search?type=content&q=${encodeURIComponent(q)}`},
    {key:'bili', names:['bilibili.com'], label:'Bilibili', home:path=>path==='/' || path==='/v/popular/all', search:q=>`https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}`},
    {key:'douban', names:['douban.com'], label:'豆瓣', home:path=>path==='/', search:q=>`https://www.douban.com/search?q=${encodeURIComponent(q)}`},
    {key:'tieba', names:['tieba.baidu.com'], label:'贴吧', home:path=>path==='/' || path==='/index.html', search:q=>`https://tieba.baidu.com/f/search/res?ie=utf-8&qw=${encodeURIComponent(q)}`},
    {key:'toutiao', names:['toutiao.com'], label:'今日头条', home:path=>path==='/', search:q=>`https://so.toutiao.com/search?keyword=${encodeURIComponent(q)}`},
    {key:'youtube', names:['youtube.com'], label:'YouTube', home:path=>path==='/' || path==='/feed/trending', search:q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`},
    {key:'x', names:['x.com','twitter.com'], label:'X', home:path=>path==='/' || path==='/home' || path==='/explore', search:q=>`https://x.com/search?q=${encodeURIComponent(q)}&src=typed_query`},
    {key:'reddit', names:['reddit.com'], label:'Reddit', home:path=>path==='/' || path==='/r/popular' || path==='/r/all', search:q=>`https://www.reddit.com/search/?q=${encodeURIComponent(q)}`},
    {key:'tiktok', names:['tiktok.com'], label:'TikTok', home:path=>path==='/' || path==='/foryou' || path==='/explore', search:q=>`https://www.tiktok.com/search?q=${encodeURIComponent(q)}`},
    {key:'instagram', names:['instagram.com'], label:'Instagram', home:path=>path==='/' || path==='/explore' || path==='/reels', search:q=>`https://www.instagram.com/explore/search/keyword/?q=${encodeURIComponent(q)}`},
    {key:'threads', names:['threads.net','threads.com'], label:'Threads', home:path=>path==='/' || path==='/for_you', search:q=>`https://www.threads.com/search?q=${encodeURIComponent(q)}`},
    {key:'facebook', names:['facebook.com'], label:'Facebook', home:path=>path==='/' || path==='/home.php' || path==='/watch' || path==='/reels', search:q=>`https://www.facebook.com/search/top/?q=${encodeURIComponent(q)}`},
    {key:'pinterest', names:['pinterest.com'], label:'Pinterest', home:path=>path==='/' || path==='/ideas', search:q=>`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`},
    {key:'twitch', names:['twitch.tv'], label:'Twitch', home:path=>path==='/' || path==='/directory', search:q=>`https://www.twitch.tv/search?term=${encodeURIComponent(q)}`}
  ];

  const site = sites.find(s => s.names.some(n => host === n || host.endsWith('.' + n)));
  if (!site) return;

  function verificationPage() {
    const title = document.title.trim();
    if (site.key==='reddit' && !title && document.body && !document.querySelector('shreddit-app')) {
      const warning = document.body.querySelector('h1, h2, [role="heading"], .text-24');
      if (warning?.textContent.includes("You've been blocked by network security")) return true;
    }
    return /^(验证码中间页|百度安全验证|安全验证|访问验证|抖音安全验证|Security Verification|Just a moment\.\.\.)$/i.test(title);
  }

  // 登录中间路由只在已经从首页进入的同一文档里保留。直达登录页不挂载。
  function isAuthHop(path) {
    return /(?:^|\/)(?:login|signin|sign-in|sign_in|passport|captcha|verification|verify|challenge|auth|security|checkpoint|sso|oauth)(?:[./_-]|$)/i.test(path);
  }

  function homePath() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    return site.home(path) && !(site.key==='douyin' && new URLSearchParams(location.search).has('modal_id'));
  }

  // 只有在用户已要求进入验证/登录时才放行紧随其后的同标签回跳。
  // 会话标志不含搜索词或账户信息，读取一次即删除。
  const returnKey = 'searchfirst.authReturn';
  function allowAuthReturn() {
    try { sessionStorage.setItem(returnKey,String(Date.now()+120000)); } catch (_) {}
  }
  function isAuthReturn() {
    try {
      const until = Number(sessionStorage.getItem(returnKey));
      sessionStorage.removeItem(returnKey);
      // 新输地址、书签等独立访问不继承放行状态。
      const nav = performance.getEntriesByType('navigation')[0];
      return until>Date.now() && until<=Date.now()+120000 &&
        (nav?.type==='reload' || (document.referrer && new URL(document.referrer).origin===location.origin));
    } catch (_) { return false; }
  }

  // 只用脚本管理器的标签页对象保存尚未提交的输入。网页存储与全局设置均不写入关键词。
  function protectDraft(input, signal) {
    if (typeof GM_getTab!=='function' || typeof GM_saveTab!=='function') return;
    const key = 'searchFirstDraft';
    const origin = location.origin;
    let tab;
    let touched = false;
    let timer;
    let committed = false;
    const save = draft=>{
      if (!tab) return;
      if (draft) tab[key] = draft;
      else delete tab[key];
      try { GM_saveTab(tab); } catch (_) {}
    };
    const update = ()=>{
      clearTimeout(timer);
      if (committed || !input.value || signal.aborted) { save(null); return; }
      const draft = {origin,until:Date.now()+120000,value:input.value.slice(0,4096)};
      save(draft);
      timer = setTimeout(()=>save(null),120000);
    };
    input.addEventListener('input',()=>{ touched=true;update(); },{signal});
    signal.addEventListener('abort',()=>{ clearTimeout(timer); save(null); },{once:true});
    try {
      GM_getTab(data=>{
        if (!data || signal.aborted || committed) return;
        tab=data;
        const draft=tab[key];
        if (touched) { update();return; }
        if (!draft) return;
        if (draft.until<=Date.now() || draft.origin!==origin || typeof draft.value!=='string') {
          save(null);return;
        }
        if (!input.value) input.value=draft.value;
        timer=setTimeout(()=>save(null),Math.max(1,draft.until-Date.now()));
      });
    } catch (_) {}
    return submitted=>{ committed=submitted; update(); };
  }

  function start() {
    if (!site.names.includes(host)) {
      if (isLikelySearchDestination) coverSearch();
      return;
    }
    if (homePath() && isAuthReturn()) return;
    if (document.documentElement.dataset.soubaActive === '1') return;
    let current = null;
    let dismissed = false;
    const keys = new AbortController();
    document.addEventListener('DOMContentLoaded', sync, {once:true});
    window.addEventListener('pageshow', sync);
    window.addEventListener('popstate', sync);
    // 浏览器返回到上一条内容时，仍允许用户退出搜索页。
    window.navigation?.addEventListener('navigate',e=>{
      if (e.navigationType==='traverse' && current && !current.searching) {
        const dest = new URL(e.destination.url);
        if (!site.home(dest.pathname.replace(/\/+$/, '') || '/')) current.dispose();
      }
    },{signal:keys.signal});
    window.navigation?.addEventListener('currententrychange', sync);
    // 兼容不支持 Navigation API 的浏览器及隔离的油猴执行环境。
    let lastURL = location.href;
    const timer = setInterval(() => {
      if (lastURL !== location.href) sync();
    }, 350);

    // 抢在站点注册快捷键之前监听，SPA 从详情页返回首页时也保留这个顺序。

    let held = null;
    function releaseKey() {
      held = null;
      if (dismissed) keys.abort();
    }
    function onKey(e) {
      if (held && held===(e.code || e.key)) {
        if (e.type==='keydown' && !e.repeat) { releaseKey(); return; }
        consume(e);
        if (e.type==='keyup') releaseKey();
        return;
      }
      current?.onKey?.(e);
    }
    for (const type of ['keydown','keypress','keyup']) {
      window.addEventListener(type,onKey,{capture:true,signal:keys.signal});
    }
    window.addEventListener('blur',releaseKey,{signal:keys.signal});
    const revealSearch = isLikelySearchDestination ? coverSearch() : null;
    function sync() {
      lastURL = location.href;
      if (dismissed) return;
      const home = homePath();
      if (current?.searching) return;
      if (!home) {
        // 站点在首屏补写直播、广告、视频 ID 等地址不代表用户选择了浏览。
        // 对原生历史遍历与已确定的结果页放行，其余同文档变化沿用已打开的输入框。
        const result = new URL(site.search(''));
        const resultPath = site.key==='douyin' ? location.pathname.startsWith(result.pathname)
          : location.pathname===result.pathname;
        if (current && resultPath && location.hostname===result.hostname) current.dispose();
        return;
      }
      if (current || document.documentElement.dataset.soubaActive === '1') return;
      revealSearch?.();
      const session = current = {
        searching:false,
        hold(e) { held = e.code || e.key; },
        end(entered = false) {
          if (current !== session) return;
          current = null;
          if (!entered) return;
          // 主动进入推荐后，当前文档内的路由切换也不能再弹回。
          dismissed = true;
          if (!held) releaseKey();
          clearInterval(timer);
          window.removeEventListener('pageshow', sync);
          window.removeEventListener('popstate', sync);
          window.navigation?.removeEventListener('currententrychange', sync);
        }
      };
      try { mount(session); }
      catch (error) {
        session.dispose?.(true);
        session.end(true);
        console.error('[SearchFirst]', error);
      }
    }
    sync();
  }

  // 搜索跳转保护 -------------------------------------------------------------
  // 完整页面搜索导航会销毁旧实例。目标搜索页的新 document 需要在
  // document-start 阶段继续用一个纯背景遮罩保护加载过程，否则 X 会露出
  // 黑色启动页、Reddit 会短暂露出主页壳。
  const pendingRaw = GM_getValue('pendingSearchTransition', '');
  // 不保存搜索词。跨文档过渡只匹配目标的主机名和路径前缀。
  let pendingSearch = null;
  try { pendingSearch = pendingRaw ? JSON.parse(pendingRaw) : null; } catch (_) {}

  if (pendingSearch && Date.now()-Number(pendingSearch.ts || 0)>=10000) GM_setValue('pendingSearchTransition','');
  const pendingFresh = pendingSearch
    && pendingSearch.site === site.key
    && Date.now() - Number(pendingSearch.ts || 0) < 10000;

  const isLikelySearchDestination = (() => {
    if (!pendingFresh) return false;
    try {
      const target = new URL(site.search(''));
      return location.hostname === target.hostname && (site.key==='douyin'
        ? location.pathname.startsWith(target.pathname)
        : location.pathname === target.pathname);
    } catch (_) {
      return false;
    }
  })();

  function coverSearch() {
    const fallbackBg = (themes[site.key] || neutralTheme).bg;

    const appearanceMode = GM_getValue('appearanceMode', 'site');
    const customBg = GM_getValue('customBg', '#f3f6f4');
    const transitionBg = appearanceMode === 'custom'
      ? customBg
      : fallbackBg;

    const transitionStyle = document.createElement('style');
    transitionStyle.id = 'souba-search-transition-style';
    transitionStyle.textContent = `
      html.souba-search-transition {
        background:${transitionBg} !important;
      }
      html.souba-search-transition::before {
        content:"";
        position:fixed;
        inset:0;
        z-index:2147483647;
        background:${transitionBg};
        pointer-events:auto;
      }
    `;
    (document.head || document.documentElement).appendChild(transitionStyle);
    document.documentElement.classList.add('souba-search-transition');

    const startedAt = performance.now();
    let lastMutationAt = startedAt;
    let domReadyAt = 0;
    let removed = false;

    const transitionObserver = new MutationObserver(() => {
      lastMutationAt = performance.now();
    });
    transitionObserver.observe(document.documentElement, {
      childList:true,
      subtree:true,
      attributes:true,
      characterData:true
    });

    const removeTransition = () => {
      if (removed) return;
      removed = true;
      transitionObserver.disconnect();
      document.documentElement.classList.remove('souba-search-transition');
      transitionStyle.remove();
      if (GM_getValue('pendingSearchTransition','')===pendingRaw) GM_setValue('pendingSearchTransition','');
    };

    const markReady = () => {
      if (!domReadyAt) domReadyAt = performance.now();
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', markReady, {once:true});
    } else {
      markReady();
    }

    const watchTransition = () => {
      if (removed) return;
      const now = performance.now();

      if (domReadyAt) {
        const sinceReady = now - domReadyAt;
        const quietFor = now - lastMutationAt;

        // 页面至少已经完成基础 DOM 构建 500ms，并且近期 DOM 稍微稳定，
        // 才允许露出搜索结果。对于持续更新的 SPA，1.8s 后强制放行。
        if ((sinceReady >= 500 && quietFor >= 240) || sinceReady >= 1800) {
          removeTransition();
          return;
        }
      }

      // 极端情况下避免遮罩永久存在。
      if (now - startedAt >= 4500) {
        removeTransition();
        return;
      }

      requestAnimationFrame(watchTransition);
    };
    requestAnimationFrame(watchTransition);
    setTimeout(removeTransition, 4500);
    return removeTransition;
  }

  // Optical offsets live in each SVG viewBox so scaling preserves the alignment.
  // Xiaohongshu wordmark path: Simple Icons v14.15.0 (icons/xiaohongshu.svg).
  const icons = {
    "douyin": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii01LjEgNS41IDY0IDY0Ij4KICA8cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNCIgZmlsbD0ibm9uZSIvPgogIDxwYXRoIGQ9Ik0zNy44IDE0LjVjMS44IDUuNiA1LjEgOS4yIDEwLjcgMTAuNHY3LjNjLTQuMi0uMi03LjktMS42LTEwLjgtNC4xdjE0LjJjMCAxMC41LTcuOCAxNy4yLTE3IDE3LjItOC43IDAtMTUuNC02LjctMTUuNC0xNS4yIDAtOSA3LTE1LjUgMTYtMTUuNSAxIDAgMiAuMSAzIC4zdjcuNmExMS44IDExLjggMCAwIDAtMy0uNGMtNC45IDAtOC42IDMuMi04LjYgNy44IDAgNC4zIDMuMiA3LjcgNy40IDcuNyA0LjcgMCA3LjktMy41IDcuOS05VjE0LjVoOS44WiIgZmlsbD0iIzI1RjRFRSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTIsMikiLz4KICA8cGF0aCBkPSJNMzcuOCAxNC41YzEuOCA1LjYgNS4xIDkuMiAxMC43IDEwLjR2Ny4zYy00LjItLjItNy45LTEuNi0xMC44LTQuMXYxNC4yYzAgMTAuNS03LjggMTcuMi0xNyAxNy4yLTguNyAwLTE1LjQtNi43LTE1LjQtMTUuMiAwLTkgNy0xNS41IDE2LTE1LjUgMSAwIDIgLjEgMyAuM3Y3LjZhMTEuOCAxMS44IDAgMCAwLTMtLjRjLTQuOSAwLTguNiAzLjItOC42IDcuOCAwIDQuMyAzLjIgNy43IDcuNCA3LjcgNC43IDAgNy45LTMuNSA3LjktOVYxNC41aDkuOFoiIGZpbGw9IiNGRTJDNTUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIsLTEpIi8+CiAgPHBhdGggZD0iTTM3LjggMTQuNWMxLjggNS42IDUuMSA5LjIgMTAuNyAxMC40djcuM2MtNC4yLS4yLTcuOS0xLjYtMTAuOC00LjF2MTQuMmMwIDEwLjUtNy44IDE3LjItMTcgMTcuMi04LjcgMC0xNS40LTYuNy0xNS40LTE1LjIgMC05IDctMTUuNSAxNi0xNS41IDEgMCAyIC4xIDMgLjN2Ny42YTExLjggMTEuOCAwIDAgMC0zLS40Yy00LjkgMC04LjYgMy4yLTguNiA3LjggMCA0LjMgMy4yIDcuNyA3LjQgNy43IDQuNyAwIDcuOS0zLjUgNy45LTlWMTQuNWg5LjhaIiBmaWxsPSIjRkZGRkZGIi8+Cjwvc3ZnPg==",
    "xiaohongshu": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3QgeD0iMyIgeT0iMyIgd2lkdGg9IjU4IiBoZWlnaHQ9IjU4IiByeD0iMTMiIGZpbGw9IiNGRjI0NDIiLz48cGF0aCBmaWxsPSIjZmZmIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5LjIgOS4yKSBzY2FsZSgxLjkpIiBkPSJNMjIuNDA1IDkuODc5Yy4wMDIuMDE2LjAxLjAyLjA3LjAxOWguNzI1YS43OTcuNzk3IDAgMCAwIC43OC0uOTcyLjc5NC43OTQgMCAwIDAtLjg4NC0uNjE4Ljc5NS43OTUgMCAwIDAtLjY5Mi43OTRjMCAuMTAxLS4wMDIuNjY2LjAwMS43Nzd6bS0xMS41MDkgNC44MDhjLS4yMDMuMDAxLTEuMzUzLjAwNC0xLjY4NS4wMDNhMi41MjggMi41MjggMCAwIDEtLjc2Ni0uMTI2LjAyNS4wMjUgMCAwIDAtLjAzLjAxNEw3LjcgMTYuMTI3YS4wMjUuMDI1IDAgMCAwIC4wMS4wMzJjLjExMS4wNi4zMzYuMTI0LjQ5NS4xMjQuNjYuMDEgMS4zMi4wMDIgMS45ODEgMCAuMDEgMCAuMDItLjAwNi4wMjMtLjAxNWwuNzEyLTEuNTQ1YS4wMjUuMDI1IDAgMCAwLS4wMjQtLjAzNnpNLjQ3NyA5LjkxYy0uMDcxIDAtLjA3Ni4wMDItLjA3Ni4wMWEuODM0LjgzNCAwIDAgMC0uMDEuMDhjLS4wMjcuMzk3LS4wMzguNDk1LS4yMzQgMy4wNi0uMDEyLjI0LS4wMzQuMzg5LS4xMzUuNjA3LS4wMjYuMDU3LS4wMzMuMDQyLjAwMy4xMTIuMDQ2LjA5Mi42ODEgMS41MjMuNzg3IDEuNzQuMDA4LjAxNS4wMTEuMDIuMDE3LjAyLjAwOCAwIC4wMzMtLjAyNi4wNDctLjA0NC4xNDctLjE4Ny4yNjgtLjM5MS4zNzEtLjYwNi4zMDYtLjYzNS40NC0xLjMyNS40ODYtMS43MDYuMDE0LS4xMS4wMjEtLjIyLjAzLS4zM2wuMjA0LTIuNjE2LjAyMi0uMjkzYy4wMDMtLjAyOSAwLS4wMzMtLjAzLS4wMzR6bTcuMjAzIDMuNzU3YTEuNDI3IDEuNDI3IDAgMCAxLS4xMzUtLjYwN2MtLjAwNC0uMDg0LS4wMzEtLjM5LS4yMzUtMy4wNmEuNDQzLjQ0MyAwIDAgMC0uMDEtLjA4MmMtLjAwNC0uMDExLS4wNTItLjAwOC0uMDc2LS4wMDhoLTEuNDhjLS4wMy4wMDEtLjAzNC4wMDUtLjAzLjAzNGwuMDIxLjI5M2MuMDc2Ljk4Mi4xNTMgMS45NjQuMjMzIDIuOTQ2LjA1LjQuMTg2IDEuMDg1LjQ4NyAxLjcwNi4xMDMuMjE1LjIyMy40MTkuMzcuNjA2LjAxNS4wMTguMDM3LjA1MS4wNDguMDQ5LjAyLS4wMDMuNzQyLTEuNjQyLjgwNC0xLjc2NS4wMzYtLjA3LjAzLS4wNTUuMDAzLS4xMTJ6bTMuODYxLS45MTNoLS44NzJhLjEyNi4xMjYgMCAwIDEtLjExNi0uMTc4bDEuMTc4LTIuNjI1YS4wMjUuMDI1IDAgMCAwLS4wMjMtLjAzNWwtMS4zMTgtLjAwM2EuMTQ4LjE0OCAwIDAgMS0uMTM1LS4yMWwuODc2LTEuOTU0YS4wMjUuMDI1IDAgMCAwLS4wMjMtLjAzNWgtMS41NmMtLjAxIDAtLjAyLjAwNi0uMDI0LjAxNWwtLjkyNiAyLjA2OGMtLjA4NS4xNjktLjMxNC42MzQtLjM5OS45MzhhLjUzNC41MzQgMCAwIDAtLjAyLjE5MS40Ni40NiAwIDAgMCAuMjMuMzc4Ljk4MS45ODEgMCAwIDAgLjQ2LjExOWguNTljLjA0MSAwLS42ODggMS40ODItLjgzNCAxLjk3MmEuNTMuNTMgMCAwIDAtLjAyMy4xNzIuNDY1LjQ2NSAwIDAgMCAuMjMuMzk4Yy4xNS4wOTIuMzQyLjEyLjQ3NS4xMmwxLjY2LS4wMDFjLjAxIDAgLjAyLS4wMDYuMDIzLS4wMTVsLjU3NS0xLjI4YS4wMjUuMDI1IDAgMCAwLS4wMjQtLjAzNXptLTYuOTMtNC45MzdIMy4xYS4wMzIuMDMyIDAgMCAwLS4wMzQuMDMzYzAgMS4wNDgtLjAxIDIuNzk1LS4wMSA2LjgyOSAwIC4yODgtLjI2OS4yNjItLjI4LjI2MmgtLjc0Yy0uMDQuMDAxLS4wNDQuMDA0LS4wNC4wNDcuMDAxLjAzNy40NjUgMS4wNjQuNTU1IDEuMjYzLjAxLjAyLjAzLjAzMy4wNTEuMDMzLjE1Ny4wMDMuNzY3LjAwOS45MzgtLjAxNC4xNTMtLjAyLjMtLjA2LjQzOC0uMTMyLjMtLjE1Ni40OS0uNDE5LjU5NS0uNzY1LjA1Mi0uMTcyLjA3NS0uMzUzLjA3NS0uNTMzLjAwMi0yLjMzIDAtNC42Ni0uMDA3LTYuOTkxYS4wMzIuMDMyIDAgMCAwLS4wMzItLjAzMnptMTEuNzg0IDYuODk2YzAtLjAxNC0uMDEtLjAyMS0uMDI0LS4wMjJoLTEuNDY1Yy0uMDQ4LS4wMDEtLjA0OS0uMDAyLS4wNS0uMDQ5di00LjY2YzAtLjA3Mi0uMDA1LS4wNy4wNy0uMDdoLjg2M2MuMDggMCAuMDc1LjAwNC4wNzUtLjA3NFY4LjM5M2MwLS4wODIuMDA2LS4wNzYtLjA4LS4wNzZoLTMuNWMtLjA2NCAwLS4wNzUtLjAwNi0uMDc1LjA3M3YxLjQ0NWMwIC4wODMtLjAwNi4wNzcuMDguMDc3aC44NTRjLjA3NSAwIC4wNy0uMDA0LjA3LjA3djQuNjI0YzAgLjA5NS4wMDguMDg0LS4wODUuMDg0LS4zNyAwLTEuMTEtLjAwMi0xLjMwNCAwLS4wNDguMDAxLS4wNi4wMy0uMDYuMDNsLS42OTcgMS41MTlzLS4wMTQuMDI1LS4wMDguMDM2Yy4wMDYuMDEuMDEzLjAwOC4wNTguMDA4IDEuNzQ4LjAwMyAzLjQ5NS4wMDIgNS4yNDMuMDAyLjAzLS4wMDEuMDM0LS4wMDYuMDM1LS4wMzN2LTEuNTM5em00LjE3Ny0zLjQzYzAgLjAxMy0uMDA3LjAyMy0uMDIuMDI0LS4zNDYuMDA2LS42OTIuMDA0LTEuMDM3LjAwNC0uMDE0LS4wMDItLjAyMi0uMDEtLjAyMi0uMDI0LS4wMDUtLjQzNC0uMDA3LS44NjktLjAxLTEuMzAzIDAtLjA3Mi0uMDA2LS4wNzEuMDctLjA3bC43MzMtLjAwM2MuMDQxIDAgLjA4MS4wMDIuMTIuMDE1LjA5My4wMjUuMTYuMTA3LjE2NS4yMDQuMDA2LjQzMS4wMDIgMS4xNTMuMDAxIDEuMTUzem0yLjY3LjI0NGExLjk1MyAxLjk1MyAwIDAgMC0uODgzLS4yMjJoLS4xOGMtLjA0LS4wMDEtLjA0LS4wMDMtLjA0Mi0uMDRWMTAuMjFjMC0uMTMyLS4wMDctLjI2My0uMDI1LS4zOTRhMS44MjMgMS44MjMgMCAwIDAtLjE1My0uNTMgMS41MzMgMS41MzMgMCAwIDAtLjY3Ny0uNzEgMi4xNjcgMi4xNjcgMCAwIDAtMS0uMjU4Yy0uMTUzLS4wMDMtLjU2NyAwLS43MiAwLS4wNyAwLS4wNjguMDA0LS4wNjgtLjA2NVY3Ljc2YzAtLjAzMS0uMDEtLjA0MS0uMDQ2LS4wMzlIMTcuOTNzLS4wMTYgMC0uMDIzLjAwN2MtLjAwNi4wMDYtLjAwOC4wMTItLjAwOC4wMjN2LjU0NmMtLjAwOC4wMzYtLjA1Ny4wMTUtLjA4Mi4wMjJoLS45NWMtLjAyMi4wMDItLjAyOC4wMDgtLjAzLjAzMnYxLjQ4MWMwIC4wOS0uMDA0LjA4Mi4wODIuMDgyaC45MTNjLjA4MiAwIC4wNzIuMTI4LjA3Mi4xMjhWMTEuMTlzLjAwMy4xMTctLjA2LjExN2gtMS40ODJjLS4wNjggMC0uMDYuMDgyLS4wNi4wODJ2MS40NDVzLS4wMS4wNjguMDY0LjA2OGgxLjQ1N2MuMDgyIDAgLjA3Ni0uMDA2LjA3Ni4wNzl2My4yMjVjMCAuMDg4LS4wMDcuMDgxLjA4Mi4wODFoMS40M2MuMDkgMCAuMDgyLjAwNy4wODItLjA4di0zLjI3YzAtLjAyOS4wMDYtLjAzNS4wMzMtLjAzNWwyLjMyMy0uMDAzYy4wOTggMCAuMTkxLjAyLjI4LjA2MWEuNDYuNDYgMCAwIDEgLjI3NC40MDdjLjAwOC4zOTUuMDAzLjc5LjAwMyAxLjE4NSAwIC4yNTktLjEwNy4zNjctLjMzLjM2N2gtMS4yMThjLS4wMjMuMDAyLS4wMjkuMDA4LS4wMjguMDMzLjE4NC40MzcuMzc0Ljg3MS41NyAxLjMwM2EuMDQ1LjA0NSAwIDAgMCAuMDQuMDI2Yy4xNy4wMDUuMzQuMDAyLjUxLjAwMy4xNS0uMDAyLjUxNy4wMDQuNjY2LS4wMWEyLjAzIDIuMDMgMCAwIDAgLjQwOC0uMDc1Yy41OS0uMTguOTc1LS42OTguOTc2LTEuMzEzdi0xLjk4MWMwLS4xMjgtLjAxLS4yNTQtLjAzNC0uMzggMCAuMDc4LS4wMjktLjY0MS0uNzI0LS45OTh6Ii8+PC9zdmc+",
    "weibo": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjRTYxNjJEIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTQwNyAxNzcuNmM3LjYtMjQtMTMuNC00Ni44LTM3LjQtNDEuNy0yMiA0LjgtMjguOC0yOC4xLTcuMS0zMi44IDUwLjEtMTAuOSA5Mi4zIDM3LjEgNzYuNSA4NC44LTYuOCAyMS4yLTM4LjggMTAuOC0zMi0xMC4zek0yMTQuOCA0NDYuN0MxMDguNSA0NDYuNyAwIDM5NS4zIDAgMzEwLjRjMC00NC4zIDI4LTk1LjQgNzYuMy0xNDMuN0MxNzYgNjcgMjc5LjUgNjUuOCAyNDkuOSAxNjFjLTQgMTMuMSAxMi4zIDUuNyAxMi4zIDYgNzkuNS0zMy42IDE0MC41LTE2LjggMTE0IDUxLjQtMy43IDkuNCAxLjEgMTAuOSA4LjMgMTMuMSAxMzUuNyA0Mi4zIDM0LjggMjE1LjItMTY5LjcgMjE1LjJ6bTE0My43LTE0Ni4zYy01LjQtNTUuNy03OC41LTk0LTE2My40LTg1LjctODQuOCA4LjYtMTQ4LjggNjAuMy0xNDMuNCAxMTZzNzguNSA5NCAxNjMuNCA4NS43Yzg0LjgtOC42IDE0OC44LTYwLjMgMTQzLjQtMTE2ek0zNDcuOSAzNS4xYy0yNS45IDUuNi0xNi44IDQzLjcgOC4zIDM4LjMgNzIuMy0xNS4yIDEzNC44IDUyLjggMTExLjcgMTI0LTcuNCAyNC4yIDI5LjEgMzcgMzcuNCAxMiAzMS45LTk5LjgtNTUuMS0xOTUuOS0xNTcuNC0xNzQuM3ptLTc4LjUgMzExYy0xNy4xIDM4LjgtNjYuOCA2MC0xMDkuMSA0Ni4zLTQwLjgtMTMuMS01OC01My40LTQwLjMtODkuNyAxNy43LTM1LjQgNjMuMS01NS40IDEwMy40LTQ1LjEgNDIgMTAuOCA2My4xIDUwLjIgNDYgODguNXptLTg2LjMtMzBjLTEyLjktNS40LTMwIC4zLTM4IDEyLjktOC4zIDEyLjktNC4zIDI4IDguNiAzNCAxMy4xIDYgMzAuOC4zIDM5LjEtMTIuOSA4LTEzLjEgMy43LTI4LjMtOS43LTM0em0zMi42LTEzLjRjLTUuMS0xLjctMTEuNC42LTE0LjMgNS40LTIuOSA1LjEtMS40IDEwLjYgMy43IDEyLjkgNS4xIDIgMTEuNy0uMyAxNC42LTUuNCAyLjgtNS4yIDEuMS0xMC45LTQtMTIuOXoiLz48L3N2Zz4=",
    "zhihu": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTY3N0ZGIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTE3MC41NCAxNDguMTN2MjE3LjU0bDIzLjQzLjAxIDcuNzEgMjYuMzcgNDIuMDEtMjYuMzdoNDkuNTNWMTQ4LjEzSDE3MC41NHptOTcuNzUgMTkzLjkzaC0yNy45NGwtMjcuOSAxNy41MS01LjA4LTE3LjQ3LTExLjktLjA0VjE3MS43NWg3Mi44MnYxNzAuMzF6bS0xMTguNDYtOTQuMzlIOTcuNWMxLjc0LTI3LjEgMi4yLTUxLjU5IDIuMi03My40Nmg1MS4xNnMxLjk3LTIyLjU2LTguNTgtMjIuMzFoLTg4LjVjMy40OS0xMy4xMiA3Ljg3LTI2LjY2IDEzLjEyLTQwLjY3IDAgMC0yNC4wNyAwLTMyLjI3IDIxLjU3LTMuMzkgOC45LTEzLjIxIDQzLjE0LTMwLjcgNzguMTIgNS44OS0uNjQgMjUuMzctMS4xOCAzNi44NC0yMi4yMSAyLjExLTUuODkgMi41MS02LjY2IDUuMTQtMTQuNTNoMjguODdjMCAxMC41LTEuMiA2Ni44OC0xLjY4IDczLjQ0SDIwLjgzYy0xMS43NCAwLTE1LjU2IDIzLjYyLTE1LjU2IDIzLjYyaDY1LjU4QzY2LjQ1IDMyMS4xIDQyLjgzIDM2My4xMiAwIDM5Ni4zNGMyMC40OSA1Ljg1IDQwLjkxLS45MyA1MS05LjkgMCAwIDIyLjk4LTIwLjkgMzUuNTktNjkuMjVsNTMuOTYgNjQuOTRzNy45MS0yNi44OS0xLjI0LTM5Ljk5Yy03LjU4LTguOTItMjguMDYtMzMuMDYtMzYuNzktNDEuODFMODcuOSAzMTEuOTVjNC4zNi0xMy45OCA2Ljk5LTI3LjU1IDcuODctNDAuNjdoNjEuNjVzLS4wOS0yMy42Mi03LjU5LTIzLjYydi4wMXptNDEyLjAyLTEuNmMyMC44My0yNS42NCA0NC45OC01OC41NyA0NC45OC01OC41N3MtMTguNjUtMTQuOC0yNy4zOC00LjA2Yy02IDguMTUtMzYuODMgNDguMi0zNi44MyA0OC4ybDE5LjIzIDE0LjQzem0tMTUwLjA5LTU5LjA5Yy05LjAxLTguMjUtMjUuOTEgMi4xMy0yNS45MSAyLjEzczM5LjUyIDU1LjA0IDQxLjEyIDU3LjQ1bDE5LjQ2LTEzLjczcy0yNS42Ny0zNy42MS0zNC42Ni00NS44NmgtLjAxek02NDAgMjU4LjM1Yy0xOS43OCAwLTEzMC45MS45My0xMzEuMDYuOTN2LTEwMWM0LjgxIDAgMTIuNDItLjQgMjIuODUtMS4yIDQwLjg4LTIuNDEgNzAuMTMtNCA4Ny43Ny00LjgxIDAgMCAxMi4yMi0yNy4xOS0uNTktMzMuNDQtMy4wNy0xLjE4LTIzLjE3IDQuNTgtMjMuMTcgNC41OHMtMTY1LjIyIDE2LjQ5LTIzMi4zNiAxOC4wNWMxLjYgOC44MiA3LjYyIDE3LjA4IDE1Ljc4IDE5LjU1IDEzLjMxIDMuNDggMjIuNjkgMS43IDQ5LjE1Ljg5IDI0LjgzLTEuNiA0My42OC0yLjQzIDU2LjUxLTIuNDN2OTkuODFIMzUxLjQxczIuODIgMjIuMzEgMjUuNTEgMjIuODVoMTA3Ljk0djcwLjkyYzAgMTMuOTctMTEuMTkgMjEuOTktMjQuNDggMjEuMTItMTQuMDguMTEtMjYuMDgtMS4xNS00MS42OS0xLjgxIDEuOTkgMy45NyA2LjMzIDE0LjM5IDE5LjMxIDIxLjg0IDkuODggNC44MSAxNi4xNyA2LjU3IDI2LjAyIDYuNTcgMjkuNTYgMCA0NS42Ny0xNy4yOCA0NC44OS00NS4zMXYtNzMuMzJoMTIyLjM2YzkuNjggMCA4LjctMjMuNzggOC43LTIzLjc4bC4wMy0uMDF6Ii8+PC9zdmc+",
    "bili": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMDBBRUVDIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTQ4OC42IDEwNC4xQzUwNS4zIDEyMi4yIDUxMyAxNDMuOCA1MTEuOSAxNjkuOFYzNzIuMkM1MTEuNSAzOTguNiA1MDIuNyA0MjAuMyA0ODUuNCA0MzcuM0M0NjguMiA0NTQuMyA0NDYuMyA0NjMuMiA0MTkuOSA0NjRIOTIuMDJDNjUuNTcgNDYzLjIgNDMuODEgNDU0LjIgMjYuNzQgNDM2LjhDOS42ODIgNDE5LjQgLjc2NjcgMzk2LjUgMCAzNjguMlYxNjkuOEMuNzY2NyAxNDMuOCA5LjY4MiAxMjIuMiAyNi43NCAxMDQuMUM0My44MSA4Ny43NSA2NS41NyA3OC43NyA5Mi4wMiA3OEgxMjEuNEw5Ni4wNSA1Mi4xOUM5MC4zIDQ2LjQ2IDg3LjQyIDM5LjE5IDg3LjQyIDMwLjRDODcuNDIgMjEuNiA5MC4zIDE0LjM0IDk2LjA1IDguNjAzQzEwMS44IDIuODY4IDEwOS4xIDAgMTE3LjkgMEMxMjYuNyAwIDEzNCAyLjg2OCAxMzkuOCA4LjYwM0wyMTMuMSA3OEgzMDEuMUwzNzUuNiA4LjYwM0MzODEuNyAyLjg2OCAzODkuMiAwIDM5OCAwQzQwNi44IDAgNDE0LjEgMi44NjggNDE5LjkgOC42MDNDNDI1LjYgMTQuMzQgNDI4LjUgMjEuNiA0MjguNSAzMC40QzQyOC41IDM5LjE5IDQyNS42IDQ2LjQ2IDQxOS45IDUyLjE5TDM5NC42IDc4TDQyMy45IDc4QzQ1MC4zIDc4Ljc3IDQ3MS45IDg3Ljc1IDQ4OC42IDEwNC4xSDQ4OC42ek00NDkuOCAxNzMuOEM0NDkuNCAxNjQuMiA0NDYuMSAxNTYuNCA0MzkuMSAxNTAuM0M0MzMuOSAxNDQuMiA0MjUuMSAxNDAuOSA0MTYuNCAxNDAuNUg5Ni4wNUM4Ni40NiAxNDAuOSA3OC42IDE0NC4yIDcyLjQ3IDE1MC4zQzY2LjMzIDE1Ni40IDYzLjA3IDE2NC4yIDYyLjY5IDE3My44VjM2OC4yQzYyLjY5IDM3Ny40IDY1Ljk1IDM4NS4yIDcyLjQ3IDM5MS43Qzc4Ljk5IDM5OC4yIDg2Ljg1IDQwMS41IDk2LjA1IDQwMS41SDQxNi40QzQyNS42IDQwMS41IDQzMy40IDM5OC4yIDQzOS43IDM5MS43QzQ0NiAzODUuMiA0NDkuNCAzNzcuNCA0NDkuOCAzNjguMkw0NDkuOCAxNzMuOHpNMTg1LjUgMjE2LjVDMTkxLjggMjIyLjggMTk1LjIgMjMwLjYgMTk1LjYgMjM5LjdWMjczQzE5NS4yIDI4Mi4yIDE5MS45IDI4OS45IDE4NS44IDI5Ni4yQzE3OS42IDMwMi41IDE3MS44IDMwNS43IDE2Mi4yIDMwNS43QzE1Mi42IDMwNS43IDE0NC43IDMwMi41IDEzOC42IDI5Ni4yQzEzMi41IDI4OS45IDEyOS4yIDI4Mi4yIDEyOC44IDI3M1YyMzkuN0MxMjkuMiAyMzAuNiAxMzIuNiAyMjIuOCAxMzguOSAyMTYuNUMxNDUuMiAyMTAuMiAxNTIuMSAyMDYuOSAxNjIuMiAyMDYuNUMxNzEuNCAyMDYuOSAxNzkuMiAyMTAuMiAxODUuNSAyMTYuNUgxODUuNXpNMzc3IDIxNi41QzM4My4zIDIyMi44IDM4Ni43IDIzMC42IDM4Ny4xIDIzOS43VjI3M0MzODYuNyAyODIuMiAzODMuNCAyODkuOSAzNzcuMyAyOTYuMkMzNzEuMiAzMDIuNSAzNjMuMyAzMDUuNyAzNTMuNyAzMDUuN0MzNDQuMSAzMDUuNyAzMzYuMyAzMDIuNSAzMzAuMSAyOTYuMkMzMjMuMSAyODkuOSAzMjAuNyAyODIuMiAzMjAuNCAyNzNWMjM5LjdDMzIwLjcgMjMwLjYgMzI0LjEgMjIyLjggMzMwLjQgMjE2LjVDMzM2LjcgMjEwLjIgMzQ0LjUgMjA2LjkgMzUzLjcgMjA2LjVDMzYyLjkgMjA2LjkgMzcwLjcgMjEwLjIgMzc3IDIxNi41SDM3N3oiLz48L3N2Zz4=",
    "douban": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgICAgIDxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSI1OCIgaGVpZ2h0PSI1OCIgcng9IjE0IiBmaWxsPSIjMDBBNjVBIi8+CiAgICAgIDx0ZXh0IHg9IjMyIiB5PSI0MSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLEhlbHZldGljYSxzYW5zLXNlcmlmIgogICAgICAgICAgICBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjZmZmIj7osYY8L3RleHQ+CiAgICA8L3N2Zz4=",
    "tieba": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgICAgIDxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSI1OCIgaGVpZ2h0PSI1OCIgcng9IjE0IiBmaWxsPSIjNEU2RUYyIi8+CiAgICAgIDx0ZXh0IHg9IjMyIiB5PSI0MSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLEhlbHZldGljYSxzYW5zLXNlcmlmIgogICAgICAgICAgICBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjZmZmIj7otLQ8L3RleHQ+CiAgICA8L3N2Zz4=",
    "toutiao": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgICAgIDxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSI1OCIgaGVpZ2h0PSI1OCIgcng9IjE0IiBmaWxsPSIjRjA0MTQyIi8+CiAgICAgIDx0ZXh0IHg9IjMyIiB5PSI0MSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLEhlbHZldGljYSxzYW5zLXNlcmlmIgogICAgICAgICAgICBmb250LXNpemU9IjI2IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjZmZmIj7lpLQ8L3RleHQ+CiAgICA8L3N2Zz4=",
    "youtube": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjRkYwMDMzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NzYgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTU0OS42NTUgMTI0LjA4M2MtNi4yODEtMjMuNjUtMjQuNzg3LTQyLjI3Ni00OC4yODQtNDguNTk3QzQ1OC43ODEgNjQgMjg4IDY0IDI4OCA2NFMxMTcuMjIgNjQgNzQuNjI5IDc1LjQ4NmMtMjMuNDk3IDYuMzIyLTQyLjAwMyAyNC45NDctNDguMjg0IDQ4LjU5Ny0xMS40MTIgNDIuODY3LTExLjQxMiAxMzIuMzA1LTExLjQxMiAxMzIuMzA1czAgODkuNDM4IDExLjQxMiAxMzIuMzA1YzYuMjgxIDIzLjY1IDI0Ljc4NyA0MS41IDQ4LjI4NCA0Ny44MjFDMTE3LjIyIDQ0OCAyODggNDQ4IDI4OCA0NDhzMTcwLjc4IDAgMjEzLjM3MS0xMS40ODZjMjMuNDk3LTYuMzIxIDQyLjAwMy0yNC4xNzEgNDguMjg0LTQ3LjgyMSAxMS40MTItNDIuODY3IDExLjQxMi0xMzIuMzA1IDExLjQxMi0xMzIuMzA1czAtODkuNDM4LTExLjQxMi0xMzIuMzA1em0tMzE3LjUxIDIxMy41MDhWMTc1LjE4NWwxNDIuNzM5IDgxLjIwNS0xNDIuNzM5IDgxLjIwMXoiLz48L3N2Zz4=",
    "x": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTExMTExIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTM4OS4yIDQ4aDcwLjZMMzA1LjYgMjI0LjIgNDg3IDQ2NEgzNDVMMjMzLjcgMzE4LjYgMTA2LjUgNDY0SDM1LjhMMjAwLjcgMjc1LjUgMjYuOCA0OEgxNzIuNEwyNzIuOSAxODAuOSAzODkuMiA0OHpNMzY0LjQgNDIxLjhoMzkuMUwxNTEuMSA4OGgtNDJMMzY0LjQgNDIxLjh6Ii8+PC9zdmc+",
    "reddit": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjRkY0NTAwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTM3MyAxMzguNmMtMjUuMiAwLTQ2LjMtMTcuNS01MS45LTQxbDAgMGMtMzAuNiA0LjMtNTQuMiAzMC43LTU0LjIgNjIuNGwwIC4yYzQ3LjQgMS44IDkwLjYgMTUuMSAxMjQuOSAzNi4zYzEyLjYtOS43IDI4LjQtMTUuNSA0NS41LTE1LjVjNDEuMyAwIDc0LjcgMzMuNCA3NC43IDc0LjdjMCAyOS44LTE3LjQgNTUuNS00Mi43IDY3LjVjLTIuNCA4Ni44LTk3IDE1Ni42LTIxMy4yIDE1Ni42UzQ1LjUgNDEwLjEgNDMgMzIzLjRDMTcuNiAzMTEuNSAwIDI4NS43IDAgMjU1LjdjMC00MS4zIDMzLjQtNzQuNyA3NC43LTc0LjdjMTcuMiAwIDMzIDUuOCA0NS43IDE1LjZjMzQtMjEuMSA3Ni44LTM0LjQgMTIzLjctMzYuNGwwLS4zYzAtNDQuMyAzMy43LTgwLjkgNzYuOC04NS41QzMyNS44IDUwLjIgMzQ3LjIgMzIgMzczIDMyYzI5LjQgMCA1My4zIDIzLjkgNTMuMyA1My4zcy0yMy45IDUzLjMtNTMuMyA1My4zek0xNTcuNSAyNTUuM2MtMjAuOSAwLTM4LjkgMjAuOC00MC4yIDQ3LjlzMTcuMSAzOC4xIDM4IDM4LjFzMzYuNi05LjggMzcuOC0zNi45cy0xNC43LTQ5LjEtMzUuNy00OS4xek0zOTUgMzAzLjFjLTEuMi0yNy4xLTE5LjItNDcuOS00MC4yLTQ3LjlzLTM2LjkgMjItMzUuNyA0OS4xYzEuMiAyNy4xIDE2LjkgMzYuOSAzNy44IDM2LjlzMzkuMy0xMSAzOC0zOC4xem0tNjAuMSA3MC44YzEuNS0zLjYtMS03LjctNC45LTguMWMtMjMtMi4zLTQ3LjktMy42LTczLjgtMy42cy01MC44IDEuMy03My44IDMuNmMtMy45IC40LTYuNCA0LjUtNC45IDguMWMxMi45IDMwLjggNDMuMyA1Mi40IDc4LjcgNTIuNHM2NS44LTIxLjYgNzguNy01Mi40eiIvPjwvc3ZnPg==",
    "tiktok": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTExMTExIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NDggNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTQ0OCwyMDkuOTFhMjEwLjA2LDIxMC4wNiwwLDAsMS0xMjIuNzctMzkuMjVWMzQ5LjM4QTE2Mi41NSwxNjIuNTUsMCwxLDEsMTg1LDE4OC4zMVYyNzguMmE3NC42Miw3NC42MiwwLDEsMCw1Mi4yMyw3MS4xOFYwbDg4LDBhMTIxLjE4LDEyMS4xOCwwLDAsMCwxLjg2LDIyLjE3aDBBMTIyLjE4LDEyMi4xOCwwLDAsMCwzODEsMTAyLjM5YTEyMS40MywxMjEuNDMsMCwwLDAsNjcsMjAuMTRaIi8+PC9zdmc+",
    "instagram": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjQzEzNTg0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NDggNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTIyNC4xIDE0MWMtNjMuNiAwLTExNC45IDUxLjMtMTE0LjkgMTE0LjlzNTEuMyAxMTQuOSAxMTQuOSAxMTQuOVMzMzkgMzE5LjUgMzM5IDI1NS45IDI4Ny43IDE0MSAyMjQuMSAxNDF6bTAgMTg5LjZjLTQxLjEgMC03NC43LTMzLjUtNzQuNy03NC43czMzLjUtNzQuNyA3NC43LTc0LjcgNzQuNyAzMy41IDc0LjcgNzQuNy0zMy42IDc0LjctNzQuNyA3NC43em0xNDYuNC0xOTQuM2MwIDE0LjktMTIgMjYuOC0yNi44IDI2LjgtMTQuOSAwLTI2LjgtMTItMjYuOC0yNi44czEyLTI2LjggMjYuOC0yNi44IDI2LjggMTIgMjYuOCAyNi44em03Ni4xIDI3LjJjLTEuNy0zNS45LTkuOS02Ny43LTM2LjItOTMuOS0yNi4yLTI2LjItNTgtMzQuNC05My45LTM2LjItMzctMi4xLTE0Ny45LTIuMS0xODQuOSAwLTM1LjggMS43LTY3LjYgOS45LTkzLjkgMzYuMXMtMzQuNCA1OC0zNi4yIDkzLjljLTIuMSAzNy0yLjEgMTQ3LjkgMCAxODQuOSAxLjcgMzUuOSA5LjkgNjcuNyAzNi4yIDkzLjlzNTggMzQuNCA5My45IDM2LjJjMzcgMi4xIDE0Ny45IDIuMSAxODQuOSAwIDM1LjktMS43IDY3LjctOS45IDkzLjktMzYuMiAyNi4yLTI2LjIgMzQuNC01OCAzNi4yLTkzLjkgMi4xLTM3IDIuMS0xNDcuOCAwLTE4NC44ek0zOTguOCAzODhjLTcuOCAxOS42LTIyLjkgMzQuNy00Mi42IDQyLjYtMjkuNSAxMS43LTk5LjUgOS0xMzIuMSA5cy0xMDIuNyAyLjYtMTMyLjEtOWMtMTkuNi03LjgtMzQuNy0yMi45LTQyLjYtNDIuNi0xMS43LTI5LjUtOS05OS41LTktMTMyLjFzLTIuNi0xMDIuNyA5LTEzMi4xYzcuOC0xOS42IDIyLjktMzQuNyA0Mi42LTQyLjYgMjkuNS0xMS43IDk5LjUtOSAxMzIuMS05czEwMi43LTIuNiAxMzIuMSA5YzE5LjYgNy44IDM0LjcgMjIuOSA0Mi42IDQyLjYgMTEuNyAyOS41IDkgOTkuNSA5IDEzMi4xczIuNyAxMDIuNy05IDEzMi4xeiIvPjwvc3ZnPg==",
    "threads": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTExMTExIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NDggNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTMzMS41IDIzNS43YzIuMiAuOSA0LjIgMS45IDYuMyAyLjhjMjkuMiAxNC4xIDUwLjYgMzUuMiA2MS44IDYxLjRjMTUuNyAzNi41IDE3LjIgOTUuOC0zMC4zIDE0My4yYy0zNi4yIDM2LjItODAuMyA1Mi41LTE0Mi42IDUzaC0uM2MtNzAuMi0uNS0xMjQuMS0yNC4xLTE2MC40LTcwLjJjLTMyLjMtNDEtNDguOS05OC4xLTQ5LjUtMTY5LjZWMjU2di0uMkMxNyAxODQuMyAzMy42IDEyNy4yIDY1LjkgODYuMkMxMDIuMiA0MC4xIDE1Ni4yIDE2LjUgMjI2LjQgMTZoLjNjNzAuMyAuNSAxMjQuOSAyNCAxNjIuMyA2OS45YzE4LjQgMjIuNyAzMiA1MCA0MC42IDgxLjdsLTQwLjQgMTAuOGMtNy4xLTI1LjgtMTcuOC00Ny44LTMyLjItNjUuNGMtMjkuMi0zNS44LTczLTU0LjItMTMwLjUtNTQuNmMtNTcgLjUtMTAwLjEgMTguOC0xMjguMiA1NC40QzcyLjEgMTQ2LjEgNTguNSAxOTQuMyA1OCAyNTZjLjUgNjEuNyAxNC4xIDEwOS45IDQwLjMgMTQzLjNjMjggMzUuNiA3MS4yIDUzLjkgMTI4LjIgNTQuNGM1MS40LS40IDg1LjQtMTIuNiAxMTMuNy00MC45YzMyLjMtMzIuMiAzMS43LTcxLjggMjEuNC05NS45Yy02LjEtMTQuMi0xNy4xLTI2LTMxLjktMzQuOWMtMy43IDI2LjktMTEuOCA0OC4zLTI0LjcgNjQuOGMtMTcuMSAyMS44LTQxLjQgMzMuNi03Mi43IDM1LjNjLTIzLjYgMS4zLTQ2LjMtNC40LTYzLjktMTZjLTIwLjgtMTMuOC0zMy0zNC44LTM0LjMtNTkuM2MtMi41LTQ4LjMgMzUuNy04MyA5NS4yLTg2LjRjMjEuMS0xLjIgNDAuOS0uMyA1OS4yIDIuOGMtMi40LTE0LjgtNy4zLTI2LjYtMTQuNi0zNS4yYy0xMC0xMS43LTI1LjYtMTcuNy00Ni4yLTE3LjhIMjI3Yy0xNi42IDAtMzkgNC42LTUzLjMgMjYuM2wtMzQuNC0yMy42YzE5LjItMjkuMSA1MC4zLTQ1LjEgODcuOC00NS4xaC44YzYyLjYgLjQgOTkuOSAzOS41IDEwMy43IDEwNy43bC0uMiAuMnptLTE1NiA2OC44YzEuMyAyNS4xIDI4LjQgMzYuOCA1NC42IDM1LjNjMjUuNi0xLjQgNTQuNi0xMS40IDU5LjUtNzMuMmMtMTMuMi0yLjktMjcuOC00LjQtNDMuNC00LjRjLTQuOCAwLTkuNiAuMS0xNC40IC40Yy00Mi45IDIuNC01Ny4yIDIzLjItNTYuMiA0MS44bC0uMSAuMXoiLz48L3N2Zz4=",
    "facebook": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTg3N0YyIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTUxMiAyNTZDNTEyIDExNC42IDM5Ny40IDAgMjU2IDBTMCAxMTQuNiAwIDI1NkMwIDM3NiA4Mi43IDQ3Ni44IDE5NC4yIDUwNC41VjMzNC4ySDE0MS40VjI1Nmg1Mi44VjIyMi4zYzAtODcuMSAzOS40LTEyNy41IDEyNS0xMjcuNWMxNi4yIDAgNDQuMiAzLjIgNTUuNyA2LjRWMTcyYy02LS42LTE2LjUtMS0yOS42LTFjLTQyIDAtNTguMiAxNS45LTU4LjIgNTcuMlYyNTZoODMuNmwtMTQuNCA3OC4ySDI4N1Y1MTAuMUM0MTMuOCA0OTQuOCA1MTIgMzg2LjkgNTEyIDI1NmgweiIvPjwvc3ZnPg==",
    "pinterest": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjRTYwMDIzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OTYgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTQ5NiAyNTZjMCAxMzctMTExIDI0OC0yNDggMjQ4LTI1LjYgMC01MC4yLTMuOS03My40LTExLjEgMTAuMS0xNi41IDI1LjItNDMuNSAzMC44LTY1IDMtMTEuNiAxNS40LTU5IDE1LjQtNTkgOC4xIDE1LjQgMzEuNyAyOC41IDU2LjggMjguNSA3NC44IDAgMTI4LjctNjguOCAxMjguNy0xNTQuMyAwLTgxLjktNjYuOS0xNDMuMi0xNTIuOS0xNDMuMi0xMDcgMC0xNjMuOSA3MS44LTE2My45IDE1MC4xIDAgMzYuNCAxOS40IDgxLjcgNTAuMyA5Ni4xIDQuNyAyLjIgNy4yIDEuMiA4LjMtMy4zLjgtMy40IDUtMjAuMyA2LjktMjguMS42LTIuNS4zLTQuNy0xLjctNy4xLTEwLjEtMTIuNS0xOC4zLTM1LjMtMTguMy01Ni42IDAtNTQuNyA0MS40LTEwNy42IDExMi0xMDcuNiA2MC45IDAgMTAzLjYgNDEuNSAxMDMuNiAxMDAuOSAwIDY3LjEtMzMuOSAxMTMuNi03OCAxMTMuNi0yNC4zIDAtNDIuNi0yMC4xLTM2LjctNDQuOCA3LTI5LjUgMjAuNS02MS4zIDIwLjUtODIuNiAwLTE5LTEwLjItMzQuOS0zMS40LTM0LjktMjQuOSAwLTQ0LjkgMjUuNy00NC45IDYwLjIgMCAyMiA3LjQgMzYuOCA3LjQgMzYuOHMtMjQuNSAxMDMuOC0yOSAxMjMuMmMtNSAyMS40LTMgNTEuNi0uOSA3MS4yQzY1LjQgNDUwLjkgMCAzNjEuMSAwIDI1NiAwIDExOSAxMTEgOCAyNDggOHMyNDggMTExIDI0OCAyNDh6Ii8+PC9zdmc+",
    "twitch": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjOTE0NkZGIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTM5MS4xNywxMDMuNDdIMzUyLjU0djEwOS43aDM4LjYzWk0yODUsMTAzSDI0Ni4zN1YyMTIuNzVIMjg1Wk0xMjAuODMsMCwyNC4zMSw5MS40MlY0MjAuNThIMTQwLjE0VjUxMmw5Ni41My05MS40Mmg3Ny4yNUw0ODcuNjksMjU2VjBaTTQ0OS4wNywyMzcuNzVsLTc3LjIyLDczLjEySDI5NC42MWwtNjcuNiw2NHYtNjRIMTQwLjE0VjM2LjU4SDQ0OS4wN1oiLz48L3N2Zz4="
};

  const themes = {
    douyin:      {bg:'#0f1012', surface:'#191a1d', text:'#f4f4f5', secondary:'#a5a6aa', quiet:'#67696e', line:'#34363b', accent:'#fe2c55', focus:'rgba(254,44,85,.18)', overlay:'rgba(25,26,29,.78)'},
    xiaohongshu: {bg:'#ffffff', surface:'#ffffff', text:'#202124', secondary:'#6f7075', quiet:'#a5a6aa', line:'#e4e4e6', accent:'#ff2442', focus:'rgba(255,36,66,.13)', overlay:'rgba(255,255,255,.78)'},
    weibo:       {bg:'#f2f2f5', surface:'#ffffff', text:'#202124', secondary:'#6f7075', quiet:'#a5a6aa', line:'#dedee3', accent:'#ff8200', focus:'rgba(255,130,0,.14)', overlay:'rgba(255,255,255,.74)'},
    zhihu:       {bg:'#f6f8fb', surface:'#ffffff', text:'#1d1d1f', secondary:'#68707a', quiet:'#a0a6ad', line:'#d8dee5', accent:'#1677ff', focus:'rgba(22,119,255,.14)', overlay:'rgba(255,255,255,.74)'},
    bili:        {bg:'#ffffff', surface:'#ffffff', text:'#1d1d1f', secondary:'#66727a', quiet:'#9ca6ac', line:'#e2e5e7', accent:'#00aeec', focus:'rgba(0,174,236,.15)', overlay:'rgba(255,255,255,.76)'},
    douban:      {bg:'#f3f7f3', surface:'#ffffff', text:'#1f2822', secondary:'#68716b', quiet:'#a1aaa4', line:'#d8e0da', accent:'#007722', focus:'rgba(0,119,34,.14)', overlay:'rgba(255,255,255,.74)'},
    tieba:       {bg:'#f5f7fb', surface:'#ffffff', text:'#202124', secondary:'#69707b', quiet:'#a1a7b0', line:'#d9dee7', accent:'#4e6ef2', focus:'rgba(78,110,242,.14)', overlay:'rgba(255,255,255,.74)'},
    toutiao:     {bg:'#ffffff', surface:'#ffffff', text:'#202124', secondary:'#707075', quiet:'#a7a7ac', line:'#e2e2e4', accent:'#f04142', focus:'rgba(240,65,66,.13)', overlay:'rgba(255,255,255,.78)'},
    youtube:     {bg:'#ffffff', surface:'#ffffff', text:'#0f0f0f', secondary:'#606060', quiet:'#909090', line:'#e5e5e5', accent:'#ff0033', focus:'rgba(255,0,51,.13)', overlay:'rgba(255,255,255,.78)'},
    x:           {bg:'#ffffff', surface:'#ffffff', text:'#0f1419', secondary:'#536471', quiet:'#8b98a5', line:'#eff3f4', accent:'#1d9bf0', focus:'rgba(29,155,240,.15)', overlay:'rgba(255,255,255,.78)'},
    reddit:      {bg:'#ffffff', surface:'#ffffff', text:'#1a1a1b', secondary:'#6a6c6e', quiet:'#a1a3a5', line:'#e2e4e6', accent:'#ff4500', focus:'rgba(255,69,0,.14)', overlay:'rgba(255,255,255,.78)'},
    tiktok:      {bg:'#101010', surface:'#191919', text:'#ffffff', secondary:'#a7a7a7', quiet:'#666666', line:'#353535', accent:'#25f4ee', focus:'rgba(37,244,238,.15)', overlay:'rgba(25,25,25,.80)'},
    instagram:   {bg:'#ffffff', surface:'#ffffff', text:'#1d1d1f', secondary:'#737378', quiet:'#aaaaaf', line:'#e2e2e4', accent:'#c13584', focus:'rgba(193,53,132,.13)', overlay:'rgba(255,255,255,.78)'},
    threads:     {bg:'#ffffff', surface:'#ffffff', text:'#111111', secondary:'#696969', quiet:'#a3a3a3', line:'#e2e2e2', accent:'#111111', focus:'rgba(0,0,0,.10)', overlay:'rgba(255,255,255,.78)'},
    facebook:    {bg:'#f0f2f5', surface:'#ffffff', text:'#1c1e21', secondary:'#65676b', quiet:'#a4a6aa', line:'#d9dde3', accent:'#1877f2', focus:'rgba(24,119,242,.14)', overlay:'rgba(255,255,255,.74)'},
    pinterest:   {bg:'#ffffff', surface:'#ffffff', text:'#111111', secondary:'#6d6d6d', quiet:'#aaaaaa', line:'#e2e2e2', accent:'#e60023', focus:'rgba(230,0,35,.13)', overlay:'rgba(255,255,255,.78)'},
    twitch:      {bg:'#f6f3fb', surface:'#ffffff', text:'#201c28', secondary:'#6d6578', quiet:'#aaa4b2', line:'#ddd7e6', accent:'#9146ff', focus:'rgba(145,70,255,.14)', overlay:'rgba(255,255,255,.74)'}
  };

  const neutralTheme = {bg:'#f3f6f4', surface:'#ffffff', text:'#1d1d1f', secondary:'#6e6e73', quiet:'#a4a4aa', line:'#d5d6d8', accent:'#0071e3', focus:'rgba(0,113,227,.14)', overlay:'rgba(255,255,255,.72)'};

  const luminance = (hex) => {
    let h = String(hex || '').replace('#','');
    if (h.length === 3) h = [...h].map(x => x + x).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return 1;
    const rgb = [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255)
      .map(v => v <= .03928 ? v/12.92 : Math.pow((v+.055)/1.055,2.4));
    return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
  };

  const customTheme = (bg) => {
    const dark = luminance(bg) < .22;
    return dark ? {
      bg, surface:'#1d1f20', text:'#f2f2f3', secondary:'#aaaab0', quiet:'#6f7075',
      line:'#3c3f42', accent:'#0a84ff', focus:'rgba(10,132,255,.20)', overlay:'rgba(29,31,32,.80)'
    } : {
      bg, surface:'#ffffff', text:'#1d1d1f', secondary:'#6e6e73', quiet:'#a4a4aa',
      line:'#d5d6d8', accent:'#0071e3', focus:'rgba(0,113,227,.14)', overlay:'rgba(255,255,255,.72)'
    };
  };

  const cssColorToHex = (value) => {
    if (!value || value === 'transparent') return null;
    const v = String(value).trim();
    if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
    const m = v.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i);
    if (!m) return null;
    if (m[4] !== undefined && Number(m[4]) < .08) return null;
    const rgb = [1,2,3].map(i => Math.max(0, Math.min(255, Math.round(Number(m[i])))));
    return '#' + rgb.map(n => n.toString(16).padStart(2,'0')).join('');
  };

  const samplePageBackground = (fallback) => {
    // 不读取 html：html 上已经挂了 SouBa 的预遮罩，会污染检测。
    const candidates = [
      document.body,
      document.querySelector('#react-root'),
      document.querySelector('#root'),
      document.querySelector('#app'),
      document.querySelector('#__next'),
      document.querySelector('[role="main"]'),
      document.querySelector('main')
    ].filter(Boolean);

    for (const el of candidates) {
      try {
        const bg = cssColorToHex(getComputedStyle(el).backgroundColor);
        if (bg) return bg;
      } catch (_) {}
    }
    return fallback;
  };

  const siteThemeFromBackground = (bg, fallback) => {
    const dark = luminance(bg) < .22;
    let accent = fallback.accent || '#0071e3';
    // Threads 等黑色品牌强调色在暗背景上自动反白。
    if (dark && luminance(accent) < .12) accent = '#f2f2f3';

    return dark ? {
      ...fallback,
      bg,
      surface:'#17191c',
      text:'#f2f2f3',
      secondary:'#a8a8ae',
      quiet:'#6f7075',
      line:'#34373a',
      accent,
      focus:`color-mix(in srgb, ${accent} 22%, transparent)`,
      overlay:'rgba(23,25,28,.82)'
    } : {
      ...fallback,
      bg,
      surface:'#ffffff',
      text:'#1d1d1f',
      secondary:'#6e6e73',
      quiet:'#a4a4aa',
      line:'#dedfe2',
      accent,
      focus:`color-mix(in srgb, ${accent} 16%, transparent)`,
      overlay:'rgba(255,255,255,.78)'
    };
  };

  const el = (tag, props = {}, children = []) => {
    const node = document.createElement(tag);

    for (const [key, value] of Object.entries(props)) {
      if (value == null) continue;

      if (key === 'className') {
        node.className = value;
      } else if (key === 'text') {
        node.textContent = value;
      } else if (key === 'htmlFor') {
        node.htmlFor = value;
      } else {
        node.setAttribute(key, String(value));
      }
    }

    for (const child of children.flat()) {
      if (child == null) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }

    return node;
  };

  const svgEl = (tag, attrs = {}) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  };

  function consume(e) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
  }

  function mount(session) {
    const fallback = themes[site.key] || neutralTheme;
    let appearanceMode = GM_getValue('appearanceMode', 'site');
    let customBg = GM_getValue('customBg', '#f3f6f4');
    if (!/^#[0-9a-f]{6}$/i.test(customBg)) customBg = '#f3f6f4';
    if (appearanceMode!=='custom') appearanceMode = 'site';
    const earlyBg = appearanceMode === 'custom' ? customBg : fallback.bg;
    const earlyStyle = el('style', {id:'souba-early-style'});
    earlyStyle.textContent = `
      html.souba-preveil {background:${earlyBg}!important}
      html.souba-preveil::before {
        content:"";position:fixed;inset:0;z-index:2147483646;
        background:${earlyBg};pointer-events:auto;
      }
    `;

    const hostNode = el('div',{id:'souba-buffer'});
    const root = hostNode.attachShadow({mode:'open'});
    const box = el('dialog',{id:'souba-panel','aria-label':'先搜，再刷。',lang:'zh-CN'});
    const listeners = new AbortController();
    const capture = {capture:true, signal:listeners.signal};
    const mediaProto = window.HTMLMediaElement?.prototype;
    const originalPlay = mediaProto?.play;
    let userEnteredFeed = false;
    let closed = false;
    let installed = false;
    let startupWatchdog;
    let observer;
    let cancelSearch;
    const paused = new Set();

    function pause(m) {
      if (closed || !m?.pause) return;
      try {
        if (!m.paused || m.autoplay) paused.add(m);
        if (!m.paused) m.pause();
      } catch (_) {}
    }
    function guardedPlay(...args) {
      if (closed) return originalPlay.apply(this, args);
      paused.add(this);
      pause(this);
      return Promise.resolve();
    }
    function scan(node) {
      if (node.nodeType !== 1 || node === hostNode) return;
      if (node.matches('video,audio')) pause(node);
      node.querySelectorAll('video,audio').forEach(pause);
    }
    let raising = false;
    let queued = false;
    let interactions = 0;
    let intervalStart = 0;
    const nativeDialog = typeof box.showModal==='function';

    function showBuffer() {
      if (raising || closed) return;
      raising = true;
      try {
        if (!hostNode.isConnected) document.documentElement.appendChild(hostNode);
        if (nativeDialog) {
          // 只重新置顶自己的窗口，既不关闭也不修改网站的弹窗。
          if (box.open) box.close();
          box.showModal();
        } else {
          box.setAttribute('open','');
        }
        if (!userEnteredFeed) root.querySelector('#souba-search')?.focus({preventScroll:true});
      } finally { raising = false; }
    }

    function checkLayer() {
      if (!installed || closed || raising || queued) return;
      queued = true;
      queueMicrotask(()=>{
        queued = false;
        if (closed || !document.documentElement) return;
        try {
          const hidden = !hostNode.isConnected || !box.open || hostNode.hasAttribute('hidden');
          const outside = document.activeElement!==hostNode;
          const covered = document.elementFromPoint(innerWidth/2,innerHeight/2)!==hostNode;
          if (!hidden && !covered && !outside) return;
          if (!hidden && !covered) {
            if (!userEnteredFeed) root.querySelector('#souba-search')?.focus({preventScroll:true});
            if (document.activeElement===hostNode || !document.hasFocus()) return;
          }
          if (!hidden && !innerWidth) return;
          // 极端情况下网站不断删节点，停止双方反复重建，保留原站操作能力。
          const now = performance.now();
          if (now-intervalStart>1000) { intervalStart=now; interactions=0; }
          if (++interactions>12) throw new Error('Repeated overlay conflicts');
          hostNode.removeAttribute('hidden');
          showBuffer();
        } catch (err) { failOpen(err); }
      });
    }
    function foreignLayer(e) {
      if (!e.composedPath().includes(hostNode)) checkLayer();
    }
    for (const type of ['focusin','beforetoggle','toggle','fullscreenchange']) {
      document.addEventListener(type,foreignLayer,capture);
    }
    window.addEventListener('pageshow',checkLayer,capture);
    box.addEventListener('cancel',e=>{
      e.preventDefault();
      if (!session.searching) dispose(true);
    },capture);
    box.addEventListener('close',()=>{ if (!box.open) checkLayer(); },capture);

    function releaseVeil() {
      document.documentElement.classList.remove('souba-preveil');
      earlyStyle.remove();
    }
    function dispose(entered = false) {
      if (closed) return;
      closed = userEnteredFeed = true;
      clearTimeout(startupWatchdog);
      try { cancelSearch?.(); } catch (_) {}
      observer?.disconnect();
      listeners.abort();
      if (mediaProto && mediaProto.play === guardedPlay) {
        try { mediaProto.play = originalPlay; } catch (_) {}
      }
      releaseVeil();
      delete document.documentElement.dataset.soubaActive;
      session.end(entered);
      const challenge = verificationPage() || isAuthHop(location.pathname);
      const siteDialog = document.querySelector('dialog[open]');
      if (entered && challenge) allowAuthReturn();
      // 关闭后立刻归还焦点与点击，由网站自己完成登录或验证。
      if (box.open && nativeDialog) box.close();
      hostNode.remove();
      if (siteDialog?.matches(':modal') && !siteDialog.contains(document.activeElement)) {
        const target = siteDialog.querySelector('[autofocus],input:not([disabled]),button:not([disabled])');
        (target || siteDialog).focus({preventScroll:true});
      }
      if (entered && !challenge && !siteDialog) {
        // 仅恢复原先试图播放、仍在当前视口的第一条，保留宿主的音量和静音状态。
        const visible = [...paused].filter(m => {
          if (!m.isConnected || m.tagName !== 'VIDEO') return false;
          const r = m.getBoundingClientRect();
          return r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0 && r.width && r.height;
        });
        const active = visible.find(m => {
          const r = m.getBoundingClientRect();
          return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2;
        }) || visible[0];
        try { if (active?.paused) active.play()?.catch(()=>{}); } catch (_) {}
      }
      paused.clear();
    }
    session.dispose = dispose;
    function failOpen(error) {
      dispose(true);
      console.error('[SearchFirst] 初始化失败，已放行原页面。', error);
    }

    function maintain(changes) {
      if (closed) return;
      try {
        if (!installed && document.body) {
          installed = true;
          install();
          if (!hostNode.isConnected || getComputedStyle(box).display!=='grid') throw new Error('UI unavailable');
          clearTimeout(startupWatchdog);
          // 挂载已完成，至少到下一帧才撤下首屏保护。
          requestAnimationFrame(()=>{ if (!closed) releaseVeil(); });
        }
        if (installed && (!hostNode.isConnected || !box.open)) checkLayer();
        for (const change of changes) {
          if (change.type==='attributes') {
            if (change.target===hostNode || change.target.localName==='dialog') checkLayer();
          } else change.addedNodes.forEach(scan);
        }
      } catch (err) { failOpen(err); }
    }
    try {
      document.documentElement.dataset.soubaActive = '1';
      (document.head || document.documentElement).appendChild(earlyStyle);
      document.documentElement.classList.add('souba-preveil');
      startupWatchdog = setTimeout(() => failOpen(new Error('Startup timeout')), 5000);
      // 原生自动播放和隔离环境下的 play() 也会触发捕获阶段的媒体事件。
      for (const name of ['play', 'playing']) {
        window.addEventListener(name, e => pause(e.target), capture);
      }
      if (originalPlay) {
        try { mediaProto.play = guardedPlay; } catch (_) {}
      }
      observer = new MutationObserver(maintain);
      observer.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']});
      scan(document.documentElement);
      maintain([]);
    } catch (err) { failOpen(err); }

    function install() {
      const style = el('style', {id:'souba-style', text:`
        :host {
          all:initial!important;position:fixed!important;inset:0!important;display:block!important;
          width:100%!important;height:100%!important;z-index:2147483647!important;
          max-width:none!important;max-height:none!important;overflow:hidden!important;
          margin:0!important;padding:0!important;border:none!important;pointer-events:auto!important;
          background:transparent!important;opacity:1!important;visibility:visible!important;
        }
        :host {pointer-events:none!important}
        #souba-panel {
          position:fixed;inset:0;margin:0;border:0;padding:0;
          width:100%;height:100%;max-width:none;max-height:none;
          z-index:2147483647;pointer-events:auto;overscroll-behavior:contain;
          overflow:auto;font-size:16px;line-height:normal;text-align:left;direction:ltr;
        }
        #souba-panel::backdrop {background:var(--bg,transparent)}
        #souba-enter {cursor:pointer;font:inherit;padding-block:0}
        #souba-panel *,#souba-panel *:before,#souba-panel *:after {box-sizing:border-box}
        #souba-panel{
          --bg:#f3f6f4;--surface:#fff;--text:#1d1d1f;--secondary:#6e6e73;
          --quiet:#a4a4aa;--line:#d5d6d8;--accent:#0071e3;
          --focus:rgba(0,113,227,.14);--overlay:rgba(255,255,255,.72);
          background:var(--bg);color:var(--text);
          font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","PingFang SC","Helvetica Neue",Arial,sans-serif;
          -webkit-font-smoothing:antialiased;
          transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s ease;
          display:grid;grid-template-rows:1fr auto;
        }
        #souba-panel.souba-leave{transform:translateY(-100%);opacity:.98;pointer-events:none}
        #souba-panel.souba-theme-animate{transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s ease,background-color .18s ease,color .18s ease}
#souba-panel{
 --base:color-mix(in srgb,var(--bg) 63%,#edf1f6);
 --ink:#192938;--dim:#526173;--rim:#fffffff2;--glint:#ffffffa6;--milk:#ffffff5e;
 --shade:color-mix(in srgb,var(--a) 15%,#14273e);
 --tint:color-mix(in srgb,var(--a) 23%,transparent);
 --tint2:color-mix(in srgb,var(--b) 17%,transparent);
 --sun:#ffffff93;--edge:#ffffffb3;--key:#ffffff69;--keyEdge:#fff;--focusInk:var(--action);
 color:var(--ink);isolation:isolate;background:var(--base);grid-template-rows:1fr;
}
#souba-panel[data-theme-dark="1"]{
 color-scheme:dark;--base:color-mix(in srgb,var(--bg) 58%,#10141c);
 --ink:#f2f5fb;--dim:#bfcad5;--rim:#ffffff4a;--glint:#ffffff25;--milk:#ffffff0a;
 --shade:#000;--sun:#ffffff07;--edge:#ffffff19;--key:#ffffff12;--keyEdge:#ffffff3d;
 --tint:color-mix(in srgb,var(--a) 20%,transparent);--tint2:color-mix(in srgb,var(--b) 16%,transparent);
 --focusInk:color-mix(in srgb,var(--a) 34%,white)
}
#souba-panel[data-custom="true"]{--base:var(--bg);--tint:transparent;--tint2:transparent;--ink:var(--text);--dim:color-mix(in srgb,var(--ink) 84%,var(--bg))}
#souba-main{position:relative;isolation:isolate;overflow:hidden;min-width:0;display:flex;justify-content:center;align-items:center;padding:70px 22px;
 background:radial-gradient(ellipse 74% 83% at 94% 7%,var(--tint),transparent 95%),radial-gradient(ellipse 70% 78% at 2% 93%,var(--tint2),transparent 93%)}
#souba-main:before,#souba-main:after{content:"";position:absolute;z-index:-1;pointer-events:none}
#souba-main:before{left:-27%;top:51%;width:158%;height:109%;border-radius:50%;transform:rotate(-13deg);
 background:linear-gradient(172deg,var(--sun),transparent 27%),radial-gradient(ellipse 38% 52% at 65% 36%,var(--tint),transparent);
 border-top:2px solid var(--edge);box-shadow:0 -18px 78px var(--sun),inset 0 12px 52px var(--sun);filter:blur(4px)}
#souba-main:after{inset:0;background:radial-gradient(ellipse 48% 33% at 50% 48%,var(--sun),transparent 95%);opacity:.46}
#souba-content{width:min(644px,100%);min-width:0;transform:translateY(-3vh)}
#souba-title{display:none}
[data-layout="1"] #souba-title{display:flex;justify-content:center;align-items:center;margin:0 0 29px;font-size:clamp(22px,4.1vw,41px);line-height:1.3;font-weight:600;letter-spacing:-.025em;gap:12px}
#souba-site{display:flex;align-items:center;gap:10px;white-space:nowrap;font:600 17px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",Arial,sans-serif;letter-spacing:-.025em;flex:none}
#souba-site img{width:27px;height:27px;object-fit:contain}
/* Optical alignment against the painted CJK text, scoped to the field.
   The title uses different font metrics and keeps its own alignment. */
#souba-search-wrap #souba-current-logo[data-key="douyin"]{transform:translateY(-1.25px)}
@media(max-width:680px){
 #souba-search-wrap #souba-current-logo[data-key="douyin"]{transform:translateY(-.75px)}
 #souba-search-wrap:has([data-key="douyin"]) #souba-search{padding-top:2px}
 #souba-search-wrap:has([data-key="douyin"]) #souba-enter svg{transform:translateY(-.5px)}
}
#souba-title #souba-site img{width:42px;height:42px}
[data-theme-dark="1"] #souba-site img:is([data-key=x],[data-key=threads]){filter:invert(1)}
[data-layout="2"] #souba-site:after{content:"";height:22px;width:1px;background:linear-gradient(transparent,color-mix(in srgb,var(--ink) 25%,transparent) 20% 80%,transparent);margin-left:9px}
#souba-search-icon{width:22px;height:22px;stroke:var(--dim);flex:none}
#souba-panel:not([data-layout="1"]) #souba-search-icon,#souba-panel:not([data-layout="2"]) #souba-site span,:is([data-layout="2"],[data-layout="3"]) #souba-enter span,#souba-help{display:none}
#souba-search-wrap{
 position:relative;display:flex;align-items:center;gap:18px;cursor:text;isolation:isolate;
 height:74px;border-radius:40px;padding:0 12px 0 25px;
 background:linear-gradient(170deg,var(--glint) -20%,transparent 74%),var(--milk);
 backdrop-filter:blur(23px) saturate(124%);-webkit-backdrop-filter:blur(23px) saturate(124%);
 box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 8%,transparent),0 2px 4px color-mix(in srgb,var(--shade) 6%,transparent),0 12px 29px -8px color-mix(in srgb,var(--shade) 17%,transparent),inset 0 2px 4px var(--glint),inset 0 -3px 7px var(--milk)
}
#souba-search-wrap:before,#souba-enter:before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;padding:1.5px;background:linear-gradient(155deg,var(--rim) 4%,var(--glint) 31%,transparent 53%,var(--glint) 73%,var(--rim) 98%);mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
#souba-search-wrap:focus-within{outline:1px solid color-mix(in srgb,var(--a) 19%,transparent)}
#souba-search{height:100%;border:0;outline:0;background:none;flex:1;min-width:0;padding:0;font:inherit;font-size:18px;line-height:1.4;color:var(--ink);caret-color:var(--focusInk)}
#souba-search::placeholder{color:var(--dim);opacity:.87}
#souba-panel button{font:inherit;color:inherit;cursor:pointer;border:none;background:none}
#souba-panel button:focus-visible{outline:2px solid var(--focusInk);outline-offset:3px}
#souba-panel #souba-enter{
 flex:none;position:relative;display:flex;align-items:center;justify-content:center;gap:9px;height:48px;padding:0 18px;min-width:58px;
 border-radius:25px;color:var(--focusInk);background:linear-gradient(162deg,var(--glint),transparent 80%),var(--key);
 box-shadow:inset 0 1px 1px var(--keyEdge),inset 0 -1px 2px var(--milk),0 1px 2px color-mix(in srgb,var(--shade) 13%,transparent),0 4px 10px -2px color-mix(in srgb,var(--shade) 12%,transparent);
 font-size:15px;font-weight:500
}
#souba-enter svg{width:20px;height:20px}
#souba-panel:is([data-layout="2"],[data-layout="3"]) #souba-enter{padding:0 0 1px 0}
:is([data-layout="2"],[data-layout="3"]) #souba-enter svg{width:23px;height:23px}
[data-layout="3"] #souba-search-wrap{gap:15px}
[data-layout="3"] #souba-site{cursor:text}
@media(max-width:680px){[data-layout="3"] #souba-search-wrap{gap:12px}}
#souba-panel:is([data-layout="2"],[data-layout="3"]) #souba-enter{
 width:48px;min-width:48px;height:48px;border-radius:50%;padding:0}
@media(max-width:680px){
 #souba-panel:is([data-layout="2"],[data-layout="3"]) #souba-enter{width:44px;height:44px;min-width:44px}
}
#souba-panel #souba-enter{
 --wash:color-mix(in srgb,var(--a) 10%,transparent);
 background:linear-gradient(145deg,var(--glint),transparent 70%),var(--key);
 box-shadow:inset 0 1px 1px var(--keyEdge),inset 0 -1px 2px var(--milk),0 1px 3px color-mix(in srgb,var(--shade) 10%,transparent);
}
#souba-enter:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
 background:linear-gradient(150deg,var(--glint),var(--wash) 75%);opacity:0;z-index:0}
#souba-enter svg,#souba-enter span{position:relative;z-index:1}
#souba-panel #souba-search-wrap:has(input:not(:placeholder-shown)) #souba-enter:after{opacity:.75}
@media(hover:hover){
 #souba-panel #souba-enter:hover{box-shadow:inset 0 1px 2px var(--keyEdge),inset 0 0 0 1px var(--wash),0 3px 10px -3px color-mix(in srgb,var(--shade) 22%,transparent)}
 #souba-panel #souba-enter:hover:after{opacity:1}
}
#souba-panel #souba-enter:active{transform:scale(.96)}
@keyframes sfDrift{
 from{transform:translate3d(-1.6%,-2.4%,0) rotate(-14deg)}
 to{transform:translate3d(1.6%,2.4%,0) rotate(-12deg)}
}
@media(prefers-reduced-motion:no-preference) and (forced-colors:none){
 #souba-panel[data-drift="on"] #souba-main:before{animation:sfDrift 12s ease-in-out -6s infinite alternate}
 #souba-panel[data-drift="on"] #souba-main:has(#souba-search:not(:placeholder-shown)):before,
 #souba-panel[data-drift="on"][data-pause="yes"] #souba-main:before{animation-play-state:paused}
 #souba-panel #souba-enter{transition:box-shadow .2s ease,transform .14s ease}
 #souba-enter:after{transition:opacity .18s ease}
}
#souba-panel #drift-mode{width:100%;margin-top:12px}
#souba-browse-area{display:flex;justify-content:center;margin-top:16px}
#souba-panel #souba-browse{border-radius:25px;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 15px;color:var(--dim);font-size:14px}
#souba-browse svg{width:17px;height:17px;stroke-width:2}
#hint{display:flex;align-items:center;gap:7px}
#hint kbd{font:inherit;font-size:12px;letter-spacing:.03em;padding:2px 7px;border-radius:6px;background:var(--milk);border:1px solid color-mix(in srgb,var(--dim) 21%,transparent);box-shadow:0 1px 0 color-mix(in srgb,var(--dim) 15%,transparent)}
#souba-panel:has(input#souba-search:not(:placeholder-shown)) #hint{display:none}
#souba-panel #souba-browse:hover{background:var(--milk);color:var(--ink)}
#souba-appearance{position:absolute;top:22px;right:26px;z-index:5}
#souba-panel #souba-palette{display:grid;place-items:center;color:var(--dim);width:44px;height:44px;border-radius:50%}
#souba-panel #souba-palette:hover,#souba-panel #souba-palette[aria-expanded=true]{background:var(--milk)}
#souba-popover{display:none;position:absolute;z-index:6;right:25px;top:72px;max-height:calc(100% - 82px);overflow:auto;width:min(272px,90vw);padding:18px;border:1px solid var(--rim);border-radius:22px;background:var(--surface);color:var(--text);box-shadow:0 10px 42px var(--shade);font-size:13px}
#souba-popover.open{display:block}
.souba-pop-title{font-size:14px;font-weight:600;margin:0 0 13px}
#souba-segment,#looks{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#souba-segment{border-top:1px solid var(--line);margin-top:14px;padding-top:14px}
#souba-panel #souba-popover button{border-radius:11px;height:38px;background:color-mix(in srgb,currentColor 5%,transparent)}
#souba-panel #souba-popover button:is([aria-pressed=true],.active,:hover){outline:1px solid currentColor}
#souba-swatches,#souba-custom-row{display:flex;justify-content:space-between;align-items:center;margin-top:13px}
#souba-panel #souba-popover .souba-swatch{width:34px;height:34px;border-radius:50%;background:var(--sw);border:2px solid var(--surface);box-shadow:0 0 0 1px var(--line)}
#souba-color{width:38px;height:28px}
[data-custom=false] #tints{display:none}
#looks{grid-template-columns:repeat(2,1fr)}
#souba-panel #souba-popover button:focus-visible{outline:2px solid var(--focusInk);outline-offset:2px}
@media(max-width:680px){
 #souba-appearance{top:12px;right:12px}
 #souba-main{padding:64px 17px}
 #souba-search-wrap{height:62px;padding:0 8px 0 17px;gap:12px}
 #souba-search{font-size:16px}
 #souba-site{font-size:14px;gap:6px}
 #souba-site img{width:22px;height:22px}
 [data-layout="2"] #souba-site:after{margin-left:5px}
 [data-layout="1"] #souba-title{font-size:clamp(20px,6.3vw,32px);gap:9px;margin-bottom:20px}
 #souba-title #souba-site img{width:29px;height:29px}
 #souba-panel #souba-enter{min-width:46px;height:44px;font-size:14px;padding:0 13px}
 #souba-panel:is([data-layout="0"],[data-layout="1"]) #souba-enter svg{display:none}
 :is([data-layout="2"],[data-layout="3"]) #souba-enter svg{width:21px;height:21px}
 #souba-browse-area{margin-top:11px}
}
@media(max-width:365px){#souba-site span{display:none}#souba-main{padding-inline:12px}}
@media(max-height:440px){#souba-content{transform:none}#souba-main{padding-block:54px 10px}#souba-browse-area{margin-top:6px}}
#materials{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:9px}
#material-heading{margin:15px 0 0}
#souba-panel[data-material="solid"] #souba-search-wrap{background:var(--surface);backdrop-filter:none;-webkit-backdrop-filter:none}
@media(prefers-reduced-transparency:reduce){
 #souba-panel[data-material="auto"] #souba-search-wrap{background:var(--surface);backdrop-filter:none;-webkit-backdrop-filter:none}
}
@media(forced-colors:active){
 #souba-panel[data-material] #souba-search-wrap{border:1px solid CanvasText;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}

 #souba-main:before,#souba-main:after,#souba-enter:before,#souba-search-wrap:before{display:none}
 #souba-main{background:var(--base)}
 #souba-search-wrap{background:var(--surface);backdrop-filter:none;box-shadow:none;border:1px solid var(--dim)}
}
@media(prefers-reduced-motion:reduce){#souba-panel{transition:none!important}}
      `});
      // “平台配色”启动阶段先使用固定兜底色。
      // 网站自己的 React/Vue 可能在加载早期短暂出现错误背景色（例如 X 短暂黑一下），
      // 因此不能在这里立刻相信第一次采样结果。
      const fallbackSiteBg = (themes[site.key] || neutralTheme).bg;
      let detectedSiteBg = fallbackSiteBg;
      let siteThemeStable = false;

      const options=['轻简','站点','直达','极简'];
      const appearance=el('div',{id:'souba-appearance'});
      const paletteBtn=el('button',{id:'souba-palette',type:'button','aria-label':'外观设置',title:'外观设置','aria-controls':'souba-popover','aria-expanded':'false'});
      const glyph=(d)=>{
        const g=svgEl('svg',{viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:'currentColor','stroke-width':1.7,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true});
        g.append(svgEl('path',{d}));
        return g;
      };
      paletteBtn.append(glyph('M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0'));
      appearance.append(paletteBtn);
      const siteModeBtn=el('button',{type:'button',text:'平台配色'});
      const customModeBtn=el('button',{type:'button',text:'自定义底色'});
      const picks=options.map((text,i)=>el('button',{type:'button',text,'data-option':i}));
      const swatchNodes=['#f8f7f3','#eef5f9','#eaf4ef','#252b35','#11141b'].map((v,i)=>{
        const b=el('button',{className:'souba-swatch',type:'button','data-bg':v,'aria-label':['暖白','冰蓝','薄荷','石墨','夜色'][i]});
        b.style.setProperty('--sw',v);return b;
      });
      const modes=['glass','auto','solid'];
      const materials=['玻璃','跟随系统','实色'].map(text=>el('button',{type:'button',text}));
      const setMaterial=mode=>{
        box.dataset.material=modes.includes(mode)?mode:'glass';
        materials.forEach((b,i)=>b.setAttribute('aria-pressed',String(modes[i]===box.dataset.material)));
      };
      setMaterial(GM_getValue('sfMaterial','glass'));
      materials.forEach((b,i)=>b.onclick=()=>{setMaterial(modes[i]);GM_setValue('sfMaterial',modes[i]);});
      const drift=el('button',{id:'drift-mode',type:'button',role:'switch','aria-label':'背景微动'});
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const setDrift=on=>{
        box.dataset.drift=on?'on':'off';
        drift.setAttribute('aria-checked',String(on));
        drift.textContent=on?(reduced.matches?'背景微动 · 系统已暂停':'背景微动 · 开'):'背景微动 · 关';
      };
      setDrift(GM_getValue('sfDrift',true));
      drift.onclick=()=>{setDrift(box.dataset.drift!=='on');GM_setValue('sfDrift',box.dataset.drift==='on')};
      reduced.addEventListener('change',()=>setDrift(box.dataset.drift==='on'),{signal:listeners.signal});
      const pauseDrift=()=>{box.dataset.pause=document.hidden?'yes':'no'};
      document.addEventListener('visibilitychange',pauseDrift,{signal:listeners.signal});
      pauseDrift();
      const popoverNode=el('div',{id:'souba-popover',role:'group','aria-label':'外观设置'},[
        el('div',{className:'souba-pop-title',text:'界面风格'}),
        el('div',{id:'looks'},picks),
        el('div',{className:'souba-pop-title',id:'material-heading',text:'搜索框材质'}),
        el('div',{id:'materials',role:'group','aria-labelledby':'material-heading'},materials),
        drift,
        el('div',{id:'souba-segment'},[siteModeBtn,customModeBtn]),
        el('div',{id:'tints'},[
          el('div',{id:'souba-swatches'},swatchNodes),
          el('label',{id:'souba-custom-row'},['自选颜色',el('input',{id:'souba-color',type:'color'})])
        ])
      ]);
      const currentSite = el('div', {id: 'souba-site'}, [
        el('img', {
          id: 'souba-current-logo',
          'data-key': site.key,
          src: icons[site.key] || '',
          alt: ''
        }),
        el('span', {text: site.label})
      ]);
      // A restrictive image policy may block data URLs. Keep the destination visible.
      const logo=currentSite.querySelector('img');
      const fallbackLogo=()=>{
        logo.hidden=true;
        if (box.dataset.layout!=='1') currentSite.lastElementChild.style.display='inline';
      };
      logo.addEventListener('error',fallbackLogo,{once:true});
      if(logo.complete && !logo.naturalWidth) fallbackLogo();
      const searchIcon = svgEl('svg', {
        id: 'souba-search-icon',
        viewBox: '0 0 24 24',
        fill: 'none',
        'stroke-width': '1.9',
        'stroke-linecap': 'round'
      });
      searchIcon.append(
        svgEl('circle', {cx: '11', cy: '11', r: '7'}),
        svgEl('path', {d: 'm20 20-3.6-3.6'})
      );
      const searchWrap = el('div', {id: 'souba-search-wrap'}, [
        searchIcon,
        el('input', {
          id: 'souba-search',
          type: 'text',
          'aria-label':'在'+site.label+'搜索',autofocus:'',
          autocomplete: 'off',
          spellcheck: 'false',
          placeholder: '输入关键词…'
        }),
        el('button', {type:'button', id:'souba-enter', text:'Enter', 'aria-label':'搜索'})
      ]);
      const browseButton=el('button',{id:'souba-browse',type:'button'});
      const main = el('main', {id: 'souba-main'}, [
        el('section', {id: 'souba-content'}, [
          currentSite,
          el('h1', {id: 'souba-title', text:''}),
          searchWrap,
          el('div', {id: 'souba-browse-area'}, [browseButton])
        ])
      ]);
      box.append(appearance,popoverNode,main);
      root.append(style,box);
      const input = box.querySelector('#souba-search');
      const popover = box.querySelector('#souba-popover');
      const colorPicker = box.querySelector('#souba-color');
      const swatches = [...box.querySelectorAll('.souba-swatch')];

      // Accent, secondary light and a contrast-safe action color.
      const colors={
        bili:['#22b9f5','#ff94b6','#007eae'],
        xiaohongshu:['#ff526b','#ffaf85','#d31d43'],
        douyin:['#21dce5','#ff2662','#126980'],
        youtube:['#f34450','#ad9abb','#ca1829'],
        zhihu:['#2379ff','#69d7f5','#155ece'],
        weibo:['#ff9f19','#fc5846','#b44905'],
        douban:['#36aa75','#c0ce7e','#177247'],
        tieba:['#5075fe','#9accff','#3655cb'],
        toutiao:['#ef4d4e','#eda040','#c03636'],
        x:['#82a2c4','#a5abbf','#234569'],
        reddit:['#ff682c','#ffc658','#b63e04'],
        tiktok:['#3fe8e7','#fa2c61','#106781'],
        instagram:['#b662e6','#ff9050','#a62772'],
        threads:['#9193a0','#b3a89e','#34343c'],
        facebook:['#3489f2','#6f91f8','#145ec3'],
        pinterest:['#ee3555','#dc86b1','#bf0033'],
        twitch:['#9556ff','#de87ec','#7034c1']
      };
      const [primary,secondary,action]=colors[site.key];
      box.style.setProperty('--a',primary);
      box.style.setProperty('--b',secondary);
      box.style.setProperty('--action',action);
      const enter=box.querySelector('#souba-enter');
      const title=box.querySelector('#souba-title');
      const key=glyph('M20 5.5v4.65a4.1 4.1 0 0 1-4.1 4.1H5.5M9.7 10.05l-4.2 4.2 4.2 4.2');
      key.setAttribute('stroke-width','1.85');
      enter.replaceChildren(el('span',{text:'搜索'}),key);
      enter.title='回车搜索';
      currentSite.title=site.label;
      searchWrap.setAttribute('aria-label','在'+site.label+'搜索');
      input.setAttribute('enterkeyhint','search');
      input.setAttribute('aria-keyshortcuts','Enter');
      searchWrap.setAttribute('role','search');
      browseButton.setAttribute('aria-keyshortcuts','PageDown Escape');
      browseButton.title='点击、向下滚动、按 PageDown 或 Esc 进入首页';
      const touch=matchMedia('(pointer:coarse)').matches;
      const arrow=glyph(touch?'M6 14l6-6 6 6':'M6 10l6 6 6-6');
      const space=el('span',{id:'hint'},['或按',el('kbd',{text:'空格'})]);
      browseButton.replaceChildren(arrow,touch?'上滑浏览首页':'下滑');
      if(!touch)browseButton.append(space,'浏览首页');
      const select=(i)=>{
        box.dataset.layout=i;
        if(logo.hidden)currentSite.lastElementChild.style.display=i===1?'none':'inline';
        picks.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
        input.placeholder=['在 '+site.label+' 搜索','想找什么？','想搜什么？','想找什么？'][i];
        if(i===1)title.replaceChildren(currentSite,'在 '+site.label+' 搜索');
        else {searchWrap.prepend(currentSite);title.textContent='在 '+site.label+' 搜索';}
      };
      const saved=Number(GM_getValue('sfLayout',3));
      select(options[saved]?saved:3);
      // Preserve the caret and focus when clicking the glass around the field.
      searchWrap.addEventListener('pointerdown',e=>{
        if(e.target===input || enter.contains(e.target))return;
        e.preventDefault();
        input.focus({preventScroll:true});
      });
      const menu=(open)=>{
        popover.classList.toggle('open',open);
        paletteBtn.setAttribute('aria-expanded',String(open));
      };
      picks.forEach((b,i)=>b.onclick=()=>{
        select(i);GM_setValue('sfLayout',i);menu(false);input.focus({preventScroll:true});
      });
      paletteBtn.onclick=()=>{
        const open=!popover.classList.contains('open');
        menu(open);
        (open?picks[Number(box.dataset.layout)]:input).focus({preventScroll:true});
      };
      box.addEventListener('click',e=>{
        if (!popover.contains(e.target)&&!paletteBtn.contains(e.target)){
          menu(false);
          if(!e.target.closest('button,input'))input.focus({preventScroll:true});
        }
      },true);
      const applyThemeVars = (theme) => {
        const t = {...neutralTheme, ...theme};
        Object.entries(t).forEach(([k,v]) => box.style.setProperty(`--${k}`, v));
      };

      const applyAppearance = ({animate = false} = {}) => {
        const fallback = themes[site.key] || neutralTheme;
        const t = appearanceMode === 'site'
          ? siteThemeFromBackground(detectedSiteBg, fallback)
          : customTheme(customBg);

        box.classList.toggle('souba-theme-animate', Boolean(animate));
        applyThemeVars(t);
        box.dataset.themeDark = luminance(t.bg) < .22 ? '1' : '0';

        siteModeBtn.classList.toggle('active', appearanceMode === 'site');
        customModeBtn.classList.toggle('active', appearanceMode === 'custom');
        box.dataset.custom=String(appearanceMode==='custom');
        siteModeBtn.setAttribute('aria-pressed',String(appearanceMode==='site'));
        customModeBtn.setAttribute('aria-pressed',String(appearanceMode==='custom'));
        colorPicker.value = /^#[0-9a-fA-F]{6}$/.test(customBg) ? customBg : '#f3f6f4';
        swatches.forEach(s => s.classList.toggle(
          'active',
          s.dataset.bg.toLowerCase() === customBg.toLowerCase()
        ));
      };

      const resampleStableSiteTheme = () => {
        const fallback = themes[site.key] || neutralTheme;
        const readings = [];
        [0, 120, 260].forEach(delay => setTimeout(() => {
          if (closed || appearanceMode !== 'site' || userEnteredFeed) return;
          const bg = samplePageBackground(fallback.bg);
          readings.push(bg);
          if (readings.length === 3 && readings[0] === readings[1] && readings[1] === readings[2]) {
            detectedSiteBg = bg;
            siteThemeStable = true;
            applyAppearance({animate:true});
          }
        }, delay));
      };

      siteModeBtn.addEventListener('click', () => {
        appearanceMode = 'site';
        GM_setValue('appearanceMode', appearanceMode);
        applyAppearance({animate:true});
        resampleStableSiteTheme();
      });

      customModeBtn.addEventListener('click', () => {
        appearanceMode = 'custom';
        GM_setValue('appearanceMode', appearanceMode);
        applyAppearance({animate:true});
        menu(true);
      });

      swatches.forEach(s => s.addEventListener('click', () => {
        customBg = s.dataset.bg;
        GM_setValue('customBg', customBg);
        applyAppearance({animate:true});
      }));

      colorPicker.addEventListener('input', () => {
        customBg = colorPicker.value;
        GM_setValue('customBg', customBg);
        applyAppearance({animate:true});
      });
      // 首次渲染只用站点兜底色，不做动画。
      applyAppearance({animate:false});

      // 稳定采样：
      // 连续 3 次读到同一背景色，才认为是网站真正的主题。
      // 这样 X/YouTube/Reddit 等 SPA 加载初期的临时黑白闪烁不会被 SouBa 放大。
      if (appearanceMode === 'site') {
        const sampleDelays = [140, 260, 400, 580, 820, 1150];
        let lastSample = null;
        let sameCount = 0;

        sampleDelays.forEach(delay => setTimeout(() => {
          if (userEnteredFeed || appearanceMode !== 'site' || siteThemeStable) return;

          const nextBg = samplePageBackground(fallbackSiteBg);
          if (!nextBg) return;

          if (nextBg === lastSample) {
            sameCount += 1;
          } else {
            lastSample = nextBg;
            sameCount = 1;
          }

          if (sameCount >= 3) {
            siteThemeStable = true;

            if (nextBg !== detectedSiteBg) {
              detectedSiteBg = nextBg;
              // 这是系统识别，不做颜色渐变，避免“闪一下”的感知被放大。
              applyAppearance({animate:false});
            }
          }
        }, delay));
      }
      // Site theme changes may arrive after initial hydration.
      let checkTheme;
      const recheck=()=>{
        clearTimeout(checkTheme);
        if(!closed && appearanceMode==='site')checkTheme=setTimeout(()=>{
          if(closed || appearanceMode!=='site')return;
          const next=samplePageBackground(fallbackSiteBg);
          if(next!==detectedSiteBg){detectedSiteBg=next;applyAppearance();}
        },220);
      };
      const themeObserver=new MutationObserver(recheck);
      for(const node of [document.documentElement,document.body]){
        themeObserver.observe(node,{attributes:true,attributeFilter:['class','style','data-theme','data-color-mode','dark']});
      }
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change',recheck,{signal:listeners.signal});
      listeners.signal.addEventListener('abort',()=>{clearTimeout(checkTheme);themeObserver.disconnect()},{once:true});
      const draftState = protectDraft(input,listeners.signal);
      const go = box.querySelector('#souba-enter');
      const menuClosed = ()=>!popover.classList.contains('open');
      const focus = ()=>{ if (!userEnteredFeed && menuClosed()) input.focus({preventScroll:true}); };
      showBuffer();
      // 页面加载中可能主动 blur 输入框而不聚焦其他节点。仅当焦点确实离开面板时补回。
      let pendingFocus = 0;
      function restoreFocus() {
        if (pendingFocus || userEnteredFeed || !menuClosed()) return;
        pendingFocus = requestAnimationFrame(()=>{
          pendingFocus = 0;
          if (document.hasFocus() && !root.activeElement) focus();
        });
      }
      root.addEventListener('focusout',restoreFocus,{signal:listeners.signal});
      window.addEventListener('focusin',e=>{
        if (!e.composedPath().includes(hostNode)) restoreFocus();
      },capture);
      window.addEventListener('focus',restoreFocus,{signal:listeners.signal});
      focus();
      restoreFocus();
      function searchCurrentSite() {
        if (userEnteredFeed) return;
        const q = input.value.trim();
        if (!q) { focus(); return; }
        const target = site.search(q);
        const before = location.href;
        const pending = JSON.stringify({site:site.key,ts:Date.now()});
        GM_setValue('pendingSearchTransition',pending);
        draftState?.(true);
        session.searching = userEnteredFeed = true;
        box.setAttribute('aria-busy','true');
        let changed = 0;
        let lastChange = 0;
        const started = performance.now();
        const changes = new MutationObserver(()=>{
          if (location.href!==before) lastChange = performance.now();
        });
        changes.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true});
        // 跨文档搜索交给新页，站内导航等结果稳定后再撤下遮罩。
        const timer = setInterval(()=>{
          const now = performance.now();
          if (location.href!==before) {
            if (!changed) changed = now;
            if (now-changed>=2000 || (now-changed>=300 && lastChange && now-lastChange>=240)) dispose();
          } else if (now-started>=4500) {
            cancelSearch();
            userEnteredFeed = session.searching = false;
            draftState?.(false);
            box.removeAttribute('aria-busy');
            focus();
          }
        },80);
        cancelSearch = () => {
          clearInterval(timer);
          changes.disconnect();
          if (GM_getValue('pendingSearchTransition','')===pending) GM_setValue('pendingSearchTransition','');
          cancelSearch = null;
        };
        try { location.assign(target); } catch (_) { location.href = target; }
      }
      go.onclick = searchCurrentSite;
      // A page restored from the back-forward cache resumes the pending JS timers.
      // Cancel that old navigation before the user types again.
      window.addEventListener('pageshow',e=>{
        if(!e.persisted || closed || !session.searching)return;
        cancelSearch?.();
        session.searching=userEnteredFeed=false;
        box.removeAttribute('aria-busy');
        draftState?.(false);
        focus();
      },{signal:listeners.signal});
      const leave = () => { if (!userEnteredFeed) dispose(true); };
      browseButton.onclick = leave;

      let composing=false;
      input.addEventListener('compositionstart',()=>{composing=true});
      input.addEventListener('compositionend',()=>{composing=false});
      input.addEventListener('blur',()=>{composing=false});
      session.onKey = e=>{
        if (e.type!=='keydown') {
          if (root.activeElement===input) e.stopImmediatePropagation();
          return;
        }
        if (userEnteredFeed || e.ctrlKey || e.metaKey || e.altKey) return;
        if (!root.activeElement && menuClosed() && (e.key.length===1 || e.keyCode===229)) focus();
        const active = root.activeElement;
        if (e.isComposing || composing || e.keyCode===229) { e.stopImmediatePropagation(); return; }
        if (e.key==='Tab') {
          const tabs = [...box.querySelectorAll('button,input')].filter(b=>b.getClientRects().length);
          const i = tabs.indexOf(active);
          consume(e);
          const next = tabs[(i+(e.shiftKey?-1:1)+tabs.length)%tabs.length];
          if (!popover.contains(next) && !appearance.contains(next)) menu(false);
          next?.focus({preventScroll:true});
          return;
        }
        if (!menuClosed() && e.key==='Escape') {
          consume(e);
          menu(false);
          focus();
          return;
        }
        if (active===input && e.key==='Enter') {
          consume(e);
          if (!e.repeat) searchCurrentSite();
          return;
        }
        // 允许在输入时键入空格、选择候选词，焦点在按钮上时保留原生激活。
        const editing = active===input && (e.key===' ' || e.key==='ArrowDown') && input.value.length>0;
        const button = active?.tagName==='BUTTON' && (e.key===' ' || e.key==='Enter');
        if (menuClosed() && !editing && !button && ['PageDown',' ','ArrowDown','Escape'].includes(e.key)) {
          consume(e);
          session.hold(e);
          leave();
          return;
        }
        if (active) e.stopImmediatePropagation();
      };
      let touchY = null, touchX = null;
      box.addEventListener('touchstart',e=>{
        touchX = e.touches[0]?.clientX;
        touchY = menuClosed() && e.touches.length===1 ? e.touches[0].clientY : null;
      },{passive:true});
      box.addEventListener('touchend',e=>{
        const point=e.changedTouches[0];
        const distance=touchY-point.clientY;
        if (touchY!=null && distance>35 && distance>Math.abs(point.clientX-touchX)) leave();
        touchY = null;
      },{passive:true});
      box.addEventListener('touchcancel',()=>{touchY=null;},{passive:true});
      const wheel = new AbortController();
      let lastWheel;
      listeners.signal.addEventListener('abort',()=>{ if (!lastWheel) wheel.abort(); },{once:true});
      window.addEventListener('wheel',e=>{
        if (e.ctrlKey || e.composedPath().includes(popover)) return;
        if (lastWheel) {
          consume(e);
          clearTimeout(lastWheel);
          lastWheel = setTimeout(()=>wheel.abort(),150);
          return;
        }
        consume(e);
        if (e.deltaY*(e.deltaMode ? 16 : 1)<=12 || !menuClosed() || userEnteredFeed) return;
        // 触控板的惯性滚动不能传给首条视频。
        lastWheel = setTimeout(()=>wheel.abort(),150);
        leave();
      },{capture:true,passive:false,signal:wheel.signal});
    }
  }

  // document-start 可能早于解析器创建 <html>。在第一轮 DOM 变化时启动。
  if (document.documentElement) start();
  else {
    const ready = new MutationObserver(() => {
      if (!document.documentElement) return;
      ready.disconnect();
      start();
    });
    ready.observe(document, {childList:true});
  }

})();