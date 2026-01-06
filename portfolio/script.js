
/* ポートフォリオ用スクリプト（ビジュアル重視・ミニマル） */

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

const state = {
  theme: localStorage.getItem("theme") || "light",
};

function applyTheme(){
  if(state.theme === "dark") document.documentElement.setAttribute("data-theme","dark");
  else document.documentElement.removeAttribute("data-theme");
}
applyTheme();

$("#year").textContent = new Date().getFullYear();


// カーソルのグロウ効果（:root のCSS変数を更新）
(function cursorGlow(){
  if(!matchMedia("(hover:hover)").matches) return;
  const root = document.documentElement;
  window.addEventListener("mousemove", (e) => {
    root.style.setProperty("--cx", e.clientX + "px");
    root.style.setProperty("--cy", e.clientY + "px");
  }, {passive:true});
})();

// カードのホバー発光（ポインタ位置に追従するラジアルハイライト）
(function pointerGlow(){
  if(!matchMedia("(hover:hover)").matches) return;
  const targets = [
    ...$$(".workItem"),
    ...$$(".profileCard"),
    ...$$(".aboutCard"),
    ...$$(".mediaTile"),
    ...$$(".profileStrength")
  ];
  targets.forEach(el => {
    el.classList.add("glowHover");
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", x.toFixed(2) + "%");
      el.style.setProperty("--my", y.toFixed(2) + "%");
    }, {passive:true});
  });
})();

// タイムラインのホバープレビュー（PC向け）
(function timelinePreview(){
  const preview = $("#timelinePreview");
  const img = $("#timelinePreviewImg");
  if(!preview || !img) return;

  const list = $$(".timelineItem[data-preview]");
  if(!list.length) return;

  let active = null;

  function show(src){
    if(active === src) return;
    active = src;
    img.src = src;
    preview.classList.add("is-active");
  }
  function hide(){
    preview.classList.remove("is-active");
    active = null;
    // 直前の画像はキャッシュとして保持
  }

  list.forEach(item => {
    const src = item.getAttribute("data-preview");
    item.addEventListener("mouseenter", () => show(src));
    item.addEventListener("focusin", () => show(src));
    item.addEventListener("mouseleave", hide);
    item.addEventListener("focusout", hide);
  });
})();


// モバイルメニュー
const menuBtn = $("#menuBtn");
const mobileMenu = $("#mobileMenu");

menuBtn.addEventListener("click", () => {
  const open = !mobileMenu.hasAttribute("hidden");
  if(open){
    mobileMenu.setAttribute("hidden","");
    menuBtn.setAttribute("aria-expanded","false");
  } else {
    mobileMenu.removeAttribute("hidden");
    menuBtn.setAttribute("aria-expanded","true");
  }
});

$$(".mobileMenu__link").forEach(a => {
  a.addEventListener("click", () => {
    mobileMenu.setAttribute("hidden","");
    menuBtn.setAttribute("aria-expanded","false");
  });
});

// テーマ切替
$("#themeBtn").addEventListener("click", () => {
  state.theme = (state.theme === "dark") ? "light" : "dark";
  localStorage.setItem("theme", state.theme);
  applyTheme();
});

// スクロール進捗バー
const progressBar = $("#progressBar");
function onScroll(){
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const sc = doc.scrollTop || document.body.scrollTop;
  const p = max > 0 ? (sc / max) * 100 : 0;
  progressBar.style.width = p.toFixed(2) + "%";

  // タイムラインの塗り（プロフィール）
  const timeline = document.getElementById("timeline");
  const fill = document.getElementById("timelineFill");
  if(timeline && fill){
    const r = timeline.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // タイムラインが表示領域に入ってから出るまでを0〜1で表現
    const start = vh * 0.85; // 画面下寄り
    const end = vh * 0.15;   // 画面上寄り
    const t = (start - r.top) / (r.height + (start - end));
    const p2 = Math.max(0, Math.min(1, t));
    fill.style.height = (p2 * 100).toFixed(2) + "%";
  }

}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();

// スクロールでふわっと表示（リビール）
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.classList.add("is-inview");
      io.unobserve(e.target);
    }
  });
}, {threshold: 0.12});

$$(".reveal").forEach(el => io.observe(el));

// セクションに応じてナビをアクティブ表示
const sections = ["about","profile","works","skills","contact"].map(id => document.getElementById(id));
const navLinks = $$(".nav__link");
const navIO = new IntersectionObserver((entries) => {
  // もっとも見えているセクションを採用
  const visible = entries.filter(e => e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible) return;
  const id = visible.target.id;
  navLinks.forEach(a => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("is-active", href === "#" + id);
  });
}, {threshold:[0.2,0.4,0.6]});
sections.forEach(s => s && navIO.observe(s));

