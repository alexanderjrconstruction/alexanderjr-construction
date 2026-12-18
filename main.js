/* =========================================================
   Alexander Jr Construction — site scripts
   ========================================================= */

/* ---- SETTINGS: change these two lines ---- */
var CONFIG = {
  // Email that receives estimate requests (free via FormSubmit.co).
  // Leave "" to have the form open a pre-filled TEXT MESSAGE to your phone instead.
  formEmail: "alexanderjrconstruction101@gmail.com",
  phone: "+19106701816"
};

(function () {
  var TR = window.TRANSLATIONS || {};
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = store.get("ajc-lang") === "es" ? "es" : "en";  // English by default; ES button switches to Spanish

  function tr(key) { var e = TR[key]; return e ? (e[lang] || e.en) : ""; }

  /* ---------- Language ---------- */
  function applyLang(l) {
    lang = l; store.set("ajc-lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = TR[el.getAttribute("data-i18n")];
      if (v) el.innerHTML = v[l] || v.en;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = TR[el.getAttribute("data-i18n-ph")]; if (v) el.placeholder = v[l] || v.en;
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var v = TR[el.getAttribute("data-i18n-content")]; if (v) el.setAttribute("content", v[l] || v.en);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === l);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l);
    });
    renderGallery();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ---------- Email shown on site ---------- */
  if (CONFIG.formEmail) {
    document.querySelectorAll("[data-email-link]").forEach(function (a) { a.href = "mailto:" + CONFIG.formEmail; });
    document.querySelectorAll("[data-email-text]").forEach(function (s) { s.textContent = CONFIG.formEmail; });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", false); });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") document.body.classList.remove("menu-open"); });
  }

  /* ---------- Header shadow + back to top ---------- */
  var header = document.getElementById("header"), toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Scroll reveal ---------- */
  function watchReveal() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Portfolio gallery + lightbox ---------- */
  var gallery = document.getElementById("gallery"), filter = "all";
  var PROJECTS = window.PROJECTS || [];
  function catLabel(c) { return tr("pfc_" + c) || c; }
  function renderGallery() {
    if (!gallery) return;
    gallery.innerHTML = "";
    PROJECTS.forEach(function (p, i) {
      if (filter !== "all" && p.category !== filter) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "project reveal in";
      var title = lang === "es" ? (p.title_es || p.title_en) : p.title_en;
      b.innerHTML = '<img loading="lazy" alt="">' +
        '<span class="count">' + p.photos.length + " " + tr("js_photos") + "</span>" +
        '<span class="zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg></span>' +
        '<span class="info"><span class="cat"></span><h3></h3><span class="loc"></span></span>';
      var img = b.querySelector("img"); img.src = p.photos[0]; img.alt = title + (p.location ? " — " + p.location : "");
      b.querySelector(".cat").textContent = catLabel(p.category);
      b.querySelector("h3").textContent = title;
      b.querySelector(".loc").textContent = p.location || "";
      b.addEventListener("click", function () { openLB(i, 0); });
      gallery.appendChild(b);
    });
  }
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (x) { x.classList.toggle("on", x === btn); });
      renderGallery();
    });
  });

  var lb = document.getElementById("lightbox"), cur = { p: 0, i: 0 }, lastFocus = null;
  function showLB() {
    var p = PROJECTS[cur.p]; if (!p) return;
    var title = lang === "es" ? (p.title_es || p.title_en) : p.title_en;
    var img = document.getElementById("lbImg");
    img.src = p.photos[cur.i]; img.alt = title + " — photo " + (cur.i + 1);
    document.getElementById("lbTitle").textContent = title;
    document.getElementById("lbMeta").textContent = [catLabel(p.category), p.location, (cur.i + 1) + " / " + p.photos.length].filter(Boolean).join(" · ");
    var th = document.getElementById("lbThumbs"); th.innerHTML = "";
    p.photos.forEach(function (src, k) {
      var t = document.createElement("button"); t.type = "button"; t.className = k === cur.i ? "on" : "";
      t.setAttribute("aria-label", "Photo " + (k + 1));
      var im = document.createElement("img"); im.src = src; im.alt = ""; t.appendChild(im);
      t.addEventListener("click", function () { cur.i = k; showLB(); });
      th.appendChild(t);
    });
  }
  function openLB(p, i) { if (!lb) return; lastFocus = document.activeElement; cur = { p: p, i: i }; showLB(); lb.classList.add("open"); document.body.style.overflow = "hidden"; document.getElementById("lbClose").focus(); }
  function closeLB() { lb.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  function step(d) { var n = PROJECTS[cur.p].photos.length; cur.i = (cur.i + d + n) % n; showLB(); }
  if (lb) {
    document.getElementById("lbClose").addEventListener("click", closeLB);
    document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
    document.getElementById("lbNext").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); sx = null; });
  }

  /* ---------- Estimate form ---------- */
  var form = document.getElementById("estimateForm");
  if (form) {
    var pre = new URLSearchParams(location.search).get("service");
    if (pre) { var box = form.querySelector('input[data-key="' + pre + '"]'); if (box) box.checked = true; }
    var status = document.getElementById("formStatus"), btn = document.getElementById("submitBtn");
    function setErr(el, bad) { el.closest(".field").classList.toggle("invalid", bad); return bad; }
    function validate() {
      var bad = false;
      ["f-name", "f-town", "f-msg"].forEach(function (id) { var el = document.getElementById(id); if (setErr(el, !el.value.trim())) bad = true; });
      var ph = document.getElementById("f-phone"); if (setErr(ph, ph.value.replace(/\D/g, "").length < 10)) bad = true;
      var em = document.getElementById("f-email"); if (setErr(em, em.value.trim() !== "" && !/^\S+@\S+\.\S+$/.test(em.value.trim()))) bad = true;
      var chips = document.getElementById("svcChips"); if (setErr(chips, !form.querySelector('input[name="services"]:checked'))) bad = true;
      return !bad;
    }
    form.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("invalid"); });
    function show(cls, msg) { status.className = "form-status " + cls; status.textContent = msg; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements["_honey"].value) return;
      if (!validate()) { show("bad", tr("js_fix")); var f = form.querySelector(".invalid input, .invalid select, .invalid textarea"); if (f) f.focus(); return; }
      var services = Array.prototype.map.call(form.querySelectorAll('input[name="services"]:checked'), function (c) { return c.value; }).join(", ");
      var d = {
        Name: form.elements["name"].value.trim(), Phone: form.elements["phone"].value.trim(), Email: form.elements["email"].value.trim(),
        Town: form.elements["town"].value, Address: form.elements["address"].value.trim(), Services: services,
        Timeline: form.elements["timeline"].value, "Contact by": form.elements["contact_pref"].value, Details: form.elements["message"].value.trim(),
        Language: lang === "es" ? "Spanish" : "English"
      };
      if (!CONFIG.formEmail) {
        var body = "ESTIMATE REQUEST\n" + Object.keys(d).filter(function (k) { return d[k]; }).map(function (k) { return k + ": " + d[k]; }).join("\n");
        show("ok", tr("js_sms"));
        window.location.href = "sms:" + CONFIG.phone + "?&body=" + encodeURIComponent(body);
        return;
      }
      btn.disabled = true; show("ok", tr("js_sending"));
      d._subject = "New Estimate Request — " + d.Name + " (" + d.Town + ")";
      d._template = "table"; d._captcha = "false";
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.formEmail), {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d)
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && (j.success === true || j.success === "true")) { show("ok", tr("js_ok")); form.reset(); }
        else throw new Error("fail");
      }).catch(function () { show("bad", tr("js_bad")); }).finally(function () { btn.disabled = false; });
    });
  }

  /* ---------- Job application form ---------- */
  var apply = document.getElementById("applyForm");
  if (apply) {
    var ast = apply.querySelector(".form-status"), abtn = apply.querySelector('button[type="submit"]');
    function aErr(el, bad) { el.closest(".field").classList.toggle("invalid", bad); return bad; }
    apply.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("invalid"); });
    function ashow(cls, msg) { ast.className = "form-status " + cls; ast.textContent = msg; }
    apply.addEventListener("submit", function (e) {
      e.preventDefault();
      if (apply.elements["_honey"].value) return;
      var bad = false;
      apply.querySelectorAll("[required]").forEach(function (el) { if (aErr(el, !el.value.trim())) bad = true; });
      var ph = apply.querySelector("[data-phone]"); if (aErr(ph, ph.value.replace(/\D/g, "").length < 10)) bad = true;
      var em = apply.querySelector("[data-email]"); if (aErr(em, em.value.trim() !== "" && !/^\S+@\S+\.\S+$/.test(em.value.trim()))) bad = true;
      if (bad) { ashow("bad", tr("js_fix")); var f = apply.querySelector(".invalid input, .invalid select, .invalid textarea"); if (f) f.focus(); return; }
      var g = function (n) { return apply.elements[n].value.trim(); };
      var d = { Name: g("name"), Phone: g("phone"), Email: g("email"), "What they offer": g("message"), Language: lang === "es" ? "Spanish" : "English" };
      if (!CONFIG.formEmail) {
        var body = "JOB APPLICATION\n" + Object.keys(d).filter(function (k) { return d[k]; }).map(function (k) { return k + ": " + d[k]; }).join("\n");
        ashow("ok", tr("js_sms")); window.location.href = "sms:" + CONFIG.phone + "?&body=" + encodeURIComponent(body); return;
      }
      abtn.disabled = true; ashow("ok", tr("js_sending"));
      d._subject = "New Job Application — " + d.Name;
      d._template = "table"; d._captcha = "false";
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.formEmail), {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d)
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && (j.success === true || j.success === "true")) { ashow("ok", tr("js_ok_apply")); apply.reset(); }
        else throw new Error("fail");
      }).catch(function () { ashow("bad", tr("js_bad")); }).finally(function () { abtn.disabled = false; });
    });
  }

  applyLang(lang);
  watchReveal();
})();
