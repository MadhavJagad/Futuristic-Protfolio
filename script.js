// ============================================================
// LENIS SMOOTH SCROLL
// ============================================================
const lenis = new Lenis({ lerp: 0.08, smooth: true });
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ============================================================
// CUSTOM CURSOR
// ============================================================
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
let mouseX = 0,
  mouseY = 0,
  ringX = 0,
  ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + "px";
  cursorDot.style.top = mouseY + "px";
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + "px";
  cursorRing.style.top = ringY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

document
  .querySelectorAll("a, button, .skill-card, .project-card, .ach-card, .badge")
  .forEach((el) => {
    el.addEventListener("mouseenter", () =>
      document.body.classList.add("hovering"),
    );
    el.addEventListener("mouseleave", () =>
      document.body.classList.remove("hovering"),
    );
  });

// ============================================================
// LOADER — THREE.JS PARTICLES
// ============================================================
(function () {
  const canvas = document.getElementById("loader-canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100,
  );
  camera.position.z = 3;

  const geo = new THREE.TorusKnotGeometry(1, 0.3, 200, 32);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.2,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  const pts = new Float32Array(3000 * 3);
  for (let i = 0; i < pts.length; i++) pts[i] = (Math.random() - 0.5) * 20;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.02,
    transparent: true,
    opacity: 0.35,
  });
  scene.add(new THREE.Points(pGeo, pMat));

  function loaderAnimate() {
    if (
      !document.getElementById("loader").style.display ||
      document.getElementById("loader").style.display !== "none"
    ) {
      requestAnimationFrame(loaderAnimate);
    }
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.008;
    renderer.render(scene, camera);
  }
  loaderAnimate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

// ============================================================
// LOADER ANIMATION
// ============================================================
const loaderBar = document.getElementById("loader-bar");
const loaderPct = document.getElementById("loader-pct");
let progress = 0;
const loadInterval = setInterval(() => {
  progress += Math.random() * 12 + 3;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadInterval);
  }
  loaderBar.style.width = progress + "%";
  loaderPct.textContent = Math.round(progress) + "%";
  if (progress >= 100) {
    setTimeout(() => {
      gsap.to("#loader", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          document.getElementById("loader").style.display = "none";
          initMainAnimations();
        },
      });
    }, 400);
  }
}, 80);

// ============================================================
// MAIN ANIMATIONS (post-loader)
// ============================================================
function initMainAnimations() {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  gsap.to("nav", { translateY: 0, duration: 0.8, ease: "power3.out" });
  gsap.to(".hero-tag", { opacity: 1, duration: 0.7, delay: 0.3 });

  gsap.from(".hero-name .line", {
    y: "110%",
    duration: 1,
    stagger: 0.18,
    ease: "power4.out",
    delay: 0.5,
  });

  gsap.to(".hero-desc", { opacity: 1, y: 0, duration: 0.8, delay: 0.9 });
  gsap.to(".hero-actions", { opacity: 1, y: 0, duration: 0.8, delay: 1.1 });
  gsap.to(".hero-stats", { opacity: 1, duration: 1, delay: 1.3 });
  gsap.to(".scroll-hint", { opacity: 1, duration: 1, delay: 1.5 });

  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = +el.dataset.target;
    gsap.to(
      { val: 0 },
      {
        val: target,
        duration: 2,
        delay: 1.5,
        ease: "power2.out",
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].val) + "+";
        },
      },
    );
  });

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  });
  gsap.utils.toArray(".reveal-left").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
  gsap.utils.toArray(".reveal-right").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  gsap.from(".skill-card", {
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 0.7,
    scrollTrigger: { trigger: "#skills", start: "top 75%" },
  });

  gsap.from(".project-card", {
    opacity: 0,
    y: 60,
    stagger: 0.15,
    duration: 0.8,
    scrollTrigger: { trigger: "#projects", start: "top 75%" },
  });

  gsap.from(".ach-card", {
    opacity: 0,
    scale: 0.9,
    stagger: 0.1,
    duration: 0.6,
    scrollTrigger: { trigger: "#achievements", start: "top 80%" },
  });

  gsap.from(".exp-item", {
    opacity: 0,
    x: -40,
    stagger: 0.18,
    duration: 0.8,
    scrollTrigger: { trigger: "#experience", start: "top 80%" },
  });

  gsap.to(".hero-grid", {
    yPercent: 30,
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });
}