// モーダル表示用（短文 + 箇条書き）

// モーダル制御
// モーダル（作品詳細）
const modal = $("#modal");
const modalContent = $("#modalContent");

function openModal(key){
  const tpl = document.getElementById("tpl-" + key);
  if(!tpl || !modal || !modalContent) return;

  // テンプレートから内容を差し替え
  modalContent.innerHTML = "";
  modalContent.appendChild(tpl.content.cloneNode(true));

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";

  // アクセシビリティのため閉じるボタンにフォーカス
  const closeBtn = $("[data-close]", modal);
  if(closeBtn) closeBtn.focus({preventScroll:true});
}

function closeModal(){
  if(!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  modalContent.innerHTML = "";
}

// 閉じる操作
$$("[data-close]", modal).forEach(el => el.addEventListener("click", closeModal));

// Escキーで閉じる
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

// クリックで開く
$$(".workItem").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(btn.dataset.work);
  });
});

// クリックで開く（ギャラリータイル）
$$(".mediaTile[data-work]").forEach(tile => {
  tile.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(tile.dataset.work);
  });
});


// プレースホルダー：メール/GitHubの表示（未設定時）
$$("[data-placeholder]").forEach(el => {
  const key = el.getAttribute("data-placeholder");
  if(key === "email"){
    el.textContent = "メール（準備中）";
    el.removeAttribute("href");
  }
  if(key === "github"){
    el.textContent = "GitHub（準備中）";
    el.removeAttribute("href");
    el.setAttribute("target","_blank");
    el.setAttribute("rel","noreferrer");
  }
});

