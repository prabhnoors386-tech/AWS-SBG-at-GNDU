const LEAD_LINKEDIN_URL = "https://www.linkedin.com/in/prabhnoor-singh-723323278";
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    showToast("Copy manually: " + text);
  }
}

/* ============ 1. Dark / Light Glass Theme Toggle ============ */
(function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");
  const themeMeta = document.getElementById("themeColorMeta");

  function syncThemeUI() {
    const isLight = root.getAttribute("data-theme") === "light";
    if (label) label.textContent = isLight ? "Dark" : "Light";
    if (themeMeta) themeMeta.setAttribute("content", isLight ? "#eef2f9" : "#050508");
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(isLight));
  }

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    if (next === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem("aws-sbg-theme", next); } catch {}
    syncThemeUI();
  });

  syncThemeUI();
})();

/* ============ 2. Share Button ============ */
document.getElementById("shareBtn")?.addEventListener("click", async () => {
  const shareData = {
    title: "AWS Student Builder Group — GNDU Amritsar",
    text: "Events, Meetup RSVPs, and official links for AWS SBG at GNDU:",
    url: window.location.href
  };
  if (navigator.share) {
    try { await navigator.share(shareData); return; } catch (err) { if (err.name === "AbortError") return; }
  }
  copyText(window.location.href, "Copied page link");
});

/* ============ 3. Footer 3D Brushed Chrome Nameplate (2.6s Auto-Wait + Scroll/Drag Spin) ============ */
(function initChromeNameplate() {
  const plate = document.getElementById("footerNameplate");
  const inner = document.getElementById("nameplateInner");
  if (!plate || !inner) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HOLD_MS = 2600;
  const FLIP_MS = 950;

  let angle = 0;
  let velocity = 0;
  let dragging = false;
  let hovering = false;
  let lastY = 0;
  let totalDrag = 0;

  // Auto-flip state machine
  let autoHoldUntil = performance.now() + HOLD_MS;
  let flipping = false;
  let flipStart = 0;
  let flipFrom = 0;
  let flipTo = 180;
  let coasting = false;

  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function snapTo(target, now) {
    flipping = true;
    coasting = false;
    velocity = 0;
    flipStart = now;
    flipFrom = angle;
    flipTo = target;
  }

  plate.addEventListener("mouseenter", () => { hovering = true; });
  plate.addEventListener("mouseleave", () => { hovering = false; });

  // Scroll wheel directly spins the chrome plaque
  plate.addEventListener("wheel", (e) => {
    e.preventDefault();
    flipping = false;
    coasting = true;
    const impulse = Math.max(-22, Math.min(22, e.deltaY * 0.16));
    velocity += impulse;
    autoHoldUntil = performance.now() + HOLD_MS;
  }, { passive: false });

  // Drag / push to spin vertically, or tap to flip
  plate.addEventListener("pointerdown", (e) => {
    dragging = true;
    flipping = false;
    coasting = false;
    velocity = 0;
    lastY = e.clientY;
    totalDrag = 0;
    plate.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dy = e.clientY - lastY;
    lastY = e.clientY;
    totalDrag += Math.abs(dy);
    angle -= dy * 1.15;
    velocity = -dy * 0.9;
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    plate.classList.remove("dragging");
    const now = performance.now();
    if (totalDrag < 6) {
      const nearest = Math.round(angle / 180) * 180;
      snapTo(nearest + 180, now);
    } else {
      coasting = true;
    }
    autoHoldUntil = now + HOLD_MS;
  });

  plate.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const nearest = Math.round(angle / 180) * 180;
      snapTo(nearest + 180, performance.now());
    }
  });

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTime) / 16.667, 3);
    lastTime = now;

    if (!dragging) {
      if (coasting) {
        angle += velocity * dt;
        velocity *= Math.pow(0.91, dt);
        if (Math.abs(velocity) < 0.45) {
          const nearest = Math.round(angle / 180) * 180;
          snapTo(nearest, now);
        }
      } else if (flipping) {
        const p = Math.min(1, (now - flipStart) / FLIP_MS);
        angle = flipFrom + (flipTo - flipFrom) * easeInOut(p);
        if (p >= 1) {
          angle = flipTo;
          flipping = false;
          autoHoldUntil = now + HOLD_MS;
        }
      } else if (!reducedMotion && !hovering && now >= autoHoldUntil) {
        const nearest = Math.round(angle / 180) * 180;
        snapTo(nearest + 180, now);
      }
    }

    inner.style.transform = `rotateX(${angle.toFixed(2)}deg)`;
    // Live metallic chrome light sheen moves across the surface as it tilts
    const sheen = 50 + Math.sin((angle * Math.PI) / 180) * 42;
    plate.style.setProperty("--sheen-x", `${sheen.toFixed(1)}%`);

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();

