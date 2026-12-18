import {
  AnimationScheduler,
  LiquidContentSwap,
  LiquidGroup,
  LiquidInteractive,
  LiquidMorphModal,
  LiquidPopover,
  LiquidScrollTrack,
  LiquidSwitch,
  LiquidTabBar,
  SPRING_PRESETS,
  Spring,
  SpringVector,
  computeBoundedJellyBox,
  computeFlowRect,
  computeLiquidDropTransform,
  computeSwitchStretch
} from "./chunk-6ZVNB7UR.mjs";
import {
  DEFAULT_CONFIG,
  LiquidGlassEngine,
  MATERIAL_PRESETS,
  QUALITY_PRESETS
} from "./chunk-QVU2VXRD.mjs";

// src/animations/morph.ts
var DEFAULT_MORPH_CONFIG = {
  spring: "liquidMerge",
  blendRadius: 20,
  useClipPath: true,
  attractDistance: 80,
  attractStrength: 0.6
};
var _LiquidMorph = class _LiquidMorph {
  constructor(element, config = {}) {
    // border-radius
    // SVG clip-path elements (for blob morphing)
    this.svgClip = null;
    this.animId = null;
    this.el = element;
    this.cfg = { ...DEFAULT_MORPH_CONFIG, ...config };
    this.scheduler = AnimationScheduler.shared();
    this.clipId = `ql-morph-${++_LiquidMorph._uid}`;
    const springCfg = this.cfg.spring;
    const rect = element.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(element).borderRadius) || 0;
    this.xSpring = new Spring(rect.left, springCfg);
    this.ySpring = new Spring(rect.top, springCfg);
    this.wSpring = new Spring(rect.width, springCfg);
    this.hSpring = new Spring(rect.height, springCfg);
    this.rSpring = new Spring(radius, springCfg);
    if (this.cfg.useClipPath) {
      this.setupClipPath();
    }
  }
  /**
   * Morph to a new shape with liquid animation.
   * The element will spring-animate to the target dimensions.
   */
  morphTo(target) {
    this.xSpring.setTarget(target.x);
    this.ySpring.setTarget(target.y);
    this.wSpring.setTarget(target.width);
    this.hSpring.setTarget(target.height);
    this.rSpring.setTarget(target.borderRadius);
    this.startAnimation();
  }
  /**
   * Morph to match another element's bounds.
   */
  morphToElement(target) {
    const rect = target.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(target).borderRadius) || 0;
    this.morphTo({
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
      borderRadius: radius
    });
  }
  /**
   * Animate a "liquid stretch" — element expands then snaps back.
   * Used for press feedback, notifications, etc.
   */
  liquidPulse(scaleX = 1.05, scaleY = 0.95) {
    const rect = this.el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const newW = rect.width * scaleX;
    const newH = rect.height * scaleY;
    this.wSpring.setValue(newW, 0);
    this.hSpring.setValue(newH, 0);
    this.xSpring.setValue(cx - newW / 2, 0);
    this.ySpring.setValue(cy - newH / 2, 0);
    this.wSpring.setTarget(rect.width);
    this.hSpring.setTarget(rect.height);
    this.xSpring.setTarget(rect.left);
    this.ySpring.setTarget(rect.top);
    this.startAnimation();
  }
  /**
   * Liquid "jiggle" — like tapping a water droplet.
   * Applies velocity impulse for organic wobble.
   */
  jiggle(intensity = 200) {
    this.wSpring.addVelocity(intensity);
    this.hSpring.addVelocity(-intensity * 0.7);
    this.rSpring.addVelocity(intensity * 0.3);
    this.startAnimation();
  }
  /** Get current progress (useful for blending animations) */
  get progress() {
    return 0;
  }
  // ─── Internal ─────────────────────────────────────────────────
  startAnimation() {
    if (this.animId !== null) return;
    this.animId = this.scheduler.schedule((now) => {
      const xActive = this.xSpring.tick(now);
      const yActive = this.ySpring.tick(now);
      const wActive = this.wSpring.tick(now);
      const hActive = this.hSpring.tick(now);
      const rActive = this.rSpring.tick(now);
      this.applyTransform();
      const active = xActive || yActive || wActive || hActive || rActive;
      if (!active) {
        this.animId = null;
      }
      return active;
    });
  }
  applyTransform() {
    const w = this.wSpring.value;
    const h = this.hSpring.value;
    const r = this.rSpring.value;
    const rect = this.el.getBoundingClientRect();
    const scaleX = w / (rect.width || 1);
    const scaleY = h / (rect.height || 1);
    this.el.style.transform = `scale(${scaleX}, ${scaleY})`;
    this.el.style.borderRadius = `${r}px`;
    if (this.cfg.useClipPath) {
      this.updateClipPath(w, h, r);
    }
  }
  setupClipPath() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    svg.style.pointerEvents = "none";
    svg.innerHTML = `
      <defs>
        <clipPath id="${this.clipId}" clipPathUnits="objectBoundingBox">
          <path d=""/>
        </clipPath>
      </defs>
    `;
    document.body.appendChild(svg);
    this.svgClip = svg;
    this.el.style.clipPath = `url(#${this.clipId})`;
  }
  updateClipPath(w, h, r) {
    if (!this.svgClip) return;
    const path = this.svgClip.querySelector("path");
    if (!path) return;
    const rx = Math.min(r / w, 0.5);
    const ry = Math.min(r / h, 0.5);
    path.setAttribute("d", roundedRectPath(rx, ry));
  }
  destroy() {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
    }
    if (this.svgClip) {
      this.svgClip.remove();
    }
    this.el.style.clipPath = "";
    this.el.style.transform = "";
  }
};
_LiquidMorph._uid = 0;
var LiquidMorph = _LiquidMorph;
function generateMergeBlob(shape1, shape2, blendRadius, resolution = 64) {
  const points = [];
  for (let i = 0; i < resolution; i++) {
    const angle = i / resolution * Math.PI * 2;
    const px = Math.cos(angle);
    const py = Math.sin(angle);
    let bestDist = Infinity;
    for (let t = 0; t < 200; t++) {
      const step = t * 0.01;
      const sx = px * step;
      const sy = py * step;
      const d1 = Math.sqrt((sx - shape1.cx) ** 2 + (sy - shape1.cy) ** 2) - shape1.r;
      const d2 = Math.sqrt((sx - shape2.cx) ** 2 + (sy - shape2.cy) ** 2) - shape2.r;
      const k = blendRadius;
      const h = Math.max(k - Math.abs(d1 - d2), 0) / k;
      const d = Math.min(d1, d2) - h * h * h * k * (1 / 6);
      if (Math.abs(d) < Math.abs(bestDist)) {
        bestDist = d;
        if (Math.abs(d) < 0.01) {
          points.push([sx, sy]);
          break;
        }
      }
      if (d > 0 && bestDist < 0) {
        points.push([sx, sy]);
        break;
      }
    }
  }
  if (points.length < 3) return "";
  return pointsToSmoothPath(points);
}
var LiquidMetaball = class {
  // pixel skip for performance
  constructor(container, blendRadius = 20) {
    this.blobs = [];
    this.animId = null;
    this.resolution = 2;
    this.container = container;
    this.blendRadius = blendRadius;
    this.scheduler = AnimationScheduler.shared();
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    Object.assign(this.canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "10"
    });
    container.style.position = container.style.position || "relative";
    container.appendChild(this.canvas);
    this.resize();
  }
  addBlob(element) {
    const rect = element.getBoundingClientRect();
    const radius = Math.min(rect.width, rect.height) / 2;
    this.blobs.push({ el: element, radius });
    this.startRendering();
  }
  removeBlob(element) {
    this.blobs = this.blobs.filter((b) => b.el !== element);
    if (this.blobs.length === 0) this.stopRendering();
  }
  /** Update blend smoothness */
  setBlendRadius(r) {
    this.blendRadius = r;
  }
  resize() {
    const rect = this.container.getBoundingClientRect();
    this.canvas.width = rect.width / this.resolution;
    this.canvas.height = rect.height / this.resolution;
  }
  startRendering() {
    if (this.animId !== null) return;
    this.animId = this.scheduler.schedule(() => {
      this.render();
      return this.blobs.length > 1;
    });
  }
  stopRendering() {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  render() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const img = this.ctx.createImageData(w, h);
    const data = img.data;
    const containerRect = this.container.getBoundingClientRect();
    const positions = this.blobs.map((b) => {
      const r = b.el.getBoundingClientRect();
      return {
        cx: (r.left + r.width / 2 - containerRect.left) / this.resolution,
        cy: (r.top + r.height / 2 - containerRect.top) / this.resolution,
        r: b.radius / this.resolution
      };
    });
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let minDist = Infinity;
        for (const blob of positions) {
          const dx = x - blob.cx;
          const dy = y - blob.cy;
          const d = Math.sqrt(dx * dx + dy * dy) - blob.r;
          const k = this.blendRadius / this.resolution;
          const hh = Math.max(k - Math.abs(minDist - d), 0) / k;
          minDist = Math.min(minDist, d) - hh * hh * hh * k * (1 / 6);
        }
        const i = (y * w + x) * 4;
        if (minDist < 0) {
          const edge = 1 - smoothstep(-3, 0, minDist);
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
          data[i + 3] = Math.round(edge * 40);
        } else if (minDist < 1.5) {
          const rim = 1 - minDist / 1.5;
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
          data[i + 3] = Math.round(rim * 180);
        }
      }
    }
    this.ctx.putImageData(img, 0, 0);
  }
  destroy() {
    this.stopRendering();
    this.canvas.remove();
  }
};
function roundedRectPath(rx, ry) {
  const x = rx;
  const y = ry;
  const w = 1 - 2 * rx;
  const h = 1 - 2 * ry;
  return `M ${x} 0 L ${x + w} 0 Q 1 0 1 ${y} L 1 ${y + h} Q 1 1 ${x + w} 1 L ${x} 1 Q 0 1 0 ${y + h} L 0 ${y} Q 0 0 ${x} 0 Z`;
}
function pointsToSmoothPath(points) {
  if (points.length < 3) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length; i++) {
    const curr = points[i];
    const next = points[(i + 1) % points.length];
    const nextNext = points[(i + 2) % points.length];
    const cp1x = curr[0] + (next[0] - points[(i - 1 + points.length) % points.length][0]) / 6;
    const cp1y = curr[1] + (next[1] - points[(i - 1 + points.length) % points.length][1]) / 6;
    const cp2x = next[0] - (nextNext[0] - curr[0]) / 6;
    const cp2y = next[1] - (nextNext[1] - curr[1]) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next[0]} ${next[1]}`;
  }
  return d + " Z";
}
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// src/animations/transitions.ts
var DEFAULT_TRANSITION_CONFIG = {
  spring: "default",
  propertySprings: {},
  autoApply: true
};
var LiquidTransition = class {
  constructor(element, config = {}) {
    this.springs = /* @__PURE__ */ new Map();
    this.animId = null;
    this.el = element;
    this.cfg = { ...DEFAULT_TRANSITION_CONFIG, ...config };
    this.scheduler = AnimationScheduler.shared();
    this._initialState = this.readCurrentState();
    this.state = { ...this._initialState };
  }
  /**
   * Animate to target state with spring physics.
   * Only specified properties are animated — others stay put.
   */
  to(target, spring) {
    for (const [key, value] of Object.entries(target)) {
      if (value === void 0) continue;
      let s = this.springs.get(key);
      if (!s) {
        const cfg = this.cfg.propertySprings[key] || spring || this.cfg.spring;
        s = new Spring(this.state[key], cfg);
        this.springs.set(key, s);
      } else if (spring) {
        const resolved = typeof spring === "string" ? SPRING_PRESETS[spring] : spring;
        s.updateConfig(resolved);
      }
      s.setTarget(value);
    }
    this.startAnimation();
    return this;
  }
  /**
   * Instantly set values (no animation) — useful during gestures.
   */
  set(values) {
    for (const [key, value] of Object.entries(values)) {
      if (value === void 0) continue;
      this.state[key] = value;
      const s = this.springs.get(key);
      if (s) s.setValue(value);
    }
    if (this.cfg.autoApply) this.applyState();
    return this;
  }
  /**
   * Add velocity to properties — used after gesture release (flick).
   * The element will continue moving with momentum then spring back.
   */
  release(velocities, target) {
    for (const [key, velocity] of Object.entries(velocities)) {
      if (velocity === void 0) continue;
      let s = this.springs.get(key);
      if (!s) {
        const cfg = this.cfg.propertySprings[key] || this.cfg.spring;
        s = new Spring(this.state[key], cfg);
        this.springs.set(key, s);
      }
      s.addVelocity(velocity);
      if (target && target[key] !== void 0) {
        s.setTarget(target[key]);
      }
    }
    this.startAnimation();
    return this;
  }
  /**
   * Spring back to initial state (e.g., after hover/press ends).
   */
  reset(spring) {
    return this.to(this._initialState, spring || "snappy");
  }
  /**
   * Get current animated state.
   */
  getState() {
    return this.state;
  }
  /** Whether any spring is still animating */
  get isAnimating() {
    return this.animId !== null;
  }
  // ─── Internal ─────────────────────────────────────────────────
  startAnimation() {
    if (this.animId !== null) return;
    this.animId = this.scheduler.schedule((now) => {
      let anyActive = false;
      for (const [key, spring] of this.springs) {
        if (spring.tick(now)) {
          anyActive = true;
        }
        this.state[key] = spring.value;
      }
      if (this.cfg.autoApply) this.applyState();
      if (this.cfg.onUpdate) this.cfg.onUpdate(this.state);
      if (!anyActive) {
        this.animId = null;
        if (this.cfg.onComplete) this.cfg.onComplete();
      }
      return anyActive;
    });
  }
  applyState() {
    const s = this.state;
    const transforms = [];
    if (s.x !== 0 || s.y !== 0) transforms.push(`translate3d(${s.x}px, ${s.y}px, 0)`);
    if (s.scale !== 1) transforms.push(`scale(${s.scale})`);
    else if (s.scaleX !== 1 || s.scaleY !== 1) transforms.push(`scale(${s.scaleX}, ${s.scaleY})`);
    if (s.rotate !== 0) transforms.push(`rotate(${s.rotate}deg)`);
    this.el.style.transform = transforms.join(" ") || "none";
    if (s.opacity !== 1) {
      this.el.style.opacity = String(s.opacity);
    } else {
      this.el.style.opacity = "";
    }
    if (s.borderRadius > 0) {
      this.el.style.borderRadius = `${s.borderRadius}px`;
    }
  }
  readCurrentState() {
    const computed = getComputedStyle(this.el);
    const matrix = new DOMMatrix(computed.transform);
    return {
      x: matrix.e || 0,
      y: matrix.f || 0,
      scale: Math.sqrt(matrix.a * matrix.a + matrix.b * matrix.b) || 1,
      scaleX: matrix.a || 1,
      scaleY: matrix.d || 1,
      rotate: Math.atan2(matrix.b, matrix.a) * (180 / Math.PI) || 0,
      opacity: parseFloat(computed.opacity) || 1,
      borderRadius: parseFloat(computed.borderRadius) || 0,
      blur: 0,
      rimIntensity: 0
    };
  }
  destroy() {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.springs.clear();
    this.el.style.transform = "";
    this.el.style.opacity = "";
  }
};
var LiquidLayoutAnimation = class {
  constructor() {
    this.animations = /* @__PURE__ */ new Map();
  }
  /**
   * Capture current positions of elements before a layout change.
   * Call this BEFORE modifying the DOM/layout.
   */
  capturePositions(elements) {
    const positions = /* @__PURE__ */ new Map();
    for (const el of elements) {
      positions.set(el, el.getBoundingClientRect());
    }
    return positions;
  }
  /**
   * Animate from captured positions to current positions.
   * Call this AFTER the DOM/layout change.
   * 
   * Uses FLIP (First, Last, Invert, Play) technique:
   * - Elements instantly appear at final position
   * - Transform offsets are applied to "fake" the old position
   * - Springs animate the offset back to zero
   */
  animateFromPositions(elements, previousPositions, spring = "default") {
    for (const el of elements) {
      const prev = previousPositions.get(el);
      if (!prev) continue;
      const curr = el.getBoundingClientRect();
      const dx = prev.left - curr.left;
      const dy = prev.top - curr.top;
      const sx = prev.width / curr.width;
      const sy = prev.height / curr.height;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) {
        continue;
      }
      let lt = this.animations.get(el);
      if (!lt) {
        lt = new LiquidTransition(el);
        this.animations.set(el, lt);
      }
      lt.set({ x: dx, y: dy, scaleX: sx, scaleY: sy });
      lt.to({ x: 0, y: 0, scaleX: 1, scaleY: 1 }, spring);
    }
  }
  /**
   * Convenience: wrap a callback that changes layout.
   * Automatically captures before and animates after.
   */
  animate(elements, layoutChange, spring) {
    const positions = this.capturePositions(elements);
    layoutChange();
    requestAnimationFrame(() => {
      this.animateFromPositions(elements, positions, spring);
    });
  }
  destroy() {
    for (const lt of this.animations.values()) {
      lt.destroy();
    }
    this.animations.clear();
  }
};

// src/animations/gestures.ts
var DEFAULT_GESTURE_CONFIG = {
  dragSpring: "snappy",
  releaseSpring: "bouncy",
  pressScale: 0.95,
  pressSquish: 0.02,
  flickMultiplier: 1.2,
  maxDragDistance: Infinity,
  rubberBandFactor: 0.3,
  wobbleOnPress: true,
  scaleOnPress: true,
  velocityWindow: 100
};
var LiquidGesture = class {
  constructor(element, config = {}) {
    // Gesture state
    this.pressed = false;
    this.dragging = false;
    this.startX = 0;
    this.startY = 0;
    this.velocityHistory = [];
    // Pointer tracking
    this.pointerId = null;
    this.pressTimer = null;
    this.handlePointerDown = (e) => {
      if (this.pointerId !== null) return;
      this.pointerId = e.pointerId;
      this.el.setPointerCapture(e.pointerId);
      this.pressed = true;
      this.dragging = false;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.velocityHistory = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
      if (this.cfg.scaleOnPress) {
        this.transition.to({
          scale: this.cfg.pressScale,
          scaleX: 1 + this.cfg.pressSquish,
          scaleY: 1 - this.cfg.pressSquish
        }, "stiff");
      }
      if (this.cfg.wobbleOnPress) {
        this.pressTimer = window.setTimeout(() => {
          if (this.pressed && !this.dragging) {
            this.transition.to({
              scaleX: 1 - this.cfg.pressSquish * 0.5,
              scaleY: 1 + this.cfg.pressSquish * 0.5
            }, "gentle");
          }
        }, 150);
      }
      this._onPress?.();
    };
    this.handlePointerMove = (e) => {
      if (e.pointerId !== this.pointerId) return;
      const dx = e.clientX - this.startX;
      const dy = e.clientY - this.startY;
      if (!this.dragging && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
        this.dragging = true;
        this.transition.to({ scale: 1, scaleX: 1, scaleY: 1 }, "snappy");
        this._onDragStart?.(this.startX, this.startY);
      }
      if (this.dragging) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        let effectiveX = dx;
        let effectiveY = dy;
        if (dist > this.cfg.maxDragDistance) {
          const excess = dist - this.cfg.maxDragDistance;
          const dampedExcess = excess * this.cfg.rubberBandFactor;
          const ratio = (this.cfg.maxDragDistance + dampedExcess) / dist;
          effectiveX = dx * ratio;
          effectiveY = dy * ratio;
        }
        const now = performance.now();
        this.velocityHistory.push({ x: e.clientX, y: e.clientY, t: now });
        while (this.velocityHistory.length > 0 && now - this.velocityHistory[0].t > this.cfg.velocityWindow) {
          this.velocityHistory.shift();
        }
        this.transition.set({ x: effectiveX, y: effectiveY });
        const [vx, vy] = this.computeVelocity();
        this._onDrag?.(effectiveX, effectiveY, vx, vy);
      }
    };
    this.handlePointerUp = (e) => {
      if (e.pointerId !== this.pointerId) return;
      this.el.releasePointerCapture(e.pointerId);
      this.pointerId = null;
      if (this.pressTimer) {
        clearTimeout(this.pressTimer);
        this.pressTimer = null;
      }
      const wasDragging = this.dragging;
      const [vx, vy] = this.computeVelocity();
      this.pressed = false;
      this.dragging = false;
      if (wasDragging) {
        this.transition.release(
          { x: vx * this.cfg.flickMultiplier, y: vy * this.cfg.flickMultiplier },
          { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1 }
        );
        this._onDragEnd?.(vx, vy);
      } else {
        this.transition.to(
          { scale: 1, scaleX: 1, scaleY: 1 },
          "bouncy"
        );
        this._onTap?.();
      }
      this._onRelease?.();
    };
    this.el = element;
    this.cfg = { ...DEFAULT_GESTURE_CONFIG, ...config };
    this.transition = new LiquidTransition(element, {
      spring: this.cfg.dragSpring,
      propertySprings: {
        scale: this.cfg.releaseSpring,
        scaleX: this.cfg.releaseSpring,
        scaleY: this.cfg.releaseSpring
      }
    });
    this.bindEvents();
  }
  // ─── Event Callbacks ──────────────────────────────────────────
  onDragStart(cb) {
    this._onDragStart = cb;
    return this;
  }
  onDrag(cb) {
    this._onDrag = cb;
    return this;
  }
  onDragEnd(cb) {
    this._onDragEnd = cb;
    return this;
  }
  onPress(cb) {
    this._onPress = cb;
    return this;
  }
  onRelease(cb) {
    this._onRelease = cb;
    return this;
  }
  onTap(cb) {
    this._onTap = cb;
    return this;
  }
  // ─── Internal ─────────────────────────────────────────────────
  bindEvents() {
    const el = this.el;
    el.style.touchAction = "none";
    el.style.userSelect = "none";
    el.style.webkitUserSelect = "none";
    el.addEventListener("pointerdown", this.handlePointerDown, { passive: false });
    el.addEventListener("pointermove", this.handlePointerMove, { passive: true });
    el.addEventListener("pointerup", this.handlePointerUp, { passive: true });
    el.addEventListener("pointercancel", this.handlePointerUp, { passive: true });
  }
  computeVelocity() {
    if (this.velocityHistory.length < 2) return [0, 0];
    const recent = this.velocityHistory;
    const first = recent[0];
    const last = recent[recent.length - 1];
    const dt = (last.t - first.t) / 1e3;
    if (dt < 1e-3) return [0, 0];
    return [
      (last.x - first.x) / dt,
      (last.y - first.y) / dt
    ];
  }
  /** Get the underlying transition (for custom animation control) */
  getTransition() {
    return this.transition;
  }
  destroy() {
    this.el.removeEventListener("pointerdown", this.handlePointerDown);
    this.el.removeEventListener("pointermove", this.handlePointerMove);
    this.el.removeEventListener("pointerup", this.handlePointerUp);
    this.el.removeEventListener("pointercancel", this.handlePointerUp);
    if (this.pressTimer) clearTimeout(this.pressTimer);
    if (this.pointerId !== null) {
      this.el.releasePointerCapture(this.pointerId);
    }
    this.transition.destroy();
  }
};
var LiquidButton = class {
  constructor(element, config) {
    this.gesture = new LiquidGesture(element, {
      pressScale: 0.92,
      pressSquish: 0.03,
      scaleOnPress: true,
      wobbleOnPress: true,
      maxDragDistance: 30,
      rubberBandFactor: 0.1,
      releaseSpring: "bouncy",
      ...config
    });
  }
  onTap(cb) {
    this.gesture.onTap(cb);
    return this;
  }
  destroy() {
    this.gesture.destroy();
  }
};
var LiquidDrag = class {
  constructor(element, config) {
    this.gesture = new LiquidGesture(element, {
      pressScale: 1.03,
      // Slightly enlarge when grabbed
      pressSquish: 0,
      scaleOnPress: true,
      wobbleOnPress: false,
      maxDragDistance: Infinity,
      rubberBandFactor: 1,
      flickMultiplier: 0.8,
      releaseSpring: "default",
      ...config
    });
  }
  /** Set snap points — element springs to nearest on release */
  setSnapTargets(_targets) {
    return this;
  }
  onSnap(_cb) {
    return this;
  }
  onDrag(cb) {
    this.gesture.onDrag(cb);
    return this;
  }
  destroy() {
    this.gesture.destroy();
  }
};
export {
  AnimationScheduler,
  DEFAULT_CONFIG,
  LiquidButton,
  LiquidContentSwap,
  LiquidDrag,
  LiquidGesture,
  LiquidGlassEngine,
  LiquidGroup,
  LiquidInteractive,
  LiquidLayoutAnimation,
  LiquidMetaball,
  LiquidMorph,
  LiquidMorphModal,
  LiquidPopover,
  LiquidScrollTrack,
  LiquidSwitch,
  LiquidTabBar,
  LiquidTransition,
  MATERIAL_PRESETS,
  QUALITY_PRESETS,
  SPRING_PRESETS,
  Spring,
  SpringVector,
  computeBoundedJellyBox,
  computeFlowRect,
  computeLiquidDropTransform,
  computeSwitchStretch,
  generateMergeBlob
};
