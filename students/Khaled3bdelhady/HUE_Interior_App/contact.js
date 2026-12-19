
(() => {
  const IMG = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
  
  const projects = [
    {
      title: "Sand House Living Room", style: "Warm minimal", place: "Cairo", year: "2026", scope: "Full room design",
      image: IMG("photo-1616486338812-3dadae4b4ace"), pos: "center",
      text: "A calm living room built around soft light, natural textures and a quiet palette. Replace this text with the story of your project."
    },
    {
      title: "Olive & Oak Lounge", style: "Modern organic", place: "Cairo", year: "2026", scope: "Layout and styling",
      image: IMG("photo-1616486029423-aaa4789e8c9a"), pos: "center",
      text: "Natural materials and gentle curves that make the room feel easy to live in. Replace this text with your own description."
    },
    {
      title: "Studio Nine Apartment", style: "Contemporary bold", place: "Giza", year: "2025", scope: "Furniture and lighting",
      image: IMG("photo-1600210491369-e753d80a41f3"), pos: "center",
      text: "Strong shapes and a confident color story, with lighting doing most of the talking. Replace this text with your own description."
    },
    {
      title: "The Quiet Suite", style: "Quiet luxury", place: "New Cairo", year: "2025", scope: "Full room design",
      image: IMG("photo-1600607687939-ce8a6c25118c"), pos: "center",
      text: "Understated finishes and considered details for a space that feels timeless. Replace this text with your own description."
    },
    {
      title: "Terracotta Reading Room", style: "Warm minimal", place: "Alexandria", year: "2024", scope: "Decor and styling",
      image: IMG("photo-1600210492486-724fe5c67fb0", 1400), pos: "center 55%",
      text: "Warm earth tones, one great chair and the right lamp. Replace this text with your own description."
    }
  ];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  }[c]));
  const toast = m => {
    const t = $("#toastMessage");
    if (!t)
      return;
    t.textContent = m;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("show"), 2600);
  };
  
  const grid = $("#wkGrid"), filters = $("#wkFilters");
  const styles = ["All", ...new Set(projects.map(p => p.style))];
  filters.innerHTML = styles.map((s, i) => `<button class="wk-chip${i ? "" : " active"}" type="button" data-f="${esc(s)}" aria-pressed="${i === 0}">${esc(s)}</button>`).join("");
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  grid.innerHTML = projects.map((p, i) => `
    <button class="wk-card" type="button" data-i="${i}" data-style="${esc(p.style)}" aria-label="Open project: ${esc(p.title)}">
      <img src="${p.image}" alt="${esc(p.title)}, ${esc(p.style)} interior" loading="lazy" style="object-position:${p.pos || "center"}">
      <span class="wk-meta"><span><strong class="wk-title">${esc(p.title)}</strong><span>${esc(p.style)} · ${esc(p.place)}</span></span><span class="wk-open">${arrow}</span></span>
    </button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest(".wk-chip");
    if (!b)
      return;
    $$(".wk-chip", filters).forEach(x => {
      const on = x === b;
      x.classList.toggle("active", on);
      x.setAttribute("aria-pressed", on);
    });
    const f = b.dataset.f;
    grid.classList.toggle("is-filtered", f !== "All");
    $$(".wk-card", grid).forEach(c => c.hidden = f !== "All" && c.dataset.style !== f);
  });
 
  const lb = $("#lb");
  let cur = 0, lastFocus = null;
  const visible = () => $$(".wk-card", grid).filter(c => !c.hidden).map(c => +c.dataset.i);
  function fill(i) {
    const p = projects[i];
    cur = i;
    const img = $("#lbImg");
    img.style.backgroundImage = `url('${p.image}')`;
    img.style.backgroundPosition = p.pos || "center";
    img.setAttribute("aria-label", `${p.title}, ${p.style} interior`);
    $("#lbStyle").textContent = p.style;
    $("#lbStyle2").textContent = p.style;
    $("#lbTitle").textContent = p.title;
    $("#lbText").textContent = p.text;
    $("#lbPlace").textContent = p.place;
    $("#lbYear").textContent = p.year;
    $("#lbScope").textContent = p.scope;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    fill(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  }
  function step(d) {
    const v = visible();
    if (!v.length)
      return;
    fill(v[(v.indexOf(cur) + d + v.length) % v.length]);
  }
  grid.addEventListener("click", e => {
    const c = e.target.closest(".wk-card");
    if (c)
      openLb(+c.dataset.i);
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => {
    if (e.target === lb)
      closeLb();
  });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open"))
      return;
    if (e.key === "Escape")
      closeLb();
    if (e.key === "ArrowLeft")
      step(-1);
    if (e.key === "ArrowRight")
      step(1);
  });
 
  const val = k => {
    const a = $(`[data-contact="${k}"]`);
    return a ? a.querySelector("strong").textContent.trim() : "";
  };
  const href = k => {
    const a = $(`[data-contact="${k}"]`);
    return a ? a.getAttribute("href") : "#";
  };
  $$("[data-mirror]").forEach(a => {
    const k = a.dataset.mirror;
    a.textContent = val(k);
    a.href = href(k);
  });
 
  const form = $("#enquiryForm"), note = $("#eqNote");
  function message() {
    const g = id => $(id).value.trim();
    return [
      `Hello HUE, I'd like to talk about a project.`, ``,
      `Name: ${g("#eqName")}`, `Email: ${g("#eqEmail")}`, g("#eqPhone") ? `Phone: ${g("#eqPhone")}` : null,
      `Project: ${$("#eqType").value}`, `Budget (EGP): ${$("#eqBudget").value}`, ``, g("#eqMsg")
    ].filter(x => x !== null).join("\n");
  }
  function valid() {
    if (!$("#eqName").value.trim() || !/^\S+@\S+\.\S+$/.test($("#eqEmail").value.trim())) {
      note.textContent = "Please add your name and a valid email so we can reply.";
      (!$("#eqName").value.trim() ? $("#eqName") : $("#eqEmail")).focus();
      return false;
    }
    note.textContent = "";
    return true;
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!valid())
      return;
    const mail = href("email").replace("mailto:", "");
    location.href = `mailto:${mail}?subject=${encodeURIComponent("New project enquiry from " + $("#eqName").value.trim())}&body=${encodeURIComponent(message())}`;
    toast("Opening your email app…");
  });
  $("#eqWhats").addEventListener("click", () => {
    if (!valid())
      return;
    window.open(`${href("whatsapp")}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  });
})();