/* ============ 4. Continuous Terminal Dots -> Cloud -> a · w · s Morph ============ */
(function initContinuousMorph() {
  const btn = document.getElementById("termMorphBtn");
  const cloud = document.getElementById("cloudPath");
  const awsGroup = document.getElementById("awsGroup");
  const letters = [document.getElementById("awsA"), document.getElementById("awsW"), document.getElementById("awsS")];
  const smile = document.getElementById("awsSmile");
  const arrow = document.getElementById("awsArrow");
  const dots = [document.getElementById("dot0"), document.getElementById("dot1"), document.getElementById("dot2")];
  if (!btn || !cloud || dots.some((d) => !d)) return;

  const rest = [{ x: 12, y: 13 }, { x: 26, y: 13 }, { x: 40, y: 13 }];
  const cloudLen = cloud.getTotalLength();
  const smileLen = smile.getTotalLength();
  const arrowLen = arrow.getTotalLength();

  cloud.style.strokeDasharray = cloudLen;
  cloud.style.strokeDashoffset = cloudLen;
  smile.style.strokeDasharray = smileLen;
  smile.style.strokeDashoffset = smileLen;
  arrow.style.strokeDasharray = arrowLen;
  arrow.style.strokeDashoffset = arrowLen;

  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  const T_WAVE_1 = 2000, T_TO_CLOUD = 2550, T_ORBIT = 4550, T_FROM_CLOUD = 5200, T_WAVE_2 = 6400, T_AWS_IN = 9700, T_AWS_OUT = 10600;
  let startTime = performance.now();
  let wiggledThisCycle = false;

  btn.addEventListener("click", () => {
    const now = performance.now();
    const elapsed = (now - startTime) % T_AWS_OUT;
    if (elapsed < T_TO_CLOUD) startTime = now - T_WAVE_1;
    else if (elapsed < T_WAVE_2) { startTime = now - T_WAVE_2; wiggledThisCycle = false; }
    else { startTime = now; wiggledThisCycle = false; }
  });

  function setDot(i, x, y, r, opacity = 1) {
    dots[i].setAttribute("cx", x.toFixed(2));
    dots[i].setAttribute("cy", y.toFixed(2));
    dots[i].setAttribute("r", Math.max(0, r).toFixed(2));
    dots[i].style.opacity = opacity;
  }
  function resetCloud() { cloud.style.opacity = 0; cloud.style.fillOpacity = 0; cloud.style.strokeDashoffset = cloudLen; }
  function resetAws() {
    letters.forEach((el) => el.classList.remove("show"));
    smile.style.opacity = 0; smile.style.strokeDashoffset = smileLen;
    arrow.style.opacity = 0; arrow.style.strokeDashoffset = arrowLen;
    awsGroup.classList.remove("wiggle"); wiggledThisCycle = false;
  }

  function frame(now) {
    const elapsed = (now - startTime) % T_AWS_OUT;
    if (elapsed < T_WAVE_1) {
      resetCloud(); resetAws();
      const sec = elapsed / 1000;
      dots.forEach((_, i) => setDot(i, rest[i].x, rest[i].y + Math.sin(sec * 7.2 - i * 0.9) * 3.4, 3.6, 1));
    } else if (elapsed < T_TO_CLOUD) {
      resetAws();
      const p = easeInOut((elapsed - T_WAVE_1) / (T_TO_CLOUD - T_WAVE_1));
      cloud.style.opacity = p * 0.85; cloud.style.strokeDashoffset = cloudLen;
      dots.forEach((_, i) => {
        const pt = cloud.getPointAtLength((i / 3) * cloudLen);
        setDot(i, lerp(rest[i].x, pt.x, p), lerp(rest[i].y, pt.y, p), lerp(3.6, 2.5, p), 1);
      });
    } else if (elapsed < T_ORBIT) {
      const p = (elapsed - T_TO_CLOUD) / (T_ORBIT - T_TO_CLOUD);
      const ep = easeInOut(p);
      cloud.style.opacity = 1;
      cloud.style.strokeDashoffset = cloudLen * (1 - easeInOut(clamp01(p * 1.45)));
      cloud.style.fillOpacity = clamp01((p - 0.55) / 0.35) * 0.9;
      dots.forEach((_, i) => {
        const pt = cloud.getPointAtLength(((i / 3 + ep * 1.2) % 1) * cloudLen);
        setDot(i, pt.x, pt.y, 2.5, 1);
      });
    } else if (elapsed < T_FROM_CLOUD) {
      const p = easeInOut((elapsed - T_ORBIT) / (T_FROM_CLOUD - T_ORBIT));
      cloud.style.opacity = 1 - p; cloud.style.fillOpacity = (1 - p) * 0.9; cloud.style.strokeDashoffset = -cloudLen * p * 0.4;
      dots.forEach((_, i) => {
        const pt = cloud.getPointAtLength(((i / 3 + 0.2) % 1) * cloudLen);
        setDot(i, lerp(pt.x, rest[i].x, p), lerp(pt.y, rest[i].y, p), lerp(2.5, 3.6, p), 1);
      });
    } else if (elapsed < T_WAVE_2) {
      resetCloud();
      const sec = (elapsed - T_FROM_CLOUD) / 1000;
      dots.forEach((_, i) => setDot(i, rest[i].x, rest[i].y + Math.sin(sec * 8 - i * 0.85) * 3.0, 3.6, 1));
    } else if (elapsed < T_AWS_IN) {
      resetCloud();
      const t = elapsed - T_WAVE_2;
      const steps = [0, 340, 680];
      dots.forEach((_, i) => {
        const local = t - steps[i];
        if (local < 0) { setDot(i, rest[i].x, rest[i].y, 3.6, 1); letters[i].classList.remove("show"); }
        else if (local < 220) {
          const p = local / 220;
          setDot(i, rest[i].x, rest[i].y - 1.5 * p, p < 0.4 ? lerp(3.6, 4.9, p / 0.4) : lerp(4.9, 0, (p - 0.4) / 0.6), 1 - p);
          if (p > 0.35) letters[i].classList.add("show");
        } else { setDot(i, rest[i].x, rest[i].y, 0, 0); letters[i].classList.add("show"); }
      });
      const smileP = clamp01((t - 960) / 420);
      smile.style.opacity = smileP > 0 ? 1 : 0; smile.style.strokeDashoffset = smileLen * (1 - easeInOut(smileP));
      const arrowP = clamp01((t - 1300) / 220);
      arrow.style.opacity = arrowP > 0 ? 1 : 0; arrow.style.strokeDashoffset = arrowLen * (1 - easeInOut(arrowP));
      if (t > 1540 && !wiggledThisCycle) { wiggledThisCycle = true; awsGroup.classList.add("wiggle"); }
    } else {
      const t = elapsed - T_AWS_IN;
      const retractP = clamp01(t / 320);
      smile.style.opacity = 1 - retractP; arrow.style.opacity = 1 - retractP; awsGroup.classList.remove("wiggle");
      [120, 280, 440].forEach((step, i) => {
        const p = clamp01((t - step) / 260);
        if (p > 0.15) letters[i].classList.remove("show");
        setDot(i, rest[i].x, rest[i].y, 3.6 * easeInOut(p), p);
      });
    }
    requestAnimationFrame(frame);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(frame);
})();

/* ============ 5. Explorer Tabs (AWS Services Roller + Free Courses) ============ */
(function initExplorer() {
  const tabServices = document.getElementById("tabServices");
  const tabCourses = document.getElementById("tabCourses");
  const panelServices = document.getElementById("panelServices");
  const panelCourses = document.getElementById("panelCourses");
  const coursesList = document.getElementById("coursesList");

  const DEFAULT_COURSES = [
    {
      name: "AWS Cloud Practitioner Essentials",
      provider: "AWS Skill Builder · Free",
      accent: "orange",
      desc: "Official 6-hour foundational cloud course covering core AWS services, security, and pricing.",
      url: "https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials"
    },
    {
      name: "AWS Cloud Quest: Cloud Practitioner",
      provider: "3D Role-Playing Game · Free",
      accent: "green",
      desc: "Interactive 3D city game where you solve real cloud architecture challenges hands-on.",
      url: "https://aws.amazon.com/training/digital/aws-cloud-quest/"
    },
    {
      name: "AWS Skill Builder (600+ Free Courses)",
      provider: "Self-Paced Learning · Free",
      accent: "blue",
      desc: "Browse official digital courses on GenAI, Bedrock, Serverless, Security, and DevOps.",
      url: "https://skillbuilder.aws/"
    },
    {
      name: "AWS Educate — Student Cloud Badges",
      provider: "No Credit Card Needed · Free",
      accent: "purple",
      desc: "Beginner-friendly student labs and shareable digital badges with built-in sandbox access.",
      url: "https://aws.amazon.com/education/awseducate/"
    },
    {
      name: "AWS Workshops",
      provider: "Step-by-Step Build Guides · Free",
      accent: "pink",
      desc: "Hands-on project guides created by AWS teams for building real cloud and AI apps.",
      url: "https://workshops.aws/"
    }
  ];

  const courses = Array.isArray(window.AWS_COURSES) ? window.AWS_COURSES : DEFAULT_COURSES;
  if (coursesList) {
    coursesList.innerHTML = "";
    courses.forEach((c) => {
      const a = document.createElement("a");
      a.className = `course-item t-${c.accent || "green"}`;
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `
        <div class="topic-tile-top">
          <span class="topic-cat">${c.provider}</span>
          <span class="topic-arrow">Start Free ↗</span>
        </div>
        <div class="topic-name">${c.name}</div>
        <div class="topic-short">${c.desc}</div>
      `;
      coursesList.appendChild(a);
    });
  }

  function setTab(which) {
    const showServices = which === "services";
    tabServices?.classList.toggle("active", showServices);
    tabCourses?.classList.toggle("active", !showServices);
    tabServices?.setAttribute("aria-selected", String(showServices));
    tabCourses?.setAttribute("aria-selected", String(!showServices));
    if (panelServices) panelServices.hidden = !showServices;
    if (panelCourses) panelCourses.hidden = showServices;
  }

  tabServices?.addEventListener("click", () => setTab("services"));
  tabCourses?.addEventListener("click", () => setTab("courses"));

  const topics = Array.isArray(window.AWS_TOPICS) ? window.AWS_TOPICS : [];
  const viewport = document.getElementById("rollerViewport");
  const track = document.getElementById("rollerTrack");
  const toggleBtn = document.getElementById("rollerToggleBtn");
  const countLabel = document.getElementById("topicCountLabel");

  const modal = document.getElementById("topicModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalLevel = document.getElementById("modalLevel");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalBuild = document.getElementById("modalBuild");
  const modalTags = document.getElementById("modalTags");
  const modalDocsLink = document.getElementById("modalDocsLink");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  if (!viewport || !track || topics.length === 0) return;

  if (countLabel) countLabel.textContent = `AWS & Cloud Explorer · ${topics.length} Topics`;

  function createTile(topic) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `topic-tile t-${topic.accent || "orange"}`;
    btn.dataset.topicId = topic.id;
    btn.innerHTML = `
      <div class="topic-tile-top">
        <span class="topic-cat">${topic.category} · ${topic.level || "Cloud"}</span>
        <span class="topic-arrow">Read ↗</span>
      </div>
      <div class="topic-name">${topic.name}</div>
      <div class="topic-short">${topic.short}</div>
    `;
    return btn;
  }

  track.innerHTML = "";
  [...topics, ...topics].forEach((topic) => track.appendChild(createTile(topic)));

  let offset = 0, velocity = 0, userPaused = false, isHovering = false, isDragging = false;
  let dragStartY = 0, lastPointerY = 0, didDrag = false, manualUntil = 0, activeTopicIndex = 0, modalOpen = false;
  const wrap = (val, span) => (span <= 0 ? 0 : ((val % span) + span) % span);

  function renderModal(index) {
    activeTopicIndex = ((index % topics.length) + topics.length) % topics.length;
    const t = topics[activeTopicIndex];
    modalCategory.textContent = t.category;
    modalLevel.textContent = t.level || "Cloud";
    modalTitle.textContent = t.name;
    modalSubtitle.textContent = t.short;
    modalSummary.textContent = t.summary;
    modalBuild.textContent = t.buildIdea;
    modalDocsLink.href = t.docsUrl || "https://aws.amazon.com/";
    modalTags.innerHTML = "";
    (t.tags || []).forEach((tag) => {
      const span = document.createElement("span");
      span.className = "pill";
      span.textContent = tag;
      modalTags.appendChild(span);
    });
  }

  function openModalById(id) {
    const idx = topics.findIndex((t) => t.id === id);
    if (idx === -1) return;
    renderModal(idx);
    modalOpen = true;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => modal.classList.add("open"));
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    setTimeout(() => { if (!modalOpen) modal.hidden = true; }, 200);
  }

  modalCloseBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modalPrevBtn?.addEventListener("click", () => renderModal(activeTopicIndex - 1));
  modalNextBtn?.addEventListener("click", () => renderModal(activeTopicIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!modalOpen) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(activeTopicIndex - 1);
    if (e.key === "ArrowRight") renderModal(activeTopicIndex + 1);
  });

  toggleBtn?.addEventListener("click", () => {
    userPaused = !userPaused;
    toggleBtn.textContent = userPaused ? "Play" : "Pause";
    toggleBtn.setAttribute("aria-pressed", String(userPaused));
  });

  viewport.addEventListener("mouseenter", () => { isHovering = true; });
  viewport.addEventListener("mouseleave", () => { isHovering = false; });
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    velocity += e.deltaY * 0.24;
    manualUntil = performance.now() + 1100;
  }, { passive: false });

  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); velocity += 14; manualUntil = performance.now() + 900; }
    else if (e.key === "ArrowUp") { e.preventDefault(); velocity -= 14; manualUntil = performance.now() + 900; }
  });

  viewport.addEventListener("pointerdown", (e) => {
    isDragging = true; didDrag = false; dragStartY = lastPointerY = e.clientY; velocity = 0;
    viewport.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const delta = lastPointerY - e.clientY; lastPointerY = e.clientY;
    if (Math.abs(e.clientY - dragStartY) > 6) didDrag = true;
    offset += delta; velocity = delta * 0.85; manualUntil = performance.now() + 1200;
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove("dragging");
    setTimeout(() => { didDrag = false; }, 50);
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  viewport.addEventListener("click", (e) => {
    if (didDrag) return;
    const tile = e.target.closest(".topic-tile");
    if (tile) openModalById(tile.dataset.topicId);
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min((now - lastTime) / 16.667, 3);
    lastTime = now;
    const half = track.scrollHeight / 2;

    if (!isDragging && !panelServices?.hidden) {
      if (Math.abs(velocity) > 0.05) {
        offset += velocity * dt;
        velocity *= Math.pow(0.91, dt);
      } else {
        velocity = 0;
        if (!reducedMotion && !userPaused && !modalOpen && !isHovering && now > manualUntil) {
          offset += 0.36 * dt;
        }
      }
    }

    offset = wrap(offset, half);
    track.style.transform = `translate3d(0, ${-offset.toFixed(2)}px, 0)`;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();

/* ============ 6. Core Team Renderer (5+ Dynamic Members from team.js) ============ */
(function initCoreTeam() {
  const grid = document.getElementById("teamGrid");
  const note = document.getElementById("teamCountNote");
  const team = Array.isArray(window.CORE_TEAM) ? window.CORE_TEAM : [];
  if (!grid || team.length === 0) return;

  if (note) note.textContent = `${team.length} Core Builders · GNDU`;
  grid.innerHTML = "";

  team.forEach((m) => {
    const card = document.createElement("article");
    card.className = `team-card glass t-${m.accent || "orange"}`;

    const top = document.createElement("div");
    top.className = "team-top";

    const avatar = document.createElement("div");
    avatar.className = "team-avatar";
    const span = document.createElement("span");
    span.textContent = m.initials || (m.name || "SB").slice(0, 2).toUpperCase();
    avatar.appendChild(span);

    if (m.photo) {
      const img = new Image();
      img.alt = m.name;
      img.onload = () => {
        avatar.classList.add("has-photo");
        avatar.appendChild(img);
      };
      img.src = m.photo;
    }

    const info = document.createElement("div");
    info.innerHTML = `
      <span class="team-role">${m.title}</span>
      <div class="team-name">${m.name}</div>
      <div class="team-focus">${m.focus || ""}</div>
    `;

    top.append(avatar, info);
    card.appendChild(top);

    const links = document.createElement("div");
    links.className = "team-links";
    if (m.linkedin) {
      const a = document.createElement("a");
      a.className = "btn btn-sm";
      a.href = m.linkedin;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "LinkedIn ↗";
      links.appendChild(a);
    }
    if (m.github) {
      const a = document.createElement("a");
      a.className = "btn btn-sm";
      a.href = m.github;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "GitHub ↗";
      links.appendChild(a);
    }
    if (!m.linkedin && !m.github) {
      const tag = document.createElement("span");
      tag.className = "meta-mono";
      tag.textContent = "AWS SBG · GNDU Core";
      links.appendChild(tag);
    }

    card.appendChild(links);
    grid.appendChild(card);
  });
})();

/* ============ 7. 3D Shaded Earth -> Clickable GNDU Pin -> B&W Crest ASCII Morph ============ */
(function initDottedEarthMap() {
  const overlay = document.getElementById("globeOverlay");
  const canvas = document.getElementById("globeCanvas");
  const stageText = document.getElementById("globeStageText");
  const caption = document.getElementById("globeCaption");
  const progressBar = document.getElementById("globeProgressBar");
  const reveal = document.getElementById("globeReveal");
  const closeBtn = document.getElementById("globeCloseBtn");
  const replayBtn = document.getElementById("globeReplayBtn");
  const exploreBtn = document.getElementById("globeExploreBtn");
  const triggers = document.querySelectorAll("[data-launch-globe]");
  if (!overlay || !canvas) return;

  const ctx = canvas.getContext("2d");

  const CONTINENTS = [
    [[26,41],[35,37],[42,37],[48,30],[56,26],[60,25],[67,24],[69,22],[72,21],[73,19],[75,13],[77,8],[80,10],[82,16],[86,20],[89,22],[92,21],[95,16],[98,15],[100,7],[104,2],[103,12],[108,12],[109,17],[106,21],[114,22],[120,25],[122,31],[119,35],[122,39],[126,35],[129,35],[130,41],[135,44],[141,53],[156,51],[162,60],[178,66],[160,70],[135,72],[105,76],[85,73],[70,71],[60,69],[44,67],[30,70],[20,69],[10,63],[5,60],[10,54],[2,51],[-5,48],[-9,43],[-9,37],[-5,36],[3,42],[10,44],[15,38],[20,40],[23,37],[26,41]],
    [[35,30],[42,32],[50,29],[59,22],[53,16],[44,12],[40,18],[35,28],[35,30]],
    [[-17,15],[-13,28],[-6,36],[10,37],[15,32],[25,31],[32,31],[38,22],[43,12],[51,11],[41,-2],[40,-15],[35,-25],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[-5,5],[-16,11],[-17,15]],
    [[-168,66],[-156,71],[-135,70],[-110,69],[-85,68],[-64,60],[-55,52],[-66,44],[-75,35],[-81,25],[-84,30],[-97,26],[-95,18],[-87,21],[-83,10],[-78,8],[-85,11],[-92,15],[-105,20],[-112,28],[-117,32],[-124,42],[-130,54],[-145,60],[-160,56],[-168,66]],
    [[-78,9],[-70,12],[-60,8],[-50,0],[-35,-6],[-38,-14],[-42,-23],[-53,-34],[-65,-42],[-68,-55],[-74,-52],[-73,-38],[-71,-18],[-81,-5],[-78,9]],
    [[114,-22],[122,-18],[131,-12],[136,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[131,-32],[115,-34],[113,-26],[114,-22]],
    [[-52,60],[-42,60],[-22,70],[-20,81],[-45,83],[-68,77],[-55,68],[-52,60]],
    [[-6,50],[2,51],[0,54],[-3,58],[-6,57],[-6,50]],
    [[130,31],[135,34],[141,36],[145,44],[140,42],[136,37],[130,33],[130,31]]
  ];

  const GLOBAL_HUBS = [
    { lon: -122.3, lat: 47.6 }, { lon: -74.0, lat: 40.7 }, { lon: -46.6, lat: -23.5 },
    { lon: -0.1, lat: 51.5 }, { lon: 13.4, lat: 52.5 }, { lon: 3.4, lat: 6.5 },
    { lon: 55.3, lat: 25.2 }, { lon: 77.6, lat: 13.0 }, { lon: 103.8, lat: 1.3 },
    { lon: 139.7, lat: 35.7 }, { lon: 151.2, lat: -33.9 }
  ];
  const GNDU = { lon: 74.824, lat: 31.634 };
  const DEG = Math.PI / 180;

  // Subtle background starfield
  const STARS = Array.from({ length: 110 }, (_, i) => ({
    x: ((i * 73.13) % 100) / 100,
    y: ((i * 41.77) % 100) / 100,
    r: (i % 3 === 0 ? 1.4 : 0.8),
    a: 0.22 + ((i * 19) % 50) / 100
  }));

  function inPoly(lon, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi)) inside = !inside;
    }
    return inside;
  }

  const isLand = (lon, lat) => CONTINENTS.some((c) => inPoly(lon, lat, c));

  // Denser Fibonacci dot-matrix Earth
  const DOTS = [];
  const TOTAL = 3400;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < TOTAL; i++) {
    const y = 1 - (i / (TOTAL - 1)) * 2;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (((i * GOLDEN * 180) / Math.PI + 180) % 360) - 180;
    const land = isLand(lon, lat);
    const inIndia = land && lon >= 68 && lon <= 90 && lat >= 8 && lat <= 36;
    if (land || i % 6 === 0) DOTS.push({ lonRad: lon * DEG, latRad: lat * DEG, land, inIndia });
  }

  // Great-circle arcs from global AWS hubs into GNDU
  const toVec = (lo, la) => {
    const lr = lo * DEG, ar = la * DEG;
    return [Math.cos(ar) * Math.cos(lr), Math.cos(ar) * Math.sin(lr), Math.sin(ar)];
  };
  const gnduVec = toVec(GNDU.lon, GNDU.lat);
  const ARCS = GLOBAL_HUBS.slice(0, 7).map((hub) => {
    const v0 = toVec(hub.lon, hub.lat);
    const pts = [];
    for (let s = 0; s <= 24; s++) {
      const t = s / 24;
      const x = v0[0] * (1 - t) + gnduVec[0] * t;
      const y = v0[1] * (1 - t) + gnduVec[1] * t;
      const z = v0[2] * (1 - t) + gnduVec[2] * t;
      const len = Math.hypot(x, y, z) || 1;
      pts.push({
        lonRad: Math.atan2(y / len, x / len),
        latRad: Math.asin(Math.max(-1, Math.min(1, z / len))),
        alt: 1 + Math.sin(t * Math.PI) * 0.16
      });
    }
    return pts;
  });

  let rafId = null;
  let isOpen = false;
  let isIntroMode = false;
  let isDissolving = false;
  let dissolveStart = 0;
  let animElapsed = 0;
  let lastFrameTime = 0;

  let freeExplore = false;
  let curLonDeg = -85;
  let curLatDeg = 14;
  let curZoom = 1;
  let draggingGlobe = false;
  let pointerDownX = 0, pointerDownY = 0, lastDragX = 0, lastDragY = 0;
  let pinScreen = { x: -999, y: -999, visible: false };

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function project(lonRad, latRad, rotLonRad, rotLatRad, alt = 1) {
    const dLam = lonRad - rotLonRad;
    const cosPhi = Math.cos(latRad);
    const x1 = cosPhi * Math.sin(dLam) * alt;
    const y1 = Math.sin(latRad) * alt;
    const z1 = cosPhi * Math.cos(dLam) * alt;
    const cosR = Math.cos(rotLatRad), sinR = Math.sin(rotLatRad);
    return { x: x1, y: y1 * cosR - z1 * sinR, z: y1 * sinR + z1 * cosR };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Smooth GNDU Crest -> Grow -> Black & White -> ASCII Watermark -> Frontend Drop
  function triggerDissolveToHub() {
    if (isDissolving) return;
    isDissolving = true;
    dissolveStart = performance.now();

    // Step 1: Pop crest cleanly with metallic shine
    reveal.classList.remove("bw-grow", "expanding");
    reveal.classList.add("show");

    // Step 2: Grow crest & desaturate to crisp B&W
    setTimeout(() => {
      reveal.classList.add("bw-grow");
    }, 450);

    // Step 3: Blend into the real GNDU ASCII background watermark
    setTimeout(() => {
      reveal.classList.add("expanding");
      overlay.classList.add("dissolving");
      document.body.classList.add("ascii-lock");
      document.documentElement.classList.remove("intro-pending");
      document.body.classList.remove("frontend-exiting");
    }, 980);

    // Step 4: Drop all frontend tiles/cards in cleanly over the ASCII watermark
    setTimeout(() => {
      document.body.classList.remove("ascii-lock", "dropping");
      void document.body.offsetWidth;
      document.body.classList.add("dropping");
      setTimeout(() => document.body.classList.remove("dropping"), 1050);
    }, 1360);

    setTimeout(() => {
      isOpen = false;
      isDissolving = false;
      cancelAnimationFrame(rafId);
      overlay.classList.remove("open", "dissolving");
      document.body.classList.remove("modal-open");
      setTimeout(() => {
        if (!isOpen) {
          overlay.hidden = true;
          reveal.classList.remove("show", "bw-grow", "expanding");
        }
      }, 360);
    }, 1680);
  }

  function drawFrame(now) {
    if (!isOpen) return;
    const dt = Math.min(now - lastFrameTime, 50);
    lastFrameTime = now;
    if (!isDissolving) animElapsed += dt;

    const w = window.innerWidth, h = window.innerHeight;
    const cx = w / 2, cy = h / 2;
    const baseR = Math.min(w, h) * 0.32;
    ctx.clearRect(0, 0, w, h);

    const pSpin = clamp01(animElapsed / 1500);
    const pZoom = clamp01((animElapsed - 1500) / 800);
    const totalP = clamp01(animElapsed / 2500);
    if (progressBar) progressBar.style.width = `${(totalP * 100).toFixed(1)}%`;

    if (freeExplore && !draggingGlobe) {
      curLonDeg += dt * 0.008;
    } else if (!freeExplore) {
      if (animElapsed < 1500) {
        curLonDeg = lerp(-85, 56, easeInOutCubic(pSpin));
        curLatDeg = lerp(12, 24, easeInOutCubic(pSpin));
        curZoom = 1;
        if (stageText) stageText.textContent = "GLOBAL AWS NETWORK · 2,300+ STUDENT BUILDER GROUPS";
        if (caption) caption.textContent = "Scanning global chapters → India...";
      } else {
        const z = easeOutCubic(pZoom);
        curLonDeg = lerp(56, GNDU.lon, z);
        curLatDeg = lerp(24, GNDU.lat, z);
        curZoom = lerp(1, 2.05, z);
        if (stageText) stageText.textContent = "INDIA → PUNJAB → AMRITSAR (31.63° N, 74.82° E)";
        if (caption) caption.textContent = "Click the glowing GNDU pin for crest · Click anywhere else to hide · Drag to spin";
      }
    }

    const radius = baseR * curZoom;
    const rotLonRad = curLonDeg * DEG, rotLatRad = curLatDeg * DEG;
    const dissolveP = isDissolving ? clamp01((now - dissolveStart) / 950) : 0;
    const globeAlpha = 1 - dissolveP;

    if (globeAlpha > 0.02) {
      // Subtle twinkling starfield
      STARS.forEach((s, idx) => {
        const tw = 0.65 + 0.35 * Math.sin(now * 0.002 + idx);
        ctx.fillStyle = `rgba(226, 232, 240, ${(s.a * tw * globeAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Atmospheric blue outer rim glow
      const atm = ctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 1.25);
      atm.addColorStop(0, `rgba(56, 189, 248, ${0.24 * globeAlpha})`);
      atm.addColorStop(0.55, `rgba(14, 116, 244, ${0.11 * globeAlpha})`);
      atm.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = atm;
      ctx.beginPath(); ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2); ctx.fill();

      // 3D shaded ocean sphere (daylight highlight -> deep space shadow)
      const ocean = ctx.createRadialGradient(
        cx - radius * 0.32, cy - radius * 0.28, radius * 0.08,
        cx, cy, radius
      );
      ocean.addColorStop(0, `rgba(28, 86, 162, ${0.96 * globeAlpha})`);
      ocean.addColorStop(0.55, `rgba(11, 36, 78, ${0.98 * globeAlpha})`);
      ocean.addColorStop(1, `rgba(3, 9, 24, ${0.99 * globeAlpha})`);
      ctx.fillStyle = ocean;
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();

      // Subtle latitude & longitude gridlines
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = `rgba(148, 210, 255, ${0.09 * globeAlpha})`;
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lon * DEG, lat * DEG, rotLonRad, rotLatRad);
          if (p.z < 0) { started = false; continue; }
          const sx = cx + p.x * radius, sy = cy - p.y * radius;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(lon * DEG, lat * DEG, rotLonRad, rotLatRad);
          if (p.z < 0) { started = false; continue; }
          const sx = cx + p.x * radius, sy = cy - p.y * radius;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Continent dot-matrix with realistic limb shading
      for (let i = 0; i < DOTS.length; i++) {
        const d = DOTS[i];
        const p = project(d.lonRad, d.latRad, rotLonRad, rotLatRad);
        if (p.z < -0.02) continue;
        const sx = cx + p.x * radius, sy = cy - p.y * radius;
        const depth = clamp01((p.z + 0.02) / 1.02);

        if (d.inIndia) {
          ctx.fillStyle = `rgba(255, ${Math.round(lerp(185, 118, pZoom))}, 48, ${depth * globeAlpha})`;
          ctx.beginPath(); ctx.arc(sx, sy, (1.6 + depth * 1.45) * lerp(1, 1.25, pZoom), 0, Math.PI * 2); ctx.fill();
        } else if (d.land) {
          ctx.fillStyle = `rgba(134, 239, 172, ${(0.24 + depth * 0.60) * globeAlpha})`;
          ctx.beginPath(); ctx.arc(sx, sy, 1.15 + depth * 1.05, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(148, 197, 255, ${depth * 0.14 * globeAlpha})`;
          ctx.fillRect(sx, sy, 1, 1);
        }
      }

      // Glowing curved connection arcs into GNDU
      ctx.lineWidth = 1.25;
      ARCS.forEach((arc, ai) => {
        ctx.beginPath();
        let started = false;
        const limit = freeExplore ? arc.length : Math.max(2, Math.floor(arc.length * clamp01(pSpin * 1.35)));
        for (let s = 0; s < limit; s++) {
          const pt = project(arc[s].lonRad, arc[s].latRad, rotLonRad, rotLatRad, arc[s].alt);
          if (pt.z < 0) { started = false; continue; }
          const sx = cx + pt.x * radius, sy = cy - pt.y * radius;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = ai % 2 === 0
          ? `rgba(255, 122, 26, ${0.42 * globeAlpha})`
          : `rgba(56, 189, 248, ${0.34 * globeAlpha})`;
        ctx.stroke();
      });

      // Global AWS SBG hubs
      GLOBAL_HUBS.forEach((hub, idx) => {
        const p = project(hub.lon * DEG, hub.lat * DEG, rotLonRad, rotLatRad);
        if (p.z <= 0.05) return;
        const sx = cx + p.x * radius, sy = cy - p.y * radius;
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.005 + idx);
        ctx.fillStyle = `rgba(102, 232, 61, ${(0.55 + pulse * 0.4) * globeAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, 2.3 + pulse * 1.1, 0, Math.PI * 2); ctx.fill();
      });

      // Clickable GNDU Amritsar pin + radar rings
      const gp = project(GNDU.lon * DEG, GNDU.lat * DEG, rotLonRad, rotLatRad);
      if (gp.z > 0.04) {
        const gx = cx + gp.x * radius, gy = cy - gp.y * radius;
        pinScreen = { x: gx, y: gy, visible: true };
        const ringPhase = (now % 1300) / 1300;

        ctx.strokeStyle = `rgba(255, 98, 0, ${(1 - ringPhase) * 0.9 * globeAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(gx, gy, 7 + ringPhase * lerp(22, 46, pZoom), 0, Math.PI * 2); ctx.stroke();

        const glow = ctx.createRadialGradient(gx, gy, 1, gx, gy, 24);
        glow.addColorStop(0, `rgba(255, 220, 160, ${globeAlpha})`);
        glow.addColorStop(0.4, `rgba(255, 98, 0, ${0.75 * globeAlpha})`);
        glow.addColorStop(1, "rgba(255, 98, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(gx, gy, 24, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#fff7ed";
        ctx.beginPath(); ctx.arc(gx, gy, 4.5, 0, Math.PI * 2); ctx.fill();

        if (!reveal.classList.contains("show")) {
          ctx.font = '700 12px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(255, 194, 138, ${globeAlpha})`;
          ctx.fillText("📍 GNDU · AMRITSAR (CLICK)", gx + 14, gy - 8);
        }
      } else {
        pinScreen.visible = false;
      }
    }

    // Cached first-visit startup intro triggers B&W crest -> ASCII morph automatically at ~2.35s
    if (isIntroMode && !isDissolving && animElapsed >= 2350) {
      triggerDissolveToHub();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startSequence({ explore = false } = {}) {
    isDissolving = false;
    freeExplore = explore;
    animElapsed = 0;
    lastFrameTime = performance.now();
    overlay.classList.remove("dissolving");
    reveal.classList.remove("show", "bw-grow", "expanding");
    if (explore) {
      curZoom = 1.05;
      if (stageText) stageText.textContent = "EXPLORE GLOBE · DRAG TO SPIN · CLICK GNDU PIN";
      if (caption) caption.textContent = "Click the glowing GNDU pin to open crest · Click anywhere else to hide";
    }
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(drawFrame);
  }

  function openGlobe({ intro = false } = {}) {
    isIntroMode = intro;
    if (!intro) document.body.classList.add("frontend-exiting");
    setTimeout(() => {
      isOpen = true;
      overlay.hidden = false;
      document.body.classList.add("modal-open");
      resize();
      requestAnimationFrame(() => overlay.classList.add("open"));
      startSequence({ explore: false });
    }, intro ? 0 : 220);
  }

  // Smooth drag without ever pausing or locking the globe
  canvas.addEventListener("pointerdown", (e) => {
    if (isDissolving) return;
    draggingGlobe = true;
    pointerDownX = lastDragX = e.clientX;
    pointerDownY = lastDragY = e.clientY;
    canvas.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!draggingGlobe) return;
    const dx = e.clientX - lastDragX;
    const dy = e.clientY - lastDragY;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) {
      freeExplore = true;
      curLonDeg -= dx * (0.38 / curZoom);
      curLatDeg = Math.max(-75, Math.min(75, curLatDeg + dy * (0.34 / curZoom)));
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (!draggingGlobe) return;
    draggingGlobe = false;
    canvas.classList.remove("dragging");

    // Clean click (not drag): click pin -> open GNDU crest; click anywhere else -> close crest
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) <= 6) {
      const hitPin = pinScreen.visible && Math.hypot(e.clientX - pinScreen.x, e.clientY - pinScreen.y) <= 36;
      if (hitPin) {
        reveal.classList.remove("bw-grow", "expanding");
        reveal.classList.add("show");
      } else {
        reveal.classList.remove("show", "bw-grow");
      }
    }
  });

  canvas.addEventListener("wheel", (e) => {
    if (!isOpen || isDissolving) return;
    e.preventDefault();
    freeExplore = true;
    curZoom = Math.max(0.75, Math.min(2.7, curZoom - e.deltaY * 0.0012));
  }, { passive: false });

  triggers.forEach((btn) => btn.addEventListener("click", () => openGlobe({ intro: false })));
  closeBtn?.addEventListener("click", () => triggerDissolveToHub());
  replayBtn?.addEventListener("click", () => { isIntroMode = false; startSequence({ explore: false }); });
  exploreBtn?.addEventListener("click", () => { isIntroMode = false; startSequence({ explore: true }); });
  window.addEventListener("resize", () => { if (isOpen) resize(); });
  document.addEventListener("keydown", (e) => { if (isOpen && e.key === "Escape") triggerDissolveToHub(); });

  // Cached first-visit startup intro
  if (document.documentElement.classList.contains("intro-pending")) {
    try { localStorage.setItem("aws-sbg-intro-seen", "1"); } catch {}
    openGlobe({ intro: true });
  }
})();

/* ============ 8. Config Loader (Email, Domain, Lead Photo & Manual Recruitment Toggle) ============ */
function applySiteConfig() {
  const cfg = window.SITE_CONFIG || {};
  const email = (cfg.officialEmail || "").trim();
  const personalEmail = (cfg.personalEmail || "").trim();
  const domainLabel = (cfg.domainLabel || "").trim();
  const leadPhoto = (cfg.leadPhoto || "assets/lead.jpg").trim();

  if (domainLabel) {
    const termLabel = document.getElementById("terminalLabel");
    if (termLabel) termLabel.textContent = "aws-sbg // " + domainLabel;
  }

  const avatar = document.getElementById("leadAvatar");
  if (avatar && leadPhoto) {
    const probe = new Image();
    probe.alt = "Prabhnoor Singh";
    probe.onload = () => {
      avatar.classList.add("has-photo");
      avatar.appendChild(probe);
    };
    probe.src = leadPhoto;
  }

  if (cfg.recruitmentOpen && cfg.recruitmentUrl) {
    const banner = document.getElementById("recruitBanner");
    const rLink = document.getElementById("recruitLink");
    const rTitle = document.getElementById("recruitTitle");
    const rNote = document.getElementById("recruitNote");
    if (banner && rLink) {
      rLink.href = cfg.recruitmentUrl;
      if (rTitle && cfg.recruitmentTitle) rTitle.textContent = cfg.recruitmentTitle;
      if (rNote && cfg.recruitmentNote) rNote.textContent = cfg.recruitmentNote;
      banner.hidden = false;
    }
  }

  const pill = document.getElementById("contactPill");
  const meta = document.getElementById("contactMeta");
  const desc = document.getElementById("contactDesc");
  const box = document.getElementById("contactStatusBox");
  const actions = document.getElementById("contactActions");
  const footerContactList = document.getElementById("footerContactList");

  if (email) {
    if (pill) { pill.className = "pill green"; pill.textContent = "Email Active"; }
    if (meta) meta.textContent = "Official Inbox";
    if (desc) desc.textContent = "Our official chapter email is live. Reach out directly for speaking slots, campus collaborations, sponsorships, or event queries.";
    if (box) { box.textContent = email; box.classList.add("active-email"); }
    if (actions) {
      actions.innerHTML = "";
      const mailBtn = document.createElement("a");
      mailBtn.className = "btn btn-primary";
      mailBtn.href = "mailto:" + email;
      mailBtn.textContent = "Send Email ↗";

      const copyBtn = document.createElement("button");
      copyBtn.className = "btn";
      copyBtn.type = "button";
      copyBtn.textContent = "Copy Email";
      copyBtn.addEventListener("click", () => copyText(email, "Copied " + email));

      const dmBtn = document.createElement("a");
      dmBtn.className = "btn";
      dmBtn.href = LEAD_LINKEDIN_URL;
      dmBtn.target = "_blank";
      dmBtn.rel = "noopener noreferrer";
      dmBtn.textContent = "LinkedIn ↗";

      actions.append(mailBtn, copyBtn, dmBtn);
    }
    if (footerContactList && !footerContactList.querySelector('a[href^="mailto:"]')) {
      const li = document.createElement("li");
      const footerMail = document.createElement("a");
      footerMail.href = "mailto:" + email;
      footerMail.textContent = email + " ↗";
      li.appendChild(footerMail);
      footerContactList.appendChild(li);
    }
  } else if (personalEmail && actions) {
    const pBtn = document.createElement("a");
    pBtn.className = "btn";
    pBtn.href = "mailto:" + personalEmail;
    pBtn.textContent = "Email Lead ↗";
    actions.append(pBtn);
  }
}

/* ============ 9. Optional Live Meetup Sync (Cloudflare Pages) ============ */
async function loadLiveMeetupEvents() {
  if (window.location.protocol === "file:") return;
  try {
    const res = await fetch("/api/events");
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data.events) || data.events.length === 0) return;

    const container = document.getElementById("liveEventsContainer");
    const heading = document.getElementById("eventHeading");
    const intro = document.getElementById("eventIntro");
    const syncNote = document.getElementById("eventsSyncNote");

    heading.textContent = data.events.length === 1 ? "Next Upcoming Event" : "Upcoming Events";
    intro.textContent = "Synced automatically from our Meetup page — click any session below to RSVP.";
    syncNote.textContent = "Synced live from Meetup";

    container.className = "live-events-list";
    container.innerHTML = "";

    data.events.slice(0, 3).forEach((ev) => {
      const item = document.createElement("a");
      item.className = "live-event-item";
      item.href = ev.url;
      item.target = "_blank";
      item.rel = "noopener noreferrer";

      const left = document.createElement("div");
      const title = document.createElement("div");
      title.className = "live-event-title";
      title.textContent = ev.title;

      const meta = document.createElement("div");
      meta.className = "live-event-meta";
      meta.textContent = [ev.date, ev.location].filter(Boolean).join(" · ");

      left.append(title, meta);

      const cta = document.createElement("span");
      cta.className = "btn btn-primary";
      cta.textContent = "RSVP ↗";

      item.append(left, cta);
      container.appendChild(item);
    });
  } catch {}
}

applySiteConfig();
loadLiveMeetupEvents();