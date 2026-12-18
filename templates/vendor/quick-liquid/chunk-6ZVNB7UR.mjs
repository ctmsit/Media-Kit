import {
  LiquidGlassEngine,
  PROFILE_SAMPLES,
  refractionProfile
} from "./chunk-QVU2VXRD.mjs";

// src/animations/spring.ts
var SPRING_PRESETS = {
  /** iOS default spring — slightly bouncy, smooth (sheet presentations) */
  default: { stiffness: 300, damping: 26, mass: 1, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true },
  /** Snappy response — button presses, tab switches */
  snappy: { stiffness: 400, damping: 30, mass: 1, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true },
  /** Bouncy — playful elements, notification badges */
  bouncy: { stiffness: 250, damping: 15, mass: 1, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true },
  /** Gentle — large UI panels, background elements */
  gentle: { stiffness: 150, damping: 20, mass: 1, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true },
  /** Stiff — micro-interactions, haptic-like feedback */
  stiff: { stiffness: 600, damping: 35, mass: 1, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true },
  /** Liquid merge — slow, gooey, for blob merging animations */
  liquidMerge: { stiffness: 120, damping: 14, mass: 1.2, restThreshold: 5e-3, restDisplacementThreshold: 5e-3, clampOnRest: true },
  /** Liquid split — faster separation with slight overshoot */
  liquidSplit: { stiffness: 280, damping: 18, mass: 0.8, restThreshold: 0.01, restDisplacementThreshold: 0.01, clampOnRest: true }
};
var Spring = class {
  // Damped frequency
  constructor(initialValue = 0, config = "default") {
    this._startTime = 0;
    this._startValue = 0;
    this._startVelocity = 0;
    this._atRest = true;
    // Derived
    this._omega0 = 0;
    // Natural frequency
    this._zeta = 0;
    // Damping ratio
    this._omegaD = 0;
    this.cfg = typeof config === "string" ? { ...SPRING_PRESETS[config] } : { ...SPRING_PRESETS.default, ...config };
    this._value = initialValue;
    this._target = initialValue;
    this._velocity = 0;
    this.computeDerivedConstants();
  }
  computeDerivedConstants() {
    const { stiffness, damping, mass } = this.cfg;
    this._omega0 = Math.sqrt(stiffness / mass);
    this._zeta = damping / (2 * Math.sqrt(stiffness * mass));
    if (this._zeta < 1) {
      this._omegaD = this._omega0 * Math.sqrt(1 - this._zeta * this._zeta);
    } else {
      this._omegaD = 0;
    }
  }
  /** Set new target — starts or continues animation */
  setTarget(target) {
    if (target === this._target && this._atRest) return;
    this._startValue = this._value;
    this._startVelocity = this._velocity;
    this._startTime = -1;
    this._target = target;
    this._atRest = false;
  }
  /** Interrupt with new value (e.g., during gesture) */
  setValue(value, velocity = 0) {
    this._value = value;
    this._velocity = velocity;
    this._startValue = value;
    this._startVelocity = velocity;
    this._startTime = -1;
    this._atRest = false;
  }
  /** Add velocity impulse (e.g., flick gesture) */
  addVelocity(v) {
    this._velocity += v;
    this._startValue = this._value;
    this._startVelocity = this._velocity;
    this._startTime = -1;
    this._atRest = false;
  }
  /**
   * Advance spring to time `now` (ms timestamp from performance.now()).
   * Returns true if still animating, false if at rest.
   */
  tick(now) {
    if (this._atRest) return false;
    if (this._startTime < 0) {
      this._startTime = now;
    }
    const t = (now - this._startTime) / 1e3;
    const x0 = this._startValue - this._target;
    const v0 = this._startVelocity;
    let x;
    let v;
    if (this._zeta < 1) {
      const env = Math.exp(-this._zeta * this._omega0 * t);
      const cos = Math.cos(this._omegaD * t);
      const sin = Math.sin(this._omegaD * t);
      const A = x0;
      const B = (v0 + this._zeta * this._omega0 * x0) / this._omegaD;
      x = env * (A * cos + B * sin);
      v = env * ((B * this._omegaD - A * this._zeta * this._omega0) * cos - (A * this._omegaD + B * this._zeta * this._omega0) * sin);
    } else if (this._zeta === 1) {
      const env = Math.exp(-this._omega0 * t);
      x = env * (x0 + (v0 + this._omega0 * x0) * t);
      v = env * (v0 * (1 - this._omega0 * t) - x0 * this._omega0 * this._omega0 * t);
    } else {
      const s1 = -this._omega0 * (this._zeta - Math.sqrt(this._zeta * this._zeta - 1));
      const s2 = -this._omega0 * (this._zeta + Math.sqrt(this._zeta * this._zeta - 1));
      const A = (v0 - s2 * x0) / (s1 - s2);
      const B = x0 - A;
      x = A * Math.exp(s1 * t) + B * Math.exp(s2 * t);
      v = A * s1 * Math.exp(s1 * t) + B * s2 * Math.exp(s2 * t);
    }
    this._value = this._target + x;
    this._velocity = v;
    if (Math.abs(x) < this.cfg.restDisplacementThreshold && Math.abs(v) < this.cfg.restThreshold) {
      if (this.cfg.clampOnRest) {
        this._value = this._target;
        this._velocity = 0;
      }
      this._atRest = true;
      return false;
    }
    return true;
  }
  // ─── Accessors ────────────────────────────────────────────────
  get value() {
    return this._value;
  }
  get target() {
    return this._target;
  }
  get velocity() {
    return this._velocity;
  }
  get atRest() {
    return this._atRest;
  }
  /** Damping ratio — <1 bouncy, =1 critical, >1 overdamped */
  get dampingRatio() {
    return this._zeta;
  }
  /** Update spring config on the fly */
  updateConfig(config) {
    this._startValue = this._value;
    this._startVelocity = this._velocity;
    this._startTime = -1;
    this.cfg = { ...this.cfg, ...config };
    this.computeDerivedConstants();
  }
};
var SpringVector = class {
  constructor(initialValues, config = "default") {
    this.springs = initialValues.map((v) => new Spring(v, config));
  }
  setTarget(targets) {
    for (let i = 0; i < this.springs.length; i++) {
      this.springs[i].setTarget(targets[i]);
    }
  }
  setValue(values, velocities) {
    for (let i = 0; i < this.springs.length; i++) {
      this.springs[i].setValue(values[i], velocities?.[i] ?? 0);
    }
  }
  addVelocity(velocities) {
    for (let i = 0; i < this.springs.length; i++) {
      this.springs[i].addVelocity(velocities[i]);
    }
  }
  tick(now) {
    let anyActive = false;
    for (const s of this.springs) {
      if (s.tick(now)) anyActive = true;
    }
    return anyActive;
  }
  get values() {
    return this.springs.map((s) => s.value);
  }
  get atRest() {
    return this.springs.every((s) => s.atRest);
  }
  get velocities() {
    return this.springs.map((s) => s.velocity);
  }
};

// src/animations/scheduler.ts
var _instance = null;
var _AnimationScheduler = class _AnimationScheduler {
  constructor() {
    this.animations = /* @__PURE__ */ new Map();
    this.nextId = 0;
    this.rafId = null;
    this.running = false;
    // Performance tracking
    this._frameTime = 0;
    this._frameCount = 0;
    this._droppedFrames = 0;
    this._lastTimestamp = 0;
  }
  /** Whether the OS requests reduced motion. Result is cached and kept live
   *  via a matchMedia change listener. Safe in non-DOM/SSR (returns false). */
  static prefersReducedMotion() {
    if (_AnimationScheduler._reduceMotion !== null) return _AnimationScheduler._reduceMotion;
    if (typeof matchMedia !== "function") {
      return _AnimationScheduler._reduceMotion = false;
    }
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    _AnimationScheduler._reduceMotion = q.matches;
    const onChange = () => {
      _AnimationScheduler._reduceMotion = q.matches;
    };
    if (typeof q.addEventListener === "function") q.addEventListener("change", onChange);
    else if (typeof q.addListener === "function") q.addListener(onChange);
    return _AnimationScheduler._reduceMotion;
  }
  /** Get singleton scheduler (all liquid elements share one loop) */
  static shared() {
    if (!_instance) {
      _instance = new _AnimationScheduler();
    }
    return _instance;
  }
  /**
   * Schedule an animation callback.
   * Callback is called every frame until it returns false.
   * Returns an ID that can be used to cancel.
   */
  schedule(callback, priority = 0) {
    const id = ++this.nextId;
    if (_AnimationScheduler.prefersReducedMotion()) {
      this.settleImmediately(callback);
      return id;
    }
    this.animations.set(id, { id, callback, priority });
    this.wake();
    return id;
  }
  /**
   * Fast-forward an animation to rest synchronously (no rAF, no paint between
   * steps → no visible motion). Used only under prefers-reduced-motion.
   * Springs are analytic in `now`, so they settle in a few steps; the step cap
   * bounds continuous/non-settling callbacks so this can never hang.
   */
  settleImmediately(callback) {
    const STEP = 1e3 / 60;
    const MAX_STEPS = 600;
    let now = typeof performance !== "undefined" ? performance.now() : 0;
    for (let i = 0; i < MAX_STEPS; i++) {
      if (!callback(now)) return;
      now += STEP;
    }
  }
  /** Cancel a scheduled animation */
  cancel(id) {
    this.animations.delete(id);
    if (this.animations.size === 0) {
      this.sleep();
    }
  }
  /** Cancel all animations */
  cancelAll() {
    this.animations.clear();
    this.sleep();
  }
  /** Number of active animations */
  get activeCount() {
    return this.animations.size;
  }
  /** Performance metrics */
  get metrics() {
    return {
      avgFrameTime: this._frameCount > 0 ? this._frameTime / this._frameCount : 0,
      frameCount: this._frameCount,
      droppedFrames: this._droppedFrames,
      activeAnimations: this.animations.size
    };
  }
  // ─── Internal ─────────────────────────────────────────────────
  wake() {
    if (this.running) return;
    this.running = true;
    this._lastTimestamp = 0;
    this.rafId = requestAnimationFrame((t) => this.tick(t));
  }
  sleep() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
  tick(now) {
    if (!this.running) return;
    const t0 = performance.now();
    if (this._lastTimestamp > 0) {
      const gap = now - this._lastTimestamp;
      if (gap > 20) this._droppedFrames++;
    }
    this._lastTimestamp = now;
    const completed = [];
    const sorted = [...this.animations.values()].sort((a, b) => a.priority - b.priority);
    for (const anim of sorted) {
      const stillActive = anim.callback(now);
      if (!stillActive) {
        completed.push(anim.id);
      }
    }
    for (const id of completed) {
      this.animations.delete(id);
    }
    const dt = performance.now() - t0;
    this._frameTime += dt;
    this._frameCount++;
    if (this.animations.size > 0) {
      this.rafId = requestAnimationFrame((t) => this.tick(t));
    } else {
      this.sleep();
    }
  }
  /** Destroy the scheduler (cleanup) */
  destroy() {
    this.cancelAll();
    if (_instance === this) _instance = null;
  }
};
// Accessibility: prefers-reduced-motion. Cached + live-tracked. When the OS
// asks to reduce motion, animations are fast-forwarded to their resting
// state instead of playing (see settleImmediately). For users WITHOUT the
// preference this is never consulted — default motion is unchanged.
_AnimationScheduler._reduceMotion = null;
var AnimationScheduler = _AnimationScheduler;

// src/animations/interactive.ts
function computeFlowRect(from, to) {
  const fromCx = from.left + from.width / 2;
  const fromCy = from.top + from.height / 2;
  const toCx = to.left + to.width / 2;
  const toCy = to.top + to.height / 2;
  return {
    dx: fromCx - toCx,
    dy: fromCy - toCy,
    scaleX: Math.max(0.08, from.width / Math.max(1, to.width)),
    scaleY: Math.max(0.08, from.height / Math.max(1, to.height))
  };
}
function computeSwitchStretch(velocity, maxStretch = 0.24) {
  const cap = Math.max(0, maxStretch);
  const stretch = Math.min(cap, Math.abs(velocity) * 45e-5);
  const scaleX = 1 + stretch;
  const scaleY = 1 / Math.sqrt(scaleX);
  return { scaleX, scaleY };
}
function computeLiquidDropTransform(progress, velocity, opts = {}) {
  const dropY = opts.dropY ?? -12;
  const startScaleX = opts.startScaleX ?? 0.975;
  const startScaleY = opts.startScaleY ?? 0.91;
  const maxRipple = opts.maxRipple ?? 0.028;
  const y = progress === 1 ? 0 : (1 - progress) * dropY;
  const ripple = Math.max(-maxRipple * 0.75, Math.min(maxRipple, velocity * 11e-4));
  const baseScaleX = startScaleX + (1 - startScaleX) * progress;
  const baseScaleY = startScaleY + (1 - startScaleY) * progress;
  const scaleX = Math.max(0.85, baseScaleX + ripple);
  const scaleY = Math.max(0.82, baseScaleY / Math.sqrt(1 + Math.max(0, ripple) * 0.6));
  return { y, scaleX, scaleY };
}
function computeBoundedJellyBox(input) {
  const w = Math.max(1, input.width);
  const h = Math.max(1, input.height);
  const boxW = Math.max(w, input.maxX - input.minX);
  const boxH = Math.max(h, input.maxY - input.minY);
  const stretch = input.stretch ?? 0.18;
  const maxBulge = input.maxWallBulge ?? 1.09;
  const vx = input.vx ?? 0;
  const vy = input.vy ?? 0;
  const hs = stretch > 0 ? Math.min(stretch, Math.abs(vx) * 32e-5) : 0;
  const vs = stretch > 0 ? Math.min(stretch, Math.abs(vy) * 32e-5) : 0;
  const candSx = Math.max(0.5, input.scaleX * (1 + hs) / Math.sqrt(1 + vs));
  const candSy = Math.max(0.5, input.scaleY * (1 + vs) / Math.sqrt(1 + hs));
  const rawLeft = input.rawX + w * (1 - candSx) / 2;
  const rawRight = rawLeft + w * candSx;
  const rawTop = input.rawY + h * (1 - candSy) / 2;
  const rawBottom = rawTop + h * candSy;
  const leftPen = Math.max(0, input.minX - rawLeft);
  const rightPen = Math.max(0, rawRight - input.maxX);
  const topPen = Math.max(0, input.minY - rawTop);
  const bottomPen = Math.max(0, rawBottom - input.maxY);
  const hitWallX = leftPen > 0 ? -1 : rightPen > 0 ? 1 : 0;
  const hitWallY = topPen > 0 ? -1 : bottomPen > 0 ? 1 : 0;
  let finalSx = candSx;
  let finalSy = candSy;
  let bulgeX = 1;
  let bulgeY = 1;
  if (hitWallX !== 0) {
    const penX = leftPen + rightPen;
    const squashX = Math.max(0.8, 1 - penX / Math.max(w * 2, 44));
    finalSx = Math.min(candSx, squashX);
    bulgeY = Math.min(maxBulge, 1 / Math.sqrt(squashX));
  }
  if (hitWallY !== 0) {
    const penY = topPen + bottomPen;
    const squashY = Math.max(0.8, 1 - penY / Math.max(h * 2, 44));
    finalSy = Math.min(candSy, squashY);
    bulgeX = Math.min(maxBulge, 1 / Math.sqrt(squashY));
  }
  if (hitWallX === 0 && hitWallY !== 0) finalSx *= bulgeX;
  if (hitWallY === 0 && hitWallX !== 0) finalSy *= bulgeY;
  finalSx = Math.min(finalSx, boxW / w);
  finalSy = Math.min(finalSy, boxH / h);
  const visualW = w * finalSx;
  const visualH = h * finalSy;
  const clampedLeft = hitWallX === -1 ? input.minX : hitWallX === 1 ? input.maxX - visualW : Math.max(input.minX, Math.min(input.maxX - visualW, input.rawX + w * (1 - finalSx) / 2));
  const clampedTop = hitWallY === -1 ? input.minY : hitWallY === 1 ? input.maxY - visualH : Math.max(input.minY, Math.min(input.maxY - visualH, input.rawY + h * (1 - finalSy) / 2));
  return {
    x: clampedLeft - w * (1 - finalSx) / 2,
    y: clampedTop - h * (1 - finalSy) / 2,
    scaleX: finalSx,
    scaleY: finalSy,
    visualLeft: clampedLeft,
    visualRight: clampedLeft + visualW,
    visualTop: clampedTop,
    visualBottom: clampedTop + visualH,
    hitWallX,
    hitWallY
  };
}
var stylesInjected = false;
function ensureAnimStyles() {
  if (stylesInjected || typeof document === "undefined") return;
  if (document.getElementById("ql-anim-styles")) {
    stylesInjected = true;
    return;
  }
  const style = document.createElement("style");
  style.id = "ql-anim-styles";
  style.textContent = `
.ql-ripple-host {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}
.ql-ripple {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.08);
  background: radial-gradient(circle, rgba(226, 240, 255, 0.28) 0%, rgba(164, 206, 255, 0.13) 54%, transparent 74%);
  box-shadow: inset 0 0 0 1px rgba(228, 244, 255, 0.24);
  animation: ql-ripple-expand 340ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes ql-ripple-expand {
  0% { opacity: 0.9; transform: translate(-50%, -50%) scale(0.08); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
}
.ql-tab-indicator {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: inherit;
  pointer-events: none;
}
.ql-tab-hover,
.ql-list-hover {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  transition: opacity 150ms ease;
}
.ql-sheen-host {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 4;
}
.ql-sheen-sweep {
  position: absolute;
  inset: -20% -35%;
  pointer-events: none;
  background: linear-gradient(
    106deg,
    transparent 30%,
    rgba(168, 212, 255, 0.14) 45%,
    rgba(236, 246, 255, 0.30) 50%,
    rgba(196, 174, 255, 0.13) 55%,
    transparent 70%
  );
  transform: translate3d(-60%, 0, 0);
  animation: ql-sheen-glide 260ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes ql-sheen-glide {
  0% { transform: translate3d(-60%, 0, 0); opacity: 0.9; }
  75% { opacity: 0.85; }
  100% { transform: translate3d(65%, 0, 0); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ql-ripple, .ql-sheen-sweep { animation: none; opacity: 0; }
}`;
  (document.head || document.documentElement).appendChild(style);
  stylesInjected = true;
}
function resolveSpringArg(input, fallback) {
  return input ?? fallback;
}
function resolveUnitSpring(input, fallback) {
  if (!input) return fallback;
  if (typeof input === "string") return input;
  const maxDisp = Math.max(fallback.restDisplacementThreshold, 0.015);
  const maxRest = Math.max(fallback.restThreshold, 0.15);
  return {
    ...fallback,
    ...input,
    restDisplacementThreshold: Math.min(input.restDisplacementThreshold ?? fallback.restDisplacementThreshold, maxDisp),
    restThreshold: Math.min(input.restThreshold ?? fallback.restThreshold, maxRest)
  };
}
function resolvePixelSpring(input, fallback) {
  if (!input) return fallback;
  if (typeof input === "string") return input;
  return { ...fallback, ...input };
}
var DEFAULT_INTERACTIVE = {
  pressScale: 0.96,
  pressSquish: 0.035,
  hoverLift: 1.8,
  hoverScale: 1.014,
  magnetic: 0.12,
  ripple: true,
  sheen: true,
  spring: { stiffness: 620, damping: 32, mass: 0.75, restDisplacementThreshold: 2e-3, restThreshold: 0.02 },
  hoverSpring: { stiffness: 680, damping: 40, mass: 0.7, restDisplacementThreshold: 0.05, restThreshold: 0.5 }
};
var LiquidInteractive = class {
  constructor(element, config = {}) {
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.rippleHost = null;
    this.activeRipples = /* @__PURE__ */ new Set();
    this.hovered = false;
    this.pressed = false;
    this.destroyed = false;
    this.onEnter = (e) => {
      if (this.destroyed || this.isDisabled() || e.pointerType === "touch") return;
      this.hovered = true;
      this.updatePointerField(e);
      if (!this.pressed) {
        this.sxSpring.setTarget(this.cfg.hoverScale);
        this.sySpring.setTarget(this.cfg.hoverScale);
        this.kick();
      }
    };
    this.onMove = (e) => {
      if (this.destroyed || this.isDisabled() || e.pointerType === "touch") return;
      this.hovered = true;
      this.updatePointerField(e);
      this.kick();
    };
    this.onLeave = () => {
      if (this.destroyed) return;
      this.hovered = false;
      this.pressed = false;
      if (this.cfg.sheen) this.el.style.setProperty("--ql-hover", "0");
      this.xSpring.setTarget(0);
      this.ySpring.setTarget(0);
      this.sxSpring.setTarget(1);
      this.sySpring.setTarget(1);
      this.kick();
    };
    this.onDown = (e) => {
      if (this.destroyed || this.isDisabled() || e.button !== 0) return;
      this.pressed = true;
      this.sxSpring.setTarget(1 + this.cfg.pressSquish);
      this.sySpring.setTarget(this.cfg.pressScale);
      this.kick();
      if (this.cfg.ripple && !AnimationScheduler.prefersReducedMotion()) {
        this.spawnRipple(e.clientX, e.clientY);
      }
    };
    this.onUp = () => {
      if (this.destroyed || !this.pressed) return;
      this.pressed = false;
      const rest = this.hovered ? this.cfg.hoverScale : 1;
      this.sxSpring.setTarget(rest);
      this.sySpring.setTarget(rest);
      this.kick();
    };
    this.el = element;
    this.cfg = { ...DEFAULT_INTERACTIVE, ...config };
    ensureAnimStyles();
    this.xSpring = new Spring(0, this.cfg.hoverSpring);
    this.ySpring = new Spring(0, this.cfg.hoverSpring);
    this.sxSpring = new Spring(1, this.cfg.spring);
    this.sySpring = new Spring(1, this.cfg.spring);
    if (this.cfg.ripple) this.ensureRippleHost();
    this.bind();
  }
  updateConfig(partial) {
    this.cfg = { ...this.cfg, ...partial };
    if (partial.hoverSpring) {
      const hs = typeof partial.hoverSpring === "string" ? void 0 : partial.hoverSpring;
      if (hs) {
        this.xSpring.updateConfig(hs);
        this.ySpring.updateConfig(hs);
      } else {
        this.xSpring = new Spring(this.xSpring.value, this.cfg.hoverSpring);
        this.ySpring = new Spring(this.ySpring.value, this.cfg.hoverSpring);
      }
    }
    if (partial.spring) {
      const sp = typeof partial.spring === "string" ? void 0 : partial.spring;
      if (sp) {
        this.sxSpring.updateConfig(sp);
        this.sySpring.updateConfig(sp);
      } else {
        this.sxSpring = new Spring(this.sxSpring.value, this.cfg.spring);
        this.sySpring = new Spring(this.sySpring.value, this.cfg.spring);
      }
    }
    if (this.cfg.ripple) this.ensureRippleHost();
    else {
      this.rippleHost?.remove();
      this.rippleHost = null;
    }
    if (!this.cfg.sheen) {
      this.el.style.removeProperty("--ql-hx");
      this.el.style.removeProperty("--ql-hy");
      this.el.style.removeProperty("--ql-hover");
    }
  }
  ensureRippleHost() {
    if (this.rippleHost) return;
    if (getComputedStyle(this.el).position === "static") {
      this.el.style.position = "relative";
    }
    const host = document.createElement("span");
    host.className = "ql-ripple-host";
    host.setAttribute("aria-hidden", "true");
    this.el.appendChild(host);
    this.rippleHost = host;
  }
  bind() {
    const el = this.el;
    el.addEventListener("pointerenter", this.onEnter, { passive: true });
    el.addEventListener("pointermove", this.onMove, { passive: true });
    el.addEventListener("pointerleave", this.onLeave, { passive: true });
    el.addEventListener("pointerdown", this.onDown, { passive: true });
    el.addEventListener("pointerup", this.onUp, { passive: true });
    el.addEventListener("pointercancel", this.onLeave, { passive: true });
    el.addEventListener("blur", this.onLeave, { passive: true });
  }
  isDisabled() {
    return this.el.disabled === true || this.el.getAttribute("aria-disabled") === "true";
  }
  updatePointerField(e) {
    const rect = this.el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    if (this.cfg.sheen) {
      this.el.style.setProperty("--ql-hx", `${(rx * 100).toFixed(1)}%`);
      this.el.style.setProperty("--ql-hy", `${(ry * 100).toFixed(1)}%`);
      this.el.style.setProperty("--ql-hover", "1");
    }
    if (this.cfg.hoverLift > 0 && !AnimationScheduler.prefersReducedMotion()) {
      const nx = (rx - 0.5) * 2;
      const ny = (ry - 0.5) * 2;
      const lim = this.cfg.hoverLift;
      const mag = this.cfg.magnetic * lim * 4;
      this.xSpring.setTarget(Math.max(-lim, Math.min(lim, nx * mag)));
      this.ySpring.setTarget(Math.max(-lim, Math.min(lim, ny * mag)));
    }
  }
  spawnRipple(clientX, clientY) {
    this.ensureRippleHost();
    if (!this.rippleHost) return;
    const rect = this.el.getBoundingClientRect();
    const x = clientX ? clientX - rect.left : rect.width / 2;
    const y = clientY ? clientY - rect.top : rect.height / 2;
    const diameter = Math.max(rect.width, rect.height) * 2.15;
    const ripple = document.createElement("span");
    ripple.className = "ql-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;
    const cleanup = () => {
      ripple.remove();
      this.activeRipples.delete(ripple);
    };
    ripple.addEventListener("animationend", cleanup, { once: true });
    this.activeRipples.add(ripple);
    this.rippleHost.appendChild(ripple);
    window.setTimeout(cleanup, 400);
  }
  kick() {
    if (this.animId !== null || this.destroyed) return;
    this.animId = this.scheduler.schedule((now) => {
      const a = this.xSpring.tick(now);
      const b = this.ySpring.tick(now);
      const c = this.sxSpring.tick(now);
      const d = this.sySpring.tick(now);
      const x = this.xSpring.value;
      const y = this.ySpring.value;
      const sx = this.sxSpring.value;
      const sy = this.sySpring.value;
      const active = a || b || c || d;
      if (!active && Math.abs(x) < 0.01 && Math.abs(y) < 0.01 && Math.abs(sx - 1) < 2e-3 && Math.abs(sy - 1) < 2e-3) {
        this.el.style.transform = "";
      } else {
        this.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      }
      if (!active) this.animId = null;
      return active;
    });
  }
  destroy() {
    this.destroyed = true;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    const el = this.el;
    el.removeEventListener("pointerenter", this.onEnter);
    el.removeEventListener("pointermove", this.onMove);
    el.removeEventListener("pointerleave", this.onLeave);
    el.removeEventListener("pointerdown", this.onDown);
    el.removeEventListener("pointerup", this.onUp);
    el.removeEventListener("pointercancel", this.onLeave);
    el.removeEventListener("blur", this.onLeave);
    el.style.transform = "";
    el.style.removeProperty("--ql-hx");
    el.style.removeProperty("--ql-hy");
    el.style.removeProperty("--ql-hover");
    for (const r of this.activeRipples) r.remove();
    this.activeRipples.clear();
    this.rippleHost?.remove();
    this.rippleHost = null;
  }
};
var DEFAULT_SWITCH = {
  spring: { stiffness: 860, damping: 36, mass: 0.68, restDisplacementThreshold: 4e-3, restThreshold: 0.08 },
  maxStretch: 0.24,
  pressSquish: 0.12
};
var LiquidSwitch = class {
  constructor(trackEl, thumbEl, initialChecked, config = {}) {
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.resizeObs = null;
    this.destroyed = false;
    this.track = trackEl;
    this.thumb = thumbEl;
    this.checked = initialChecked;
    this.cfg = { ...DEFAULT_SWITCH, ...config };
    const init = initialChecked ? 1 : 0;
    this.progressSpring = new Spring(init, resolveSpringArg(this.cfg.spring, DEFAULT_SWITCH.spring));
    this.pressSpring = new Spring(0, "stiff");
    this.apply();
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObs = new ResizeObserver(() => this.apply());
      this.resizeObs.observe(trackEl);
    }
  }
  setChecked(checked, immediate = false) {
    this.checked = checked;
    const target = checked ? 1 : 0;
    if (immediate || AnimationScheduler.prefersReducedMotion()) {
      this.progressSpring.setValue(target, 0);
      this.progressSpring.setTarget(target);
      this.apply();
      return;
    }
    this.progressSpring.setTarget(target);
    this.kick();
  }
  press(down) {
    if (AnimationScheduler.prefersReducedMotion()) return;
    this.pressSpring.setTarget(down ? 1 : 0);
    this.kick();
  }
  updateConfig(partial) {
    this.cfg = { ...this.cfg, ...partial };
    if (partial.spring) {
      if (typeof partial.spring === "string") {
        const current = this.progressSpring.value;
        this.progressSpring = new Spring(current, partial.spring);
        this.progressSpring.setTarget(this.checked ? 1 : 0);
      } else {
        this.progressSpring.updateConfig(partial.spring);
      }
    }
  }
  travelDistance() {
    const margin = Math.max(2, this.thumb.offsetLeft);
    return Math.max(0, this.track.clientWidth - this.thumb.offsetWidth - margin * 2);
  }
  apply() {
    const travel = this.travelDistance();
    const margin = Math.max(2, this.thumb.offsetLeft);
    const topMargin = Math.max(2, this.thumb.offsetTop);
    const thumbW = Math.max(1, this.thumb.offsetWidth);
    const thumbH = Math.max(1, this.thumb.offsetHeight);
    const velocityPx = this.progressSpring.velocity * Math.max(travel, 36);
    const pressAmount = Math.max(0, Math.min(1, this.pressSpring.value));
    const baseSx = 1 + pressAmount * this.cfg.pressSquish;
    const baseSy = 1 - pressAmount * this.cfg.pressSquish * 0.6;
    const minX = Math.max(1, margin - 1);
    const maxX = Math.max(minX + thumbW, this.track.clientWidth - minX);
    const minY = Math.max(1, topMargin - 1);
    const maxY = Math.max(minY + thumbH, this.track.clientHeight - minY);
    const bounded = computeBoundedJellyBox({
      rawX: margin + this.progressSpring.value * travel,
      rawY: topMargin,
      width: thumbW,
      height: thumbH,
      scaleX: baseSx,
      scaleY: baseSy,
      vx: velocityPx,
      minX,
      maxX,
      minY,
      maxY,
      stretch: this.cfg.maxStretch,
      maxWallBulge: 1.07
    });
    const dx = bounded.x - margin;
    const dy = bounded.y - topMargin;
    this.thumb.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${bounded.scaleX.toFixed(4)}, ${bounded.scaleY.toFixed(4)})`;
  }
  kick() {
    if (this.animId !== null || this.destroyed) return;
    this.animId = this.scheduler.schedule((now) => {
      const a = this.progressSpring.tick(now);
      const b = this.pressSpring.tick(now);
      this.apply();
      const active = a || b;
      if (!active) this.animId = null;
      return active;
    });
  }
  destroy() {
    this.destroyed = true;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.resizeObs?.disconnect();
    this.resizeObs = null;
    this.thumb.style.transform = "";
  }
};
var DEFAULT_DROP_OPEN_SPRING = {
  stiffness: 1100,
  damping: 32,
  mass: 0.55,
  restDisplacementThreshold: 3e-3,
  restThreshold: 0.04,
  clampOnRest: true
};
var DEFAULT_DROP_CLOSE_SPRING = {
  stiffness: 2e3,
  damping: 63.25,
  mass: 0.5,
  restDisplacementThreshold: 0.025,
  restThreshold: 0.85,
  clampOnRest: true
};
var DEFAULT_FLOW_OPEN_SPRING = {
  stiffness: 920,
  damping: 46,
  mass: 0.65,
  restDisplacementThreshold: 0.6,
  restThreshold: 12
};
var DEFAULT_FLOW_CLOSE_SPRING = {
  stiffness: 1200,
  damping: 54,
  mass: 0.6,
  restDisplacementThreshold: 1,
  restThreshold: 18
};
var DEFAULT_MORPH_MODAL = {
  mode: "drop",
  sheen: true,
  dropY: -12,
  openSpring: DEFAULT_DROP_OPEN_SPRING,
  closeSpring: DEFAULT_DROP_CLOSE_SPRING
};
var LiquidMorphModal = class {
  constructor(config = {}) {
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.pendingResolve = null;
    this.activeTarget = null;
    this.activeSheen = null;
    this.sheenTimer = null;
    this.destroyed = false;
    this.cfg = { ...DEFAULT_MORPH_MODAL, ...config };
    this.customOpenSpring = config.openSpring;
    this.customCloseSpring = config.closeSpring;
  }
  updateConfig(partial) {
    this.cfg = { ...this.cfg, ...partial };
    if ("openSpring" in partial) this.customOpenSpring = partial.openSpring;
    if ("closeSpring" in partial) this.customCloseSpring = partial.closeSpring;
  }
  cancel() {
    this.cancelActive();
  }
  cancelActive() {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    if (this.sheenTimer !== null) {
      clearTimeout(this.sheenTimer);
      this.sheenTimer = null;
    }
    this.activeSheen?.remove();
    this.activeSheen = null;
    if (this.activeTarget) {
      this.activeTarget.style.transform = "";
      this.activeTarget.style.transformOrigin = "";
      this.activeTarget.style.borderRadius = "";
      const content = this.contentEl(this.activeTarget);
      if (content) content.style.opacity = "";
      this.activeTarget = null;
    }
    if (this.pendingResolve) {
      const resolve = this.pendingResolve;
      this.pendingResolve = null;
      resolve();
    }
  }
  contentEl(target) {
    if (!this.cfg.contentSelector) return null;
    return target.querySelector(this.cfg.contentSelector);
  }
  spawnSheenSweep(target) {
    if (this.cfg.sheen === false || AnimationScheduler.prefersReducedMotion()) return;
    ensureAnimStyles();
    if (this.sheenTimer !== null) {
      clearTimeout(this.sheenTimer);
      this.sheenTimer = null;
    }
    this.activeSheen?.remove();
    if (getComputedStyle(target).position === "static") {
      target.style.position = "relative";
    }
    const host = document.createElement("span");
    host.className = "ql-sheen-host";
    host.setAttribute("aria-hidden", "true");
    const sweep = document.createElement("span");
    sweep.className = "ql-sheen-sweep";
    host.appendChild(sweep);
    target.appendChild(host);
    this.activeSheen = host;
    const cleanup = () => {
      if (this.sheenTimer !== null) {
        clearTimeout(this.sheenTimer);
        this.sheenTimer = null;
      }
      host.remove();
      if (this.activeSheen === host) this.activeSheen = null;
    };
    sweep.addEventListener("animationend", cleanup, { once: true });
    this.sheenTimer = window.setTimeout(cleanup, 320);
  }
  openFrom(trigger, target, show) {
    ensureAnimStyles();
    this.cancelActive();
    if (this.destroyed) return Promise.resolve();
    const fromRect = this.cfg.mode === "flow" ? trigger?.getBoundingClientRect() ?? null : null;
    const fromRadius = this.cfg.mode === "flow" && trigger ? parseFloat(getComputedStyle(trigger).borderTopLeftRadius) || 12 : 16;
    show?.();
    target.style.transform = "";
    target.style.borderRadius = "";
    const content = this.contentEl(target);
    if (content) content.style.opacity = "";
    const toRect = target.getBoundingClientRect();
    if (AnimationScheduler.prefersReducedMotion() || toRect.width < 2 || toRect.height < 2) {
      target.style.transformOrigin = "";
      return Promise.resolve();
    }
    if (this.cfg.mode !== "flow") {
      const openSpring = resolveUnitSpring(this.customOpenSpring, DEFAULT_DROP_OPEN_SPRING);
      const pS = new Spring(0, openSpring);
      pS.setTarget(1);
      this.activeTarget = target;
      target.style.transformOrigin = "top center";
      const f0 = computeLiquidDropTransform(0, 0, { dropY: this.cfg.dropY });
      target.style.transform = `translate3d(0, ${f0.y.toFixed(2)}px, 0) scale(${f0.scaleX.toFixed(4)}, ${f0.scaleY.toFixed(4)})`;
      this.spawnSheenSweep(target);
      return new Promise((resolve) => {
        this.pendingResolve = resolve;
        this.animId = this.scheduler.schedule((now) => {
          const active = pS.tick(now);
          if (active) {
            const t = computeLiquidDropTransform(pS.value, pS.velocity, { dropY: this.cfg.dropY });
            target.style.transform = `translate3d(0, ${t.y.toFixed(2)}px, 0) scale(${t.scaleX.toFixed(4)}, ${t.scaleY.toFixed(4)})`;
          } else {
            target.style.transform = "";
            target.style.transformOrigin = "";
            if (this.activeTarget === target) this.activeTarget = null;
            this.animId = null;
            this.pendingResolve = null;
            resolve();
          }
          return active;
        });
      });
    }
    const toRadius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 24;
    const rawFlow = fromRect && fromRect.width >= 2 && fromRect.height >= 2 ? computeFlowRect(fromRect, toRect) : { dx: 0, dy: 28, scaleX: 0.88, scaleY: 0.88 };
    const start = {
      dx: rawFlow.dx * 0.42,
      dy: rawFlow.dy * 0.42,
      scaleX: Math.max(0.72, Math.min(0.94, rawFlow.scaleX)),
      scaleY: Math.max(0.72, Math.min(0.94, rawFlow.scaleY))
    };
    const startRadius = Math.min(toRadius, Math.max(12, fromRadius));
    const flowSpring = resolvePixelSpring(this.customOpenSpring, DEFAULT_FLOW_OPEN_SPRING);
    const scaleSpring = resolveUnitSpring(this.customOpenSpring, {
      stiffness: 920,
      damping: 46,
      mass: 0.65,
      restDisplacementThreshold: 8e-3,
      restThreshold: 0.08
    });
    const xS = new Spring(start.dx, flowSpring);
    const yS = new Spring(start.dy, flowSpring);
    const sxS = new Spring(start.scaleX, scaleSpring);
    const syS = new Spring(start.scaleY, scaleSpring);
    const rS = new Spring(startRadius, flowSpring);
    const cS = new Spring(0.65, { stiffness: 900, damping: 48, mass: 0.65, restDisplacementThreshold: 0.01, restThreshold: 0.05 });
    xS.setTarget(0);
    yS.setTarget(0);
    sxS.setTarget(1);
    syS.setTarget(1);
    rS.setTarget(toRadius);
    cS.setTarget(1);
    this.activeTarget = target;
    target.style.transformOrigin = "center center";
    target.style.transform = `translate3d(${start.dx}px, ${start.dy}px, 0) scale(${start.scaleX}, ${start.scaleY})`;
    target.style.borderRadius = `${startRadius}px`;
    if (content) content.style.opacity = "0.65";
    this.spawnSheenSweep(target);
    return new Promise((resolve) => {
      this.pendingResolve = resolve;
      this.animId = this.scheduler.schedule((now) => {
        const a = xS.tick(now);
        const b = yS.tick(now);
        const c = sxS.tick(now);
        const d = syS.tick(now);
        const e = rS.tick(now);
        const f = cS.tick(now);
        const active = a || b || c || d || e || f;
        target.style.transform = `translate3d(${xS.value.toFixed(2)}px, ${yS.value.toFixed(2)}px, 0) scale(${sxS.value.toFixed(4)}, ${syS.value.toFixed(4)})`;
        target.style.borderRadius = `${Math.max(4, rS.value).toFixed(1)}px`;
        if (content) content.style.opacity = String(Math.max(0, Math.min(1, cS.value)));
        if (!active) {
          target.style.transform = "";
          target.style.transformOrigin = "";
          target.style.borderRadius = "";
          if (content) content.style.opacity = "";
          if (this.activeTarget === target) this.activeTarget = null;
          this.animId = null;
          this.pendingResolve = null;
          resolve();
        }
        return active;
      });
    });
  }
  closeTo(trigger, target, hide) {
    this.cancelActive();
    if (this.destroyed) {
      hide?.();
      return Promise.resolve();
    }
    const toRect = target.getBoundingClientRect();
    const content = this.contentEl(target);
    if (AnimationScheduler.prefersReducedMotion() || toRect.width < 2 || toRect.height < 2) {
      target.style.transform = "";
      target.style.transformOrigin = "";
      target.style.borderRadius = "";
      if (content) content.style.opacity = "";
      hide?.();
      return Promise.resolve();
    }
    if (this.cfg.mode !== "flow") {
      const closeSpring2 = resolveUnitSpring(this.customCloseSpring, DEFAULT_DROP_CLOSE_SPRING);
      const pS = new Spring(1, closeSpring2);
      pS.setTarget(0);
      this.activeTarget = target;
      target.style.transformOrigin = "top center";
      return new Promise((resolve) => {
        this.pendingResolve = resolve;
        this.animId = this.scheduler.schedule((now) => {
          const active = pS.tick(now);
          const p = Math.max(0, Math.min(1, pS.value));
          const y = (1 - p) * -8;
          const sx = 0.975 + 0.025 * p;
          const sy = 0.94 + 0.06 * p;
          target.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
          if (content) content.style.opacity = String(p);
          if (!active) {
            hide?.();
            target.style.transform = "";
            target.style.transformOrigin = "";
            if (content) content.style.opacity = "";
            if (this.activeTarget === target) this.activeTarget = null;
            this.animId = null;
            this.pendingResolve = null;
            resolve();
          }
          return active;
        });
      });
    }
    const fromRect = trigger?.getBoundingClientRect() ?? null;
    const toRadius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 24;
    const fromRadius = trigger ? parseFloat(getComputedStyle(trigger).borderTopLeftRadius) || 12 : 16;
    const rawDest = fromRect && fromRect.width >= 2 && fromRect.height >= 2 ? computeFlowRect(fromRect, toRect) : { dx: 0, dy: 22, scaleX: 0.88, scaleY: 0.88 };
    const dest = {
      dx: rawDest.dx * 0.35,
      dy: rawDest.dy * 0.35,
      scaleX: 0.84,
      scaleY: 0.84
    };
    const destRadius = Math.min(toRadius, Math.max(12, fromRadius));
    const closeSpring = resolvePixelSpring(this.customCloseSpring, DEFAULT_FLOW_CLOSE_SPRING);
    const scaleCloseSpring = resolveUnitSpring(this.customCloseSpring, {
      stiffness: 1200,
      damping: 54,
      mass: 0.6,
      restDisplacementThreshold: 0.015,
      restThreshold: 0.15
    });
    const xS = new Spring(0, closeSpring);
    const yS = new Spring(0, closeSpring);
    const sxS = new Spring(1, scaleCloseSpring);
    const syS = new Spring(1, scaleCloseSpring);
    const rS = new Spring(toRadius, closeSpring);
    const cS = new Spring(1, { stiffness: 920, damping: 46, mass: 0.65, restDisplacementThreshold: 0.02, restThreshold: 0.08 });
    xS.setTarget(dest.dx);
    yS.setTarget(dest.dy);
    sxS.setTarget(dest.scaleX);
    syS.setTarget(dest.scaleY);
    rS.setTarget(destRadius);
    cS.setTarget(0);
    this.activeTarget = target;
    target.style.transformOrigin = "center center";
    return new Promise((resolve) => {
      this.pendingResolve = resolve;
      this.animId = this.scheduler.schedule((now) => {
        const a = xS.tick(now);
        const b = yS.tick(now);
        const c = sxS.tick(now);
        const d = syS.tick(now);
        const e = rS.tick(now);
        const f = cS.tick(now);
        const active = a || b || c || d || e || f;
        target.style.transform = `translate3d(${xS.value.toFixed(2)}px, ${yS.value.toFixed(2)}px, 0) scale(${sxS.value.toFixed(4)}, ${syS.value.toFixed(4)})`;
        target.style.borderRadius = `${Math.max(4, rS.value).toFixed(1)}px`;
        if (content) content.style.opacity = String(Math.max(0, Math.min(1, cS.value)));
        if (!active) {
          hide?.();
          target.style.transform = "";
          target.style.transformOrigin = "";
          target.style.borderRadius = "";
          if (content) content.style.opacity = "";
          if (this.activeTarget === target) this.activeTarget = null;
          this.animId = null;
          this.pendingResolve = null;
          resolve();
        }
        return active;
      });
    });
  }
  destroy() {
    this.destroyed = true;
    this.cancelActive();
  }
};
var DEFAULT_POPOVER = {
  spring: { stiffness: 980, damping: 46, mass: 0.65, restDisplacementThreshold: 6e-3, restThreshold: 0.15 },
  origin: "top right",
  offsetY: -5
};
var LiquidPopover = class {
  constructor(config = {}) {
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.destroyed = false;
    this.cfg = { ...DEFAULT_POPOVER, ...config };
  }
  updateConfig(partial) {
    this.cfg = { ...this.cfg, ...partial };
  }
  open(menuEl) {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    if (this.destroyed || AnimationScheduler.prefersReducedMotion()) {
      menuEl.style.transform = "";
      return;
    }
    const sp = resolveSpringArg(this.cfg.spring, DEFAULT_POPOVER.spring);
    const sxS = new Spring(0.94, sp);
    const syS = new Spring(0.88, sp);
    const yS = new Spring(this.cfg.offsetY, sp);
    sxS.setTarget(1);
    syS.setTarget(1);
    yS.setTarget(0);
    menuEl.style.transformOrigin = this.cfg.origin;
    menuEl.style.transform = `translate3d(0, ${this.cfg.offsetY}px, 0) scale(0.94, 0.88)`;
    this.animId = this.scheduler.schedule((now) => {
      const a = sxS.tick(now);
      const b = syS.tick(now);
      const c = yS.tick(now);
      const active = a || b || c;
      if (active) {
        menuEl.style.transform = `translate3d(0, ${yS.value.toFixed(2)}px, 0) scale(${sxS.value.toFixed(4)}, ${syS.value.toFixed(4)})`;
      } else {
        menuEl.style.transform = "";
        this.animId = null;
      }
      return active;
    });
  }
  close(menuEl) {
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    if (this.destroyed || AnimationScheduler.prefersReducedMotion()) {
      menuEl.style.transform = "";
      return Promise.resolve();
    }
    const closeSp = { stiffness: 1250, damping: 56, mass: 0.6, restDisplacementThreshold: 0.015, restThreshold: 0.25 };
    const sxS = new Spring(1, closeSp);
    const syS = new Spring(1, closeSp);
    const yS = new Spring(0, closeSp);
    sxS.setTarget(0.94);
    syS.setTarget(0.88);
    yS.setTarget(this.cfg.offsetY);
    menuEl.style.transformOrigin = this.cfg.origin;
    return new Promise((resolve) => {
      this.animId = this.scheduler.schedule((now) => {
        const a = sxS.tick(now);
        const b = syS.tick(now);
        const c = yS.tick(now);
        const active = a || b || c;
        menuEl.style.transform = `translate3d(0, ${yS.value.toFixed(2)}px, 0) scale(${sxS.value.toFixed(4)}, ${syS.value.toFixed(4)})`;
        if (!active) {
          menuEl.style.transform = "";
          this.animId = null;
          resolve();
        }
        return active;
      });
    });
  }
  /**
   * Injects a gliding liquid highlight pill inside `listEl` that smoothly tracks
   * hovered or focused items matching `itemSelector`. Returns a cleanup function.
   */
  static bindList(listEl, itemSelector, spring = "snappy") {
    ensureAnimStyles();
    if (getComputedStyle(listEl).position === "static") {
      listEl.style.position = "relative";
    }
    const pill = document.createElement("div");
    pill.className = "ql-list-hover";
    pill.setAttribute("aria-hidden", "true");
    listEl.insertBefore(pill, listEl.firstChild);
    const scheduler = AnimationScheduler.shared();
    const xS = new Spring(0, spring);
    const yS = new Spring(0, spring);
    const wS = new Spring(0, spring);
    const hS = new Spring(0, spring);
    let animId = null;
    let visible = false;
    const applyPill = () => {
      pill.style.width = `${Math.max(0, wS.value).toFixed(1)}px`;
      pill.style.height = `${Math.max(0, hS.value).toFixed(1)}px`;
      pill.style.transform = `translate3d(${xS.value.toFixed(2)}px, ${yS.value.toFixed(2)}px, 0)`;
    };
    const kick = () => {
      if (animId !== null) return;
      animId = scheduler.schedule((now) => {
        const a = xS.tick(now);
        const b = yS.tick(now);
        const c = wS.tick(now);
        const d = hS.tick(now);
        const active = a || b || c || d;
        applyPill();
        if (!active) animId = null;
        return active;
      });
    };
    const moveTo = (item) => {
      const listRect = listEl.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const tx = itemRect.left - listRect.left - listEl.clientLeft + listEl.scrollLeft;
      const ty = itemRect.top - listRect.top - listEl.clientTop + listEl.scrollTop;
      const tw = itemRect.width;
      const th = itemRect.height;
      if (!visible || AnimationScheduler.prefersReducedMotion()) {
        xS.setValue(tx);
        xS.setTarget(tx);
        yS.setValue(ty);
        yS.setTarget(ty);
        wS.setValue(tw);
        wS.setTarget(tw);
        hS.setValue(th);
        hS.setTarget(th);
        applyPill();
        visible = true;
        pill.style.opacity = "1";
        return;
      }
      xS.setTarget(tx);
      yS.setTarget(ty);
      wS.setTarget(tw);
      hS.setTarget(th);
      pill.style.opacity = "1";
      kick();
    };
    const onEnterTarget = (e) => {
      const target = e.target?.closest?.(itemSelector);
      if (target && listEl.contains(target)) moveTo(target);
    };
    const onLeave = () => {
      visible = false;
      pill.style.opacity = "0";
    };
    listEl.addEventListener("pointerover", onEnterTarget, { passive: true });
    listEl.addEventListener("focusin", onEnterTarget, { passive: true });
    listEl.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      if (animId !== null) scheduler.cancel(animId);
      listEl.removeEventListener("pointerover", onEnterTarget);
      listEl.removeEventListener("focusin", onEnterTarget);
      listEl.removeEventListener("pointerleave", onLeave);
      pill.remove();
    };
  }
  destroy() {
    this.destroyed = true;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
  }
};
var _LiquidContentSwap = class _LiquidContentSwap {
  static animateSwap(el, direction = 1, spring = {
    stiffness: 920,
    damping: 46,
    mass: 0.65,
    restDisplacementThreshold: 0.4,
    restThreshold: 6
  }) {
    const scheduler = AnimationScheduler.shared();
    const prev = _LiquidContentSwap.active.get(el);
    if (prev) scheduler.cancel(prev.id);
    if (AnimationScheduler.prefersReducedMotion()) {
      el.style.transform = "";
      el.style.opacity = "";
      return () => {
      };
    }
    const offsetX = direction === 0 ? 0 : direction * 10;
    const xS = new Spring(offsetX, spring);
    const sS = new Spring(0.99, spring);
    const oS = new Spring(0.55, spring);
    xS.setTarget(0);
    sS.setTarget(1);
    oS.setTarget(1);
    const token = { id: 0 };
    el.style.transform = `translate3d(${offsetX}px, 0, 0) scale(0.99)`;
    el.style.opacity = "0.55";
    token.id = scheduler.schedule((now) => {
      const a = xS.tick(now);
      const b = sS.tick(now);
      const c = oS.tick(now);
      const running = a || b || c;
      if (running) {
        el.style.transform = `translate3d(${xS.value.toFixed(2)}px, 0, 0) scale(${sS.value.toFixed(4)})`;
        el.style.opacity = String(Math.max(0, Math.min(1, oS.value)));
      } else {
        el.style.transform = "";
        el.style.opacity = "";
        _LiquidContentSwap.active.delete(el);
      }
      return running;
    });
    _LiquidContentSwap.active.set(el, token);
    return () => {
      scheduler.cancel(token.id);
      _LiquidContentSwap.active.delete(el);
      el.style.transform = "";
      el.style.opacity = "";
    };
  }
};
_LiquidContentSwap.active = /* @__PURE__ */ new WeakMap();
var LiquidContentSwap = _LiquidContentSwap;
var LiquidScrollTrack = class {
  constructor(source, barEl, config = {}) {
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.destroyed = false;
    this.onScroll = () => {
      if (this.destroyed) return;
      const next = this.readProgress();
      if (AnimationScheduler.prefersReducedMotion()) {
        this.spring.setValue(next);
        this.spring.setTarget(next);
        this.apply();
        return;
      }
      this.spring.setTarget(next);
      this.kick();
    };
    this.source = source;
    this.bar = barEl;
    this.orientation = config.orientation ?? "horizontal";
    this.spring = new Spring(
      0,
      config.spring ?? { stiffness: 620, damping: 44, mass: 0.7, restDisplacementThreshold: 1e-3, restThreshold: 0.01 }
    );
    this.bar.style.transformOrigin = this.orientation === "horizontal" ? "left center" : "center top";
    const initial = this.readProgress();
    this.spring.setValue(initial);
    this.spring.setTarget(initial);
    this.apply();
    this.source.addEventListener("scroll", this.onScroll, { passive: true });
    if (this.source === window) {
      window.addEventListener("resize", this.onScroll, { passive: true });
    }
  }
  readProgress() {
    if (this.source === window) {
      const doc = document.documentElement;
      const max2 = Math.max(0, doc.scrollHeight - window.innerHeight);
      return max2 > 0 ? Math.max(0, Math.min(1, window.scrollY / max2)) : 0;
    }
    const el = this.source;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    return max > 0 ? Math.max(0, Math.min(1, el.scrollTop / max)) : 0;
  }
  apply() {
    const p = Math.max(0, Math.min(1, this.spring.value));
    this.bar.style.transform = this.orientation === "horizontal" ? `scaleX(${p.toFixed(4)})` : `scaleY(${p.toFixed(4)})`;
  }
  kick() {
    if (this.animId !== null || this.destroyed) return;
    this.animId = this.scheduler.schedule((now) => {
      const active = this.spring.tick(now);
      this.apply();
      if (!active) this.animId = null;
      return active;
    });
  }
  refresh() {
    this.onScroll();
  }
  destroy() {
    this.destroyed = true;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.source.removeEventListener("scroll", this.onScroll);
    if (this.source === window) {
      window.removeEventListener("resize", this.onScroll);
    }
    this.bar.style.transform = "";
  }
};

// src/math/sdf.ts
function sdfRoundedRect(px, py, cx, cy, halfW, halfH, radius) {
  const dx = Math.abs(px - cx) - (halfW - radius);
  const dy = Math.abs(py - cy) - (halfH - radius);
  const outsideDist = Math.sqrt(
    Math.max(dx, 0) * Math.max(dx, 0) + Math.max(dy, 0) * Math.max(dy, 0)
  );
  const insideDist = Math.min(Math.max(dx, dy), 0);
  return outsideDist + insideDist - radius;
}
function smoothMin(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * h * k * (1 / 6);
}

// src/animations/metaball-surface.ts
var nextFilter = 0;
function color(value) {
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data;
}
var MetaballSurface = class {
  constructor(host, cfg) {
    this.host = host;
    this.cfg = cfg;
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.map = document.createElement("canvas");
    this.mapCtx = this.map.getContext("2d");
    this.lens = document.createElement("div");
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.profile = refractionProfile(28, 36, 1.5);
    this.sceneVersion = "";
    this.field = new Float32Array(0);
    const id = "ql-metaball-" + ++nextFilter;
    this.svg.innerHTML = `<defs><filter id="${id}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage preserveAspectRatio="none" width="100%" height="100%" result="encoded"/>
      <feComponentTransfer in="encoded" result="normal"><feFuncR type="linear" slope="1.003937" intercept="-0.003937"/><feFuncG type="linear" slope="1.003937" intercept="-0.003937"/></feComponentTransfer>
      <feDisplacementMap in="SourceGraphic" in2="normal" scale="48" xChannelSelector="R" yChannelSelector="G"/>
    </filter></defs>`;
    this.image = this.svg.querySelector("feImage");
    this.svg.style.cssText = "position:absolute;width:0;height:0;pointer-events:none";
    for (const layer of [this.lens, this.canvas]) {
      layer.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
      layer.setAttribute("aria-hidden", "true");
    }
    this.lens.style.backdropFilter = "url(#" + id + ")";
    this.tint = color(cfg.bridgeColor);
    this.rim = color(cfg.bridgeRimColor);
    if (!cfg.backdrop) host.append(this.svg, this.lens);
    host.append(this.canvas);
  }
  /** Call updatePositions after changing the pixels of a supplied backdrop. */
  refreshBackdrop() {
    this.sceneVersion = "";
  }
  draw(shapes, blend) {
    const width = this.host.clientWidth, height = this.host.clientHeight;
    if (!width || !height) return;
    const step = Math.max(0.5, this.cfg.resolution);
    const w = Math.ceil(width / step), h = Math.ceil(height / step);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = this.map.width = w;
      this.canvas.height = this.map.height = h;
    }
    const backdrop = this.cfg.backdrop;
    if (backdrop && backdrop.width && backdrop.height) {
      const version = backdrop.width + "x" + backdrop.height;
      if (this.sceneVersion !== version) {
        this.scene = backdrop.getContext("2d").getImageData(0, 0, backdrop.width, backdrop.height);
        this.sceneVersion = version;
      }
    }
    this.ctx.clearRect(0, 0, w, h);
    if (!shapes.length) {
      this.lens.hidden = true;
      return;
    }
    this.lens.hidden = false;
    const sx = width / w, sy = height / h;
    const pad = blend + 4 * step;
    const left = Math.max(0, Math.floor((Math.min(...shapes.map((s) => s.cx - s.rx)) - pad) / sx));
    const top = Math.max(0, Math.floor((Math.min(...shapes.map((s) => s.cy - s.ry)) - pad) / sy));
    const right = Math.min(w, Math.ceil((Math.max(...shapes.map((s) => s.cx + s.rx)) + pad) / sx));
    const bottom = Math.min(h, Math.ceil((Math.max(...shapes.map((s) => s.cy + s.ry)) + pad) / sy));
    const cols = right - left, rows = bottom - top;
    if (cols < 1 || rows < 1) {
      this.lens.hidden = true;
      return;
    }
    const stride = cols + 2, size = stride * (rows + 2);
    if (this.field.length < size) this.field = new Float32Array(size);
    const field = this.field;
    for (let y = -1; y <= rows; y++) {
      for (let x = -1; x <= cols; x++) {
        const px = (left + x + 0.5) * sx, py = (top + y + 0.5) * sy;
        let distance = Infinity;
        for (const s of shapes) {
          const d = sdfRoundedRect(px, py, s.cx, s.cy, s.rx, s.ry, s.radius);
          distance = blend > 0 ? smoothMin(distance, d, blend) : Math.min(distance, d);
        }
        field[(y + 1) * stride + x + 1] = distance;
      }
    }
    const scene = this.scene;
    const pixels = this.ctx.createImageData(cols, rows);
    const map = scene ? void 0 : this.mapCtx.createImageData(cols, rows);
    if (map) {
      this.mapCtx.fillStyle = "#808000";
      this.mapCtx.fillRect(0, 0, w, h);
    }
    const bezel = Math.max(1, Math.min(44, ...shapes.map((s) => Math.min(s.rx, s.ry))));
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = 4 * (y * cols + x), p = (y + 1) * stride + x + 1;
        if (map) {
          map.data[i] = map.data[i + 1] = 128;
          map.data[i + 3] = 255;
        }
        const depth = -field[p], coverage = Math.min(1, 0.5 + depth / step);
        if (coverage <= 0) continue;
        const nx = (field[p + 1] - field[p - 1]) / (2 * sx);
        const ny = (field[p + stride] - field[p - stride]) / (2 * sy);
        const u = Math.max(0, Math.min(1, depth / bezel));
        const bend = this.profile[Math.round(u * PROFILE_SAMPLES)];
        const dx = -nx * bend, dy = -ny * bend;
        if (map) {
          map.data[i] += dx * 126;
          map.data[i + 1] += dy * 126;
        }
        const edge = Math.max(0, 1 - Math.max(0, depth) / Math.max(0.1, this.cfg.bridgeRimWidth + step));
        const light = -(nx * 0.52 + ny * 0.85);
        const slope = 1 - u;
        const glint = Math.pow(Math.max(0, light), 5) * slope ** 3;
        const reflection = Math.min(1, (edge * (0.3 + 0.66 * light * light) + glint * 0.48) * this.rim[3] / 255);
        const tint = this.cfg.bridgeOpacity * this.tint[3] / 255;
        const alpha = reflection + tint * (1 - reflection);
        let source = 0, across = 0, down = 0, fx = 0, fy = 0;
        if (scene) {
          const bx = Math.min(scene.width - 1, Math.max(0, ((left + x + 0.5) * sx + dx * 24) * scene.width / width - 0.5));
          const by = Math.min(scene.height - 1, Math.max(0, ((top + y + 0.5) * sy + dy * 24) * scene.height / height - 0.5));
          const ix = Math.floor(bx), iy = Math.floor(by);
          source = 4 * (iy * scene.width + ix);
          across = ix < scene.width - 1 ? 4 : 0;
          down = iy < scene.height - 1 ? scene.width * 4 : 0;
          fx = bx - ix;
          fy = by - iy;
        }
        for (let c = 0; c < 3; c++) {
          const lit = this.rim[c] * reflection + this.tint[c] * tint * (1 - reflection);
          if (scene) {
            const k = source + c;
            const first = scene.data[k] * (1 - fx) + scene.data[k + across] * fx;
            const second = scene.data[k + down] * (1 - fx) + scene.data[k + down + across] * fx;
            pixels.data[i + c] = lit + (first + (second - first) * fy) * (1 - alpha);
          } else {
            pixels.data[i + c] = lit / Math.max(alpha, 1e-3);
          }
        }
        pixels.data[i + 3] = 255 * coverage * (scene ? 1 : alpha);
      }
    }
    this.ctx.putImageData(pixels, left, top);
    if (map) {
      this.mapCtx.putImageData(map, left, top);
      this.image.setAttribute("href", this.map.toDataURL());
    }
  }
  destroy() {
    this.canvas.remove();
    this.svg.remove();
    this.lens.remove();
  }
};

// src/animations/group.ts
var DEFAULT_GROUP_CONFIG = {
  mergeDistance: 60,
  blendRadius: 24,
  spring: "liquidMerge",
  resolution: 3,
  renderBlob: true,
  bridgeOpacity: 0.15,
  bridgeColor: "rgba(255, 255, 255, 0.08)",
  bridgeRimColor: "rgba(255, 255, 255, 0.5)",
  bridgeRimWidth: 1.5,
  onMerge: void 0,
  onSplit: void 0
};
var LiquidGroup = class {
  constructor(container, config = {}) {
    this.container = container;
    this.members = /* @__PURE__ */ new Map();
    this.scheduler = AnimationScheduler.shared();
    this.animId = null;
    this.cfg = { ...DEFAULT_GROUP_CONFIG, ...config };
    this.blendSpring = new Spring(1, this.cfg.spring);
    if (this.cfg.renderBlob) {
      if (getComputedStyle(container).position === "static") {
        this.previousPosition = container.style.position;
        container.style.position = "relative";
      }
      this.surface = new MetaballSurface(container, this.cfg);
    }
    this.observer = new MutationObserver(() => this.schedule());
    this.observer.observe(container, { subtree: true, childList: true, attributes: true, attributeFilter: ["style", "class"] });
    this.sizes = new ResizeObserver(() => this.schedule());
    this.sizes.observe(container);
  }
  add(el) {
    if (this.members.has(el)) return;
    this.members.set(el, { el, cx: 0, cy: 0, rx: 0, ry: 0, radius: 0, merged: /* @__PURE__ */ new Set() });
    this.sizes.observe(el);
    this.schedule();
  }
  remove(el) {
    this.sizes.unobserve(el);
    this.members.delete(el);
    for (const info of this.members.values()) info.merged.delete(el);
    this.schedule();
  }
  updatePositions() {
    this.surface?.refreshBackdrop();
    this.schedule();
  }
  merge(_elements, spring) {
    this.blendSpring = new Spring(0, spring || this.cfg.spring);
    this.blendSpring.setTarget(1);
    this.schedule();
  }
  split(spring) {
    this.blendSpring = new Spring(this.blendSpring.value, spring || "liquidSplit");
    this.blendSpring.setTarget(0);
    this.schedule();
  }
  schedule() {
    if (this.animId !== null) return;
    const reduced = AnimationScheduler.prefersReducedMotion();
    const id = this.scheduler.schedule((now) => {
      const moving = this.blendSpring.tick(now);
      const rect = this.container.getBoundingClientRect();
      const scaleX = rect.width / (this.container.offsetWidth || 1) || 1;
      const scaleY = rect.height / (this.container.offsetHeight || 1) || 1;
      const shapes = [...this.members.values()];
      for (const s of shapes) {
        const bounds = s.el.getBoundingClientRect();
        s.rx = bounds.width / scaleX / 2;
        s.ry = bounds.height / scaleY / 2;
        s.cx = (bounds.left - rect.left) / scaleX + s.rx - this.container.clientLeft + this.container.scrollLeft;
        s.cy = (bounds.top - rect.top) / scaleY + s.ry - this.container.clientTop + this.container.scrollTop;
        const radius = getComputedStyle(s.el).borderTopLeftRadius;
        const limit = Math.min(s.rx, s.ry);
        s.radius = Math.min(limit, (parseFloat(radius) || 0) * (radius.includes("%") ? limit / 50 : 1));
      }
      const reach = Math.max(0, Math.min(this.cfg.mergeDistance, this.cfg.blendRadius) * this.blendSpring.value);
      this.surface?.draw(shapes.filter((s) => s.rx > 0 && s.ry > 0), reach * 3);
      for (let i = 0; i < shapes.length; i++) {
        const a = shapes[i];
        for (const b of shapes.slice(i + 1)) {
          const gap = sdfRoundedRect(a.cx, a.cy, b.cx, b.cy, a.rx + b.rx, a.ry + b.ry, a.radius + b.radius);
          const joined = gap < reach && a.rx > 0 && b.rx > 0;
          if (joined === a.merged.has(b.el)) continue;
          if (joined) {
            a.merged.add(b.el);
            b.merged.add(a.el);
            this.cfg.onMerge?.([a.el, b.el]);
          } else {
            a.merged.delete(b.el);
            b.merged.delete(a.el);
            this.cfg.onSplit?.([a.el, b.el]);
          }
        }
      }
      if (!moving) this.animId = null;
      return moving;
    });
    if (!reduced) this.animId = id;
  }
  getMergedWith(el) {
    return [...this.members.get(el)?.merged ?? []];
  }
  areMerged(a, b) {
    return this.members.get(a)?.merged.has(b) ?? false;
  }
  destroy() {
    if (this.animId !== null) this.scheduler.cancel(this.animId);
    this.observer.disconnect();
    this.sizes.disconnect();
    this.surface?.destroy();
    if (this.previousPosition !== void 0) this.container.style.position = this.previousPosition;
    this.members.clear();
  }
};
var DEFAULT_TAB_SPRING = {
  stiffness: 860,
  damping: 34,
  mass: 0.68,
  restDisplacementThreshold: 0.5,
  restThreshold: 12
};
var DEFAULT_SCALE_SPRING = {
  stiffness: 920,
  damping: 42,
  mass: 0.68,
  restDisplacementThreshold: 6e-3,
  restThreshold: 0.08
};
function resolveTabPosSpring(spring) {
  if (!spring) return DEFAULT_TAB_SPRING;
  if (typeof spring === "string") return spring;
  return { restDisplacementThreshold: 0.5, restThreshold: 12, ...spring };
}
function resolveTabScaleSpring(spring) {
  if (!spring) return DEFAULT_SCALE_SPRING;
  if (typeof spring === "string") return spring;
  return { restDisplacementThreshold: 6e-3, restThreshold: 0.08, ...spring };
}
var DEFAULT_TAB_GLASS = {
  quality: "medium",
  appearance: "dark",
  blur: 6,
  refractionStrength: 14,
  bezelWidth: 12,
  thickness: 14,
  tintOpacity: 0.14,
  edgeHighlight: 0.85,
  specularStrength: 0.36,
  elevation: 0
};
var LiquidTabBar = class {
  constructor(container, items, config) {
    this.hoverEl = null;
    this.glassEngine = null;
    this.currentIndex = 0;
    this.hoverVisible = false;
    this.hoverAnimId = null;
    this.targetX = 0;
    this.targetY = 0;
    this.targetW = 0;
    this.targetH = 0;
    this.bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    this.lastVisual = { x: 0, y: 0, w: 0, h: 0 };
    this.animId = null;
    this.resizeObs = null;
    this.destroyed = false;
    this.onHoverOver = (e) => {
      if (this.destroyed || !this.hoverEl) return;
      const target = e.target;
      const item = this.items.find((it) => it === target || it.contains(target));
      if (!item) return;
      const { x, y, w, h } = this.measureItem(item);
      if (!this.hoverVisible || AnimationScheduler.prefersReducedMotion()) {
        this.hxSpring.setValue(x);
        this.hxSpring.setTarget(x);
        this.hySpring.setValue(y);
        this.hySpring.setTarget(y);
        this.hwSpring.setValue(w);
        this.hwSpring.setTarget(w);
        this.hhSpring.setValue(h);
        this.hhSpring.setTarget(h);
        this.applyHover();
        this.hoverVisible = true;
        this.hoverEl.style.opacity = "1";
        return;
      }
      this.hxSpring.setTarget(x);
      this.hySpring.setTarget(y);
      this.hwSpring.setTarget(w);
      this.hhSpring.setTarget(h);
      this.hoverEl.style.opacity = "1";
      if (this.hoverAnimId === null) {
        this.hoverAnimId = this.scheduler.schedule((now) => {
          const a = this.hxSpring.tick(now);
          const b = this.hySpring.tick(now);
          const c = this.hwSpring.tick(now);
          const d = this.hhSpring.tick(now);
          const active = a || b || c || d;
          this.applyHover();
          if (!active) this.hoverAnimId = null;
          return active;
        });
      }
    };
    this.onHoverLeave = () => {
      this.hoverVisible = false;
      if (this.hoverEl) this.hoverEl.style.opacity = "0";
    };
    ensureAnimStyles();
    this.container = container;
    this.items = items;
    this.cfg = { orientation: "horizontal", hoverFollower: false, stretch: 0.18, ...config };
    this.scheduler = AnimationScheduler.shared();
    const posSpringCfg = resolveTabPosSpring(this.cfg.spring);
    const scaleSpringCfg = resolveTabScaleSpring(this.cfg.spring);
    this.xSpring = new Spring(0, posSpringCfg);
    this.ySpring = new Spring(0, posSpringCfg);
    this.wScaleSpring = new Spring(1, scaleSpringCfg);
    this.hScaleSpring = new Spring(1, scaleSpringCfg);
    this.hxSpring = new Spring(0, "snappy");
    this.hySpring = new Spring(0, "snappy");
    this.hwSpring = new Spring(0, "snappy");
    this.hhSpring = new Spring(0, "snappy");
    if (getComputedStyle(container).position === "static") {
      container.style.position = "relative";
    }
    if (this.cfg.hoverFollower) {
      this.createHoverFollower();
    }
    this.indicator = document.createElement("div");
    this.indicator.className = "ql-tab-indicator";
    this.indicator.setAttribute("aria-hidden", "true");
    Object.assign(this.indicator.style, {
      position: "absolute",
      top: "0",
      left: "0",
      transformOrigin: "center center",
      pointerEvents: "none",
      transition: "none"
    });
    container.insertBefore(this.indicator, container.firstChild ? this.hoverEl ? this.hoverEl.nextSibling : container.firstChild : null);
    if (items.length > 0) {
      this.selectImmediate(0);
    }
    this.syncGlassEngine();
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObs = new ResizeObserver(() => {
        if (!this.destroyed && this.items.length > 0 && this.currentIndex < this.items.length) {
          this.selectImmediate(this.currentIndex);
        }
      });
      this.resizeObs.observe(container);
    }
  }
  createHoverFollower() {
    if (this.hoverEl) return;
    const hover = document.createElement("div");
    hover.className = "ql-tab-hover";
    hover.setAttribute("aria-hidden", "true");
    Object.assign(hover.style, {
      position: "absolute",
      top: "0",
      left: "0",
      pointerEvents: "none",
      opacity: "0"
    });
    this.container.insertBefore(hover, this.container.firstChild);
    this.hoverEl = hover;
    this.container.addEventListener("pointerover", this.onHoverOver, { passive: true });
    this.container.addEventListener("focusin", this.onHoverOver, { passive: true });
    this.container.addEventListener("pointerleave", this.onHoverLeave, { passive: true });
  }
  removeHoverFollower() {
    if (this.hoverAnimId !== null) {
      this.scheduler.cancel(this.hoverAnimId);
      this.hoverAnimId = null;
    }
    this.container.removeEventListener("pointerover", this.onHoverOver);
    this.container.removeEventListener("focusin", this.onHoverOver);
    this.container.removeEventListener("pointerleave", this.onHoverLeave);
    this.hoverEl?.remove();
    this.hoverEl = null;
    this.hoverVisible = false;
  }
  syncGlassEngine() {
    if (this.cfg.glass) {
      const sample = this.items[0] || this.container;
      const sampleStyle = getComputedStyle(sample);
      const rawRadius = parseFloat(sampleStyle.borderTopLeftRadius) || parseFloat(getComputedStyle(this.container).borderTopLeftRadius) || 10;
      const detectedRadius = Math.min(rawRadius, Math.max(8, (this.targetH || 36) / 2));
      const extra = typeof this.cfg.glass === "object" ? this.cfg.glass : {};
      const nextCfg = {
        ...DEFAULT_TAB_GLASS,
        borderRadius: detectedRadius,
        ...extra
      };
      if (this.glassEngine) {
        this.glassEngine.setConfig(nextCfg);
      } else {
        this.glassEngine = new LiquidGlassEngine(this.indicator, nextCfg);
      }
    } else if (this.glassEngine) {
      this.glassEngine.destroy();
      this.glassEngine = null;
    }
  }
  measureItem(el) {
    const containerRect = this.container.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const scaleX = containerRect.width / (this.container.offsetWidth || 1) || 1;
    const scaleY = containerRect.height / (this.container.offsetHeight || 1) || 1;
    return {
      x: (rect.left - containerRect.left) / scaleX - this.container.clientLeft + this.container.scrollLeft,
      y: (rect.top - containerRect.top) / scaleY - this.container.clientTop + this.container.scrollTop,
      w: rect.width / scaleX,
      h: rect.height / scaleY
    };
  }
  measureBounds() {
    if (this.items.length === 0) return;
    const rects = this.items.map((el) => this.measureItem(el));
    const itemMinX = Math.min(...rects.map((r) => r.x));
    const itemMaxX = Math.max(...rects.map((r) => r.x + r.w));
    const itemMinY = Math.min(...rects.map((r) => r.y));
    const itemMaxY = Math.max(...rects.map((r) => r.y + r.h));
    const maxW = Math.max(...rects.map((r) => r.w));
    const maxH = Math.max(...rects.map((r) => r.h));
    const clientW = this.container.clientWidth || itemMaxX;
    const clientH = this.container.clientHeight || itemMaxY;
    const singleRow = itemMaxY - itemMinY <= maxH + 2;
    const singleCol = itemMaxX - itemMinX <= maxW + 2;
    this.bounds = {
      minX: singleCol ? Math.max(0, Math.min(itemMinX, itemMinX - 2)) : Math.max(0, itemMinX),
      maxX: singleCol ? Math.min(clientW, Math.max(itemMaxX, itemMaxX + 2)) : Math.min(clientW, itemMaxX),
      minY: singleRow ? Math.max(0, Math.min(itemMinY, itemMinY - 2)) : Math.max(0, itemMinY),
      maxY: singleRow ? Math.min(clientH, Math.max(itemMaxY, itemMaxY + 2)) : Math.min(clientH, itemMaxY)
    };
  }
  applyHover() {
    if (!this.hoverEl) return;
    this.hoverEl.style.width = `${Math.max(0, this.hwSpring.value).toFixed(1)}px`;
    this.hoverEl.style.height = `${Math.max(0, this.hhSpring.value).toFixed(1)}px`;
    this.hoverEl.style.transform = `translate3d(${this.hxSpring.value.toFixed(2)}px, ${this.hySpring.value.toFixed(2)}px, 0)`;
  }
  /**
   * Select a tab — the indicator glides and stretches to it with liquid spring physics.
   */
  select(index) {
    if (index === this.currentIndex) return;
    if (index < 0 || index >= this.items.length) return;
    this.measureBounds();
    const fallback = this.measureItem(this.items[this.currentIndex]);
    const prevCenterX = this.lastVisual.w > 0 ? this.lastVisual.x + this.lastVisual.w / 2 : fallback.x + fallback.w / 2;
    const prevCenterY = this.lastVisual.h > 0 ? this.lastVisual.y + this.lastVisual.h / 2 : fallback.y + fallback.h / 2;
    const currW = this.lastVisual.w > 0 ? this.lastVisual.w : fallback.w;
    const currH = this.lastVisual.h > 0 ? this.lastVisual.h : fallback.h;
    const next = this.measureItem(this.items[index]);
    this.currentIndex = index;
    if (AnimationScheduler.prefersReducedMotion()) {
      this.selectImmediate(index);
      return;
    }
    this.targetX = next.x;
    this.targetY = next.y;
    this.targetW = next.w;
    this.targetH = next.h;
    this.indicator.style.width = `${next.w.toFixed(1)}px`;
    this.indicator.style.height = `${next.h.toFixed(1)}px`;
    this.xSpring.setValue(prevCenterX - next.w / 2, this.xSpring.velocity);
    this.xSpring.setTarget(next.x);
    this.ySpring.setValue(prevCenterY - next.h / 2, this.ySpring.velocity);
    this.ySpring.setTarget(next.y);
    this.wScaleSpring.setValue(currW / Math.max(1, next.w), 0);
    this.wScaleSpring.setTarget(1);
    this.hScaleSpring.setValue(currH / Math.max(1, next.h), 0);
    this.hScaleSpring.setTarget(1);
    this.applyIndicator(true);
    this.startAnimation();
  }
  /** Set active tab index and animate if changed. */
  setActiveIndex(index) {
    this.select(index);
  }
  /** Set tab without animation */
  selectImmediate(index) {
    if (index < 0 || index >= this.items.length) return;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.currentIndex = index;
    this.measureBounds();
    const m = this.measureItem(this.items[index]);
    this.targetX = m.x;
    this.targetY = m.y;
    this.targetW = m.w;
    this.targetH = m.h;
    this.xSpring.setValue(m.x, 0);
    this.xSpring.setTarget(m.x);
    this.ySpring.setValue(m.y, 0);
    this.ySpring.setTarget(m.y);
    this.wScaleSpring.setValue(1, 0);
    this.wScaleSpring.setTarget(1);
    this.hScaleSpring.setValue(1, 0);
    this.hScaleSpring.setTarget(1);
    this.indicator.style.width = `${m.w.toFixed(1)}px`;
    this.indicator.style.height = `${m.h.toFixed(1)}px`;
    this.applyIndicator(false);
  }
  /** Replace tracked tab elements cleanly when dynamic options change. */
  updateItems(items, activeIndex) {
    this.items = items;
    const nextIdx = activeIndex ?? Math.min(this.currentIndex, Math.max(0, items.length - 1));
    if (items.length > 0) this.selectImmediate(nextIdx);
  }
  /** Update spring, glass, stretch, or hoverFollower configuration live. */
  updateConfig(config) {
    this.cfg = { ...this.cfg, ...config };
    if (config.spring !== void 0) {
      const posCfg = resolveTabPosSpring(config.spring);
      const scaleCfg = resolveTabScaleSpring(config.spring);
      if (typeof posCfg === "string") {
        this.xSpring = new Spring(this.xSpring.value, posCfg);
        this.xSpring.setTarget(this.targetX);
        this.ySpring = new Spring(this.ySpring.value, posCfg);
        this.ySpring.setTarget(this.targetY);
        this.wScaleSpring = new Spring(this.wScaleSpring.value, scaleCfg);
        this.wScaleSpring.setTarget(1);
        this.hScaleSpring = new Spring(this.hScaleSpring.value, scaleCfg);
        this.hScaleSpring.setTarget(1);
      } else {
        this.xSpring.updateConfig(posCfg);
        this.ySpring.updateConfig(posCfg);
        this.wScaleSpring.updateConfig(scaleCfg);
        this.hScaleSpring.updateConfig(scaleCfg);
      }
    }
    if (config.hoverFollower !== void 0) {
      if (config.hoverFollower) this.createHoverFollower();
      else this.removeHoverFollower();
    }
    if (config.glass !== void 0) {
      this.syncGlassEngine();
    }
  }
  /** Get indicator element (to inspect or style) */
  getIndicator() {
    return this.indicator;
  }
  applyIndicator(withStretch) {
    const out = computeBoundedJellyBox({
      rawX: this.xSpring.value,
      rawY: this.ySpring.value,
      width: Math.max(1, this.targetW),
      height: Math.max(1, this.targetH),
      scaleX: this.wScaleSpring.value,
      scaleY: this.hScaleSpring.value,
      vx: withStretch ? this.xSpring.velocity : 0,
      vy: withStretch ? this.ySpring.velocity : 0,
      minX: this.bounds.minX,
      maxX: this.bounds.maxX,
      minY: this.bounds.minY,
      maxY: this.bounds.maxY,
      stretch: withStretch ? this.cfg.stretch ?? 0.18 : 0,
      maxWallBulge: 1.09
    });
    this.lastVisual = {
      x: out.visualLeft,
      y: out.visualTop,
      w: out.visualRight - out.visualLeft,
      h: out.visualBottom - out.visualTop
    };
    this.indicator.style.transform = `translate3d(${out.x.toFixed(2)}px, ${out.y.toFixed(2)}px, 0) scale(${out.scaleX.toFixed(4)}, ${out.scaleY.toFixed(4)})`;
  }
  startAnimation() {
    if (this.animId !== null || this.destroyed) return;
    this.animId = this.scheduler.schedule((now) => {
      const a = this.xSpring.tick(now);
      const b = this.ySpring.tick(now);
      const c = this.wScaleSpring.tick(now);
      const d = this.hScaleSpring.tick(now);
      const active = a || b || c || d;
      this.applyIndicator(active);
      if (!active) {
        this.animId = null;
      }
      return active;
    });
  }
  destroy() {
    this.destroyed = true;
    if (this.animId !== null) {
      this.scheduler.cancel(this.animId);
      this.animId = null;
    }
    this.resizeObs?.disconnect();
    this.resizeObs = null;
    this.removeHoverFollower();
    this.glassEngine?.destroy();
    this.glassEngine = null;
    this.indicator.remove();
  }
};

export {
  SPRING_PRESETS,
  Spring,
  SpringVector,
  AnimationScheduler,
  computeFlowRect,
  computeSwitchStretch,
  computeLiquidDropTransform,
  computeBoundedJellyBox,
  LiquidInteractive,
  LiquidSwitch,
  LiquidMorphModal,
  LiquidPopover,
  LiquidContentSwap,
  LiquidScrollTrack,
  LiquidGroup,
  LiquidTabBar
};