// ============================================================
// HERO THREE.JS — FIX: use window dimensions, not canvas.clientWidth
// ============================================================
(function () {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  // KEY FIX: Always use window.innerWidth/Height for initial sizing
  // canvas.clientWidth returns 0 before layout paints if canvas is
  // absolute-positioned and hasn't been measured yet.
  const W = window.innerWidth;
  const H = window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, W / H, 0.1, 100);
  camera.position.set(0, 0, 5);

  // Icosahedron wireframe
  const icoGeo = new THREE.IcosahedronGeometry(1.6, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.07,
  });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  ico.position.set(3.5, 0, -1);
  scene.add(ico);

  // Outer rings
  const ringGeo = new THREE.TorusGeometry(2.2, 0.008, 8, 120);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.15,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.35;
  ring.position.set(3.5, 0, -1);
  scene.add(ring);

  const ring2 = ring.clone();
  ring2.rotation.x = Math.PI * 0.55;
  ring2.rotation.z = Math.PI * 0.2;
  scene.add(ring2);

  // Floating particle field
  const count = 600;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 18;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.035,
    transparent: true,
    opacity: 0.3,
  });
  scene.add(new THREE.Points(pGeo, pMat));

  // Mouse parallax
  let mouse = new THREE.Vector2();
  document.addEventListener("mousemove", (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  const clock = new THREE.Clock();
  function heroAnimate() {
    requestAnimationFrame(heroAnimate);
    const t = clock.getElapsedTime();
    ico.rotation.x = t * 0.2;
    ico.rotation.y = t * 0.3;
    ring.rotation.z = t * 0.1;
    ring2.rotation.y = t * 0.15;
    camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.2 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  heroAnimate();

  // Responsive resize handler
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();

// ============================================================
// ABOUT THREE.JS — DNA-like helix
// ============================================================
(function () {
  const canvas = document.getElementById("about-canvas");
  if (!canvas) return;

  // Wait for layout then read size, fallback to 500
  const rect = canvas.getBoundingClientRect();
  const w = rect.width > 0 ? rect.width : 500;
  const h = rect.height > 0 ? rect.height : 500;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
  camera.position.z = 5;

  const group = new THREE.Group();
  scene.add(group);

  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 6;
    const r = 1.2;

    const g1 = new THREE.SphereGeometry(0.045, 6, 6);
    const m1 = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const s1 = new THREE.Mesh(g1, m1);
    s1.position.set(Math.cos(t) * r, i * 0.07 - 4, Math.sin(t) * r);
    group.add(s1);

    const g2 = new THREE.SphereGeometry(0.045, 6, 6);
    const m2 = new THREE.MeshBasicMaterial({ color: 0x7b2fff });
    const s2 = new THREE.Mesh(g2, m2);
    s2.position.set(
      Math.cos(t + Math.PI) * r,
      i * 0.07 - 4,
      Math.sin(t + Math.PI) * r,
    );
    group.add(s2);

    if (i % 6 === 0) {
      const linePts = [s1.position.clone(), s2.position.clone()];
      const lGeo = new THREE.BufferGeometry().setFromPoints(linePts);
      const lMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
      });
      group.add(new THREE.Line(lGeo, lMat));
    }
  }

  const clock = new THREE.Clock();
  function aboutAnimate() {
    requestAnimationFrame(aboutAnimate);
    group.rotation.y = clock.getElapsedTime() * 0.4;
    renderer.render(scene, camera);
  }
  aboutAnimate();
})();

// ============================================================
// NAV active highlight on scroll
// ============================================================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach((a) => {
    a.style.color =
      a.getAttribute("href") === "#" + current ? "var(--accent)" : "";
  });
});