// おまけ：PCでの軽いチルト効果
function addTilt(el){
  let rect;
  el.addEventListener("pointerenter", () => { rect = el.getBoundingClientRect(); });
  el.addEventListener("pointermove", (e) => {
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if(!rect) rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translateY(-4px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg)`;
  });
  el.addEventListener("pointerleave", () => {
    el.style.transform = "";
  });
}
$$(".workItem").forEach(addTilt);



// --- ヒーロー演出（パララックス + 3D + キャンバスのネットワーク） ---


// ヒーロー背景：添付画像を自動スライドで表示
(function heroBackgroundSlider(){
  const slider = document.getElementById("heroBgSlider");
  if(!slider) return;

  const slides = Array.from(slider.querySelectorAll(".heroBgSlide"));
  if(slides.length <= 1) return;

  // 「動きを減らす」設定がONの場合は自動スライドしない
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){
    slides.forEach((s, i) => s.classList.toggle("is-active", i === 0));
    return;
  }

  let index = slides.findIndex(s => s.classList.contains("is-active"));
  if(index < 0) index = 0;

  const INTERVAL_MS = 4200;
  let timer = null;

  function step(){
    const next = (index + 1) % slides.length;
    // 次を表示 → 前を非表示（クロスフェード）
    slides[next].classList.add("is-active");
    slides[index].classList.remove("is-active");
    index = next;
  }

  function start(){
    if(timer) return;
    timer = setInterval(step, INTERVAL_MS);
  }

  function stop(){
    if(!timer) return;
    clearInterval(timer);
    timer = null;
  }

  // タブが非表示のときは止め、表示されたら再開（負荷を抑える）
  document.addEventListener("visibilitychange", () => {
    if(document.hidden) stop();
    else start();
  });

  start();
})();

// Works：カードを横スライドで見せる（矢印 + ドット + ドラッグ対応）
(function initWorksSlider(){
  const viewport = document.getElementById("worksViewport");
  const track = document.getElementById("worksTrack");
  const prevBtn = document.getElementById("worksPrev");
  const nextBtn = document.getElementById("worksNext");
  const dotsWrap = document.getElementById("worksDots");

  if(!viewport || !track || !prevBtn || !nextBtn || !dotsWrap) return;

  const items = Array.from(track.querySelectorAll(".workItem"));
  if(items.length <= 1){
    prevBtn.setAttribute("hidden", "");
    nextBtn.setAttribute("hidden", "");
    return;
  }

  let itemsPerPage = 1;
  let pages = 1;
  let currentPage = 0;
  let raf = 0;

  // 自動スライド（「動きを減らす」設定がONの場合は停止）
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INTERVAL_MS = 5200;
  let timer = null;

  function startAuto(){
    if(reduceMotion) return;
    if(timer) return;
    timer = setInterval(() => {
      // 末尾まで行ったら先頭へ
      const next = (currentPage + 1) % pages;
      goToPage(next);
    }, INTERVAL_MS);
  }

  function stopAuto(){
    if(!timer) return;
    clearInterval(timer);
    timer = null;
  }

  function restartAuto(){
    stopAuto();
    startAuto();
  }


  // 作品は1枚ずつスライドで見せる（PCでもSPでも統一）
  function computeItemsPerPage(){
    return 1;
  }

  function buildDots(){
    dotsWrap.innerHTML = "";
    for(let p = 0; p < pages; p++){
      const b = document.createElement("button");
      b.type = "button";
      b.className = "worksDot no-ripple";
      b.setAttribute("aria-label", `${p+1}ページ目`);
      b.addEventListener("click", () => { goToPage(p); restartAuto(); });
      dotsWrap.appendChild(b);
    }
  }

  function goToPage(p){
    const targetPage = Math.max(0, Math.min(p, pages - 1));
    const idx = Math.min(targetPage * itemsPerPage, items.length - 1);
    const target = items[idx];
    const left = target.offsetLeft - (viewport.clientWidth - target.offsetWidth) / 2;
    viewport.scrollTo({ left, behavior: "smooth" });
  }

  // いま一番左に近いカードを探して、ページ番号を更新する
  function update(){
    const vpCenter = viewport.scrollLeft + viewport.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    for(let i = 0; i < items.length; i++){
      const itemCenter = items[i].offsetLeft + items[i].offsetWidth / 2;
      const d = Math.abs(itemCenter - vpCenter);
      if(d < bestDist){
        bestDist = d;
        bestIdx = i;
      }
    }

    currentPage = Math.floor(bestIdx / itemsPerPage);

    const dots = Array.from(dotsWrap.children);
    dots.forEach((d, i) => d.classList.toggle("is-active", i === currentPage));

    prevBtn.disabled = currentPage <= 0;
    nextBtn.disabled = currentPage >= pages - 1;
  }

  function recalc(){
    itemsPerPage = computeItemsPerPage();
    pages = items.length;
    buildDots();
    update();
  }

  prevBtn.addEventListener("click", () => { goToPage(currentPage - 1); restartAuto(); });
  nextBtn.addEventListener("click", () => { goToPage(currentPage + 1); restartAuto(); });

  viewport.addEventListener("scroll", () => {
    if(raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      raf = 0;
      update();
    });
  }, {passive:true});

  window.addEventListener("resize", () => {
    // レイアウト変化（PC→SPなど）に追従
    recalc();
  }, {passive:true});

  // タブが非表示のときは止め、表示されたら再開（負荷を抑える）
  document.addEventListener("visibilitychange", () => {
    if(document.hidden) stopAuto();
    else startAuto();
  });

  // 操作中は止める（読みやすさ優先）
  viewport.addEventListener("mouseenter", stopAuto);
  viewport.addEventListener("mouseleave", startAuto);
  viewport.addEventListener("focusin", stopAuto);
  viewport.addEventListener("focusout", startAuto);



  recalc();
  startAuto();
})();


/* クリック時の波紋エフェクト（主要ボタン） */
function createRipple(e){
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX ?? (rect.left + rect.width/2)) - rect.left;
  const y = (e.clientY ?? (rect.top + rect.height/2)) - rect.top;

  const span = document.createElement("span");
  span.className = "ripple";
  span.style.left = x + "px";
  span.style.top = y + "px";
  el.appendChild(span);
  span.addEventListener("animationend", () => span.remove(), {once:true});
}

$$('button, a.btn, .workItem').forEach(el => {
  el.addEventListener("pointerdown", (e) => {
    if(el.classList.contains("no-ripple")) return;
    createRipple(e);
  }, {passive:true});
});



/* ポリシー表示（トースト） */
(function(){
  const toast = document.getElementById("policyToast");
  if(!toast) return;

  const map = {
    real: "作品は「WEB求人管理システム」と「基本設計書（xlsx）」の実物で勝負します。",
    design: "余白・階層・配色を整えると、情報量が減って見える＝読みやすい。",
    ux: "“触る体験”があると、印象に残る。動きは目的のために最小で効かせる。"
  };

  document.querySelectorAll(".policyCard").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const key = btn.dataset.policy;
      toast.textContent = map[key] || "";
      toast.animate(
        [{opacity:0, transform:"translateY(6px)"},{opacity:1, transform:"translateY(0px)"}],
        {duration:260, easing:"cubic-bezier(.2,.8,.2,1)"}
      );
    });
  });
})();

// v16: ダウンロードを安定化（ローカルファイルで開いた場合も考慮）
async function downloadFileAsBlob(url, filename){
  // file://（ローカル）で開いている場合はfetchを避け、別タブで開く
  if (location.protocol === 'file:') {
    window.open(url, '_blank');
    return;
  }

  try{
    const res = await fetch(url);
    if(!res.ok) throw new Error("fetch failed");
    const blob = await res.blob();
    const a = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    a.href = objectUrl;
    a.download = filename || url.split("/").pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 800);
    return true;
  }catch(err){
    // フォールバック：別タブで開く
    window.open(url, "_blank", "noopener");
    return false;
  }
}

function bindDownloadButtons(){
  // モーダル内のダウンロードボタン
  const btns = modalContent.querySelectorAll("[data-download]");
  btns.forEach(btn => {
    btn.addEventListener("click", async () => {
      const url = btn.getAttribute("data-download");
      const filename = btn.getAttribute("data-filename") || "";
      await downloadFileAsBlob(url, filename);
    });
  });
}

function bindThumbSwap(){
  const mediaImg = modalContent.querySelector(".modalWork__media > img");
  const thumbs = modalContent.querySelectorAll(".thumbRow img");
  if(!mediaImg || thumbs.length === 0) return;
  thumbs.forEach(t => {
    t.addEventListener("click", () => {
      mediaImg.src = t.getAttribute("src");
      mediaImg.alt = t.getAttribute("alt") || mediaImg.alt;
    });
  });
}

// openModalにフック：内容差し替え後にダウンロード/サムネをバインド
const __openModal = openModal;
openModal = function(key){
  __openModal(key);
  // 次フレームに回して、modalContentの生成完了を待つ
  requestAnimationFrame(() => {
    bindDownloadButtons();
    bindThumbSwap();
  });
};


/* v19: インタラクティブ（チルト + ドラッグスクロール） */
function initTilt(root=document){
  const els = root.querySelectorAll("[data-tilt]");
  els.forEach(el => {
    if(el.__tiltBound) return;
    el.__tiltBound = true;

    let raf = 0;
    let rect = null;
    let mx = 0, my = 0;

    function measure(){ rect = el.getBoundingClientRect(); }
    function onMove(e){
      if(!rect) measure();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mx = (x - 0.5);
      my = (y - 0.5);
      if(!raf){
        raf = requestAnimationFrame(() => {
          raf = 0;
          const rx = (-my * 6).toFixed(2);
          const ry = (mx * 8).toFixed(2);
          el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
        });
      }
    }
    function onLeave(){
      el.style.transform = "";
      rect = null;
    }

    el.addEventListener("mouseenter", measure);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
  });
}

function initDragScroll(root=document){
  const tracks = root.querySelectorAll("[data-dragscroll]");
  tracks.forEach(track => {
    if(track.__dragBound) return;
    track.__dragBound = true;

    let isDown = false;
    let didMove = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let pid = null;
    const THRESH = 8;

    const end = () => {
      if(!isDown) return;
      isDown = false;
      track.classList.remove("isDragging");
      if(didMove){
        track.__suppressClickUntil = performance.now() + 250;
      }
      didMove = false;
      pid = null;
    };

    track.addEventListener("pointerdown", (e) => {
      if(e.button !== undefined && e.button !== 0) return;
      isDown = true;
      didMove = false;
      startX = e.clientX;
      startY = e.clientY;
      scrollLeft = track.scrollLeft;
      pid = e.pointerId;
    });

    track.addEventListener("pointermove", (e) => {
      if(!isDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if(!didMove){
        if(Math.abs(dx) < THRESH && Math.abs(dy) < THRESH) return;
        didMove = true;
        track.classList.add("isDragging");
        try { track.setPointerCapture(pid); } catch(_) {}
      }
      track.scrollLeft = scrollLeft - dx;
    });

    track.addEventListener("pointerup", end);
    track.addEventListener("pointercancel", end);
    track.addEventListener("pointerleave", end);

    // ドラッグした場合は、子要素に発生するクリックを抑制する
    track.addEventListener("click", (e) => {
      if(track.__suppressClickUntil && performance.now() < track.__suppressClickUntil){
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  });
}

requestAnimationFrame(() => {
  initTilt(document);
  initDragScroll(document);
});

// モーダルを開いた後も初期化する
const __openModal_v19 = openModal;
openModal = function(key){
  __openModal_v19(key);
  requestAnimationFrame(() => {
    initTilt(modalContent);
    initDragScroll(modalContent);
  });
};
