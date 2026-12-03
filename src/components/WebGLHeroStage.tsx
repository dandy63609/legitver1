"use client";

import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import { HeroBackdrop } from "@/components/HeroBackdrop";

const QUAD_VERT = `#version 300 es
in vec2 aPos;
out vec2 uv;
void main() {
  uv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Pass 1: 1/20-scale ping-pong velocity advection buffer (busybox.io Oc pattern: radius 0.16, decay 0.965, maxf 0.06)
const FLOW_FRAG = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform sampler2D uPrev;
uniform vec2 uMouse, uVel, uPx;
uniform float uAspect, uRadius, uDecay, uMaxF, uUseFloat;

vec2 decode(vec2 q) {
  vec2 raw = texture(uPrev, q).xy;
  if (uUseFloat > 0.5) return raw;
  return (raw * 2.0 - 1.0) * uMaxF;
}

vec2 diffuse(vec2 q) {
  return 0.4 * decode(q)
    + 0.15 * (
      decode(q + vec2(uPx.x, 0.0))
      + decode(q - vec2(uPx.x, 0.0))
      + decode(q + vec2(0.0, uPx.y))
      + decode(q - vec2(0.0, uPx.y))
    );
}

void main() {
  vec2 f = diffuse(uv);
  f = diffuse(clamp(uv - f * 0.015, vec2(0.001), vec2(0.999))) * uDecay;
  vec2 d = uv - uMouse;
  d.x *= uAspect;
  f += uVel * exp(-dot(d, d) / (uRadius * uRadius));
  float m = length(f);
  if (m > uMaxF) f *= uMaxF / m;
  if (uUseFloat > 0.5) {
    o = vec4(f, 0.0, 1.0);
  } else {
    o = vec4(clamp((f / max(uMaxF, 0.0001)) * 0.5 + 0.5, 0.0, 1.0), 0.5, 1.0);
  }
}`;

// 4-Layer 3D Vertical-Fiber Silk Curtains (inter-layer occlusion shadows + feathered crests + per-layer parallax)
const SILK_CURTAINS_GLSL = `
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Stretched vertical silk-filament noise aligned to draped flow curves
float strandNoise(vec2 p, float freqX, float t) {
  float n1 = vnoise(vec2(p.x * freqX, p.y * 2.6 - t * 0.11));
  float n2 = vnoise(vec2(p.x * freqX * 2.15 + 3.7, p.y * 4.8 + t * 0.09));
  return n1 * 0.62 + n2 * 0.38;
}

// Reusable volumetric lower-anchored 3D silk curtain layer (occlusion shadow + feathered backlit crest + pleat folds)
vec3 compositeLowerCurtain(
  vec3 bgCol,
  vec2 uv,
  float aspect,
  float t,
  float baseH,
  float slopeX,
  float amp1,
  float freq1,
  float spd1,
  float phase,
  float freqX,
  float shadowDist,
  float shadowStrength,
  vec3 lightCol,
  vec3 valleyCol,
  vec3 rimCol,
  vec3 shadowTint,
  float leftFadeEnd
) {
  float xScaled = uv.x * aspect;
  float sway = sin(uv.y * 2.6 - t * 0.32 + phase) * 0.042 + cos(uv.x * 2.2 + t * 0.18 - phase) * 0.018;
  float pleatCoord = xScaled + sway;

  float pleat = vnoise(vec2(pleatCoord * 6.5 + t * 0.085, uv.y * 1.15 + phase));
  float fine = strandNoise(vec2(pleatCoord, uv.y + phase * 0.2), freqX, t);

  float crest = baseH
    + uv.x * slopeX
    + amp1 * sin(uv.x * freq1 + t * spd1 + phase)
    + amp1 * 0.42 * sin(uv.x * freq1 * 1.85 - t * spd1 * 0.7 + phase * 1.7)
    + amp1 * 0.25 * sin(uv.x * 2.4 + t * 0.42 + phase)
    + (pleat - 0.5) * 0.042;

  float sd = (crest + (fine - 0.5) * 0.026) - uv.y;
  float xFade = leftFadeEnd > 0.01 ? smoothstep(leftFadeEnd - 0.22, leftFadeEnd + 0.16, uv.x) : 1.0;

  // 1. Directional occlusion shadow cast onto deeper layers behind crest
  float occBand = clamp(1.0 + sd / max(shadowDist, 0.001), 0.0, 1.0);
  float occ = smoothstep(0.0, 1.0, occBand) * (1.0 - smoothstep(-0.016, 0.016, sd)) * xFade;
  vec3 shadowedBg = mix(bgCol, shadowTint, occ * shadowStrength);

  // 2. Soft volumetric curtain silhouette
  float mask = smoothstep(-0.016, 0.018, sd) * xFade;

  // 3. 3D pleat shading + fine filament comb texture inside the curtain
  float depthIn = max(0.0, sd);
  float pleatFold = smoothstep(0.22, 0.86, pleat) * 0.62 + fine * 0.38;
  float verticalGrad = smoothstep(0.45, 0.0, depthIn);
  vec3 curtainCol = mix(valleyCol, lightCol, clamp(pleatFold * (0.68 + verticalGrad * 0.32), 0.0, 1.0));

  // 4. Feathered backlit cream rim catchlight illuminating the top filament tips
  float rimGlow = exp(-depthIn * 24.0) * (0.48 + fine * 0.65);
  curtainCol = mix(curtainCol, rimCol, clamp(rimGlow * 0.82, 0.0, 0.92));

  return mix(shadowedBg, curtainCol, mask);
}

// Far Layer 0: Upper-left sage-emerald silk drape anchored away from center/top-right text
vec3 compositeUpperLeftDrape(
  vec3 bgCol,
  vec2 uv,
  float aspect,
  float t,
  vec3 lightCol,
  vec3 valleyCol,
  vec3 rimCol,
  vec3 shadowTint
) {
  float xScaled = uv.x * aspect;
  float sway = sin(uv.y * 2.6 + t * 0.28 + 1.2) * 0.044;
  float pleatCoord = xScaled + sway;

  float pleat = vnoise(vec2(pleatCoord * 5.8 - t * 0.075, uv.y * 1.2));
  float fine = strandNoise(vec2(pleatCoord + 2.1, uv.y), 95.0, t);

  float bottomEdge = 0.64 + (uv.x - 0.15) * 0.62
    + 0.048 * sin(uv.x * 5.4 - t * 0.26 + 0.8)
    + (pleat - 0.5) * 0.036;

  float sd = uv.y - (bottomEdge + (fine - 0.5) * 0.024);
  float fadeR = 1.0 - smoothstep(0.42, 0.68, uv.x);

  float occBand = clamp(1.0 + sd / 0.07, 0.0, 1.0);
  float occ = smoothstep(0.0, 1.0, occBand) * (1.0 - smoothstep(-0.018, 0.018, sd)) * fadeR;
  vec3 shadowedBg = mix(bgCol, shadowTint, occ * 0.14);

  float mask = smoothstep(-0.018, 0.020, sd) * fadeR;
  float edgeDist = max(0.0, sd);
  float fold = smoothstep(0.24, 0.85, pleat) * 0.6 + fine * 0.4;
  vec3 drapeCol = mix(valleyCol, lightCol, fold);
  float rimGlow = exp(-edgeDist * 20.0) * (0.45 + fine * 0.55);
  drapeCol = mix(drapeCol, rimCol, clamp(rimGlow * 0.72, 0.0, 0.85));

  return mix(shadowedBg, drapeCol, mask);
}

vec3 renderSilkCurtains(vec2 uv, float aspect, float t, vec2 cam, vec2 flow, float flowStrength, float blurBoost) {
  vec3 paper = vec3(0.969, 0.953, 0.933); // Calm #F7F3EE archival paper distance anchor
  vec3 col = paper;

  float tb = t * (1.0 + 0.55 * blurBoost);
  float ampScale = 1.0 + 0.45 * blurBoost;

  // Gentle 0.12 flow sway + autonomous idle wave (boosted in soft-focus blurred Band 2+)
  vec2 f = flow * flowStrength;
  vec2 idleWave = vec2(
    sin(tb * 0.36 + uv.y * 1.8) * mix(0.0045, 0.028, blurBoost),
    cos(tb * 0.28 + uv.x * 1.5) * mix(0.0035, 0.022, blurBoost)
  );

  // Layer 0 (Far Upper-Left Drape, depth 0.22): whisper sage-emerald
  vec2 uv0 = uv + cam * vec2(-0.004, -0.003) + idleWave * 0.35 - f * 0.35;
  col = compositeUpperLeftDrape(
    col, uv0, aspect, tb,
    vec3(0.862, 0.898, 0.875), // #DCE5DF whisper sage highlight
    vec3(0.710, 0.776, 0.729), // #B5C6BA sage-emerald shadow
    vec3(0.984, 0.969, 0.953),
    vec3(0.760, 0.735, 0.715)
  );

  // Layer 1 (Mid-Far Sweeping Curtain, depth 0.45): pale blush-sandstone
  vec2 uv1 = uv + cam * vec2(-0.009, -0.007) + idleWave * 0.55 - f * 0.55;
  col = compositeLowerCurtain(
    col, uv1, aspect, tb,
    0.26, 0.36, 0.055 * ampScale, 4.6, 0.26, 0.9, 108.0,
    0.070, 0.16,
    vec3(0.929, 0.878, 0.847), // #EDE0D8 pale blush
    vec3(0.847, 0.725, 0.675), // #D8B9AC blush sandstone
    vec3(0.984, 0.969, 0.953),
    vec3(0.680, 0.585, 0.545),
    0.05
  );

  // Layer 2 (Mid-Near Flowing Wave, depth 0.72): warm rose-sandstone
  vec2 uv2 = uv + cam * vec2(-0.014, -0.011) + idleWave * 0.80 - f * 0.80;
  col = compositeLowerCurtain(
    col, uv2, aspect, tb,
    0.09, 0.38, 0.062 * ampScale, 5.4, 0.31, 2.3, 128.0,
    0.065, 0.22,
    vec3(0.886, 0.765, 0.718), // #E2C3B7 warm rose-sandstone
    vec3(0.792, 0.627, 0.565), // #CAA090 sculpted rose-clay
    vec3(0.984, 0.969, 0.953),
    vec3(0.615, 0.515, 0.478),
    0.16
  );

  // Layer 3 (Closest Foreground Wave, depth 1.00): lower-right sculpted rose-clay + subtle gold whisper
  vec2 uv3 = uv + cam * vec2(-0.020, -0.016) + idleWave * 1.00 - f * 1.00;
  col = compositeLowerCurtain(
    col, uv3, aspect, tb,
    -0.06, 0.34, 0.052 * ampScale, 6.2, 0.36, 4.1, 148.0,
    0.060, 0.25,
    vec3(0.847, 0.698, 0.639), // #D8B2A3 foreground rose-clay highlight
    vec3(0.757, 0.569, 0.498), // #C1917F sculpted depth + champagne warmth
    vec3(0.976, 0.945, 0.914),
    vec3(0.575, 0.465, 0.425),
    0.34
  );

  return col;
}
`;

// Pass 2: Low-res base render of the 4-layer silk curtains for scrolled Gaussian blur fog
const BASE_FRAG = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform vec2 uView;
uniform float uTime;
${SILK_CURTAINS_GLSL}
void main() {
  float aspect = uView.x / max(uView.y, 1.0);
  vec3 col = renderSilkCurtains(uv, aspect, uTime, vec2(0.0), vec2(0.0), 0.0, 1.0);
  o = vec4(col, 1.0);
}`;

// Pass 3: Separable 9-tap Gaussian blur (busybox.io Ac pattern)
const BLUR_FRAG = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform sampler2D uSrc;
uniform vec2 uDir;

void main() {
  float w[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 c = texture(uSrc, uv).rgb * w[0];
  for (int i = 1; i < 5; i++) {
    vec2 d = uDir * float(i);
    c += (texture(uSrc, clamp(uv + d, 0.001, 0.999)).rgb + texture(uSrc, clamp(uv - d, 0.001, 0.999)).rgb) * w[i];
  }
  o = vec4(c, 1.0);
}`;

// Pass 4: Composite stage (4-layer 3D silk curtains + 0.12 whisper sway + calm negative space + scroll fog BL + 72px soft-light grain)
const COMP_FRAG = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform sampler2D uFlow, uBlur, uGrain;
uniform vec2 uView, uCam;
uniform float uTime, uFog, uFlowStrength, uMaxF, uUseFloat, uTexS;
${SILK_CURTAINS_GLSL}

vec3 softLight(vec3 b, vec3 s) {
  vec3 d = mix(((16.0 * b - 12.0) * b + 4.0) * b, sqrt(max(b, 0.0)), step(0.25, b));
  return mix(b - (1.0 - 2.0 * s) * b * (1.0 - b), b + (2.0 * s - 1.0) * (d - b), step(0.5, s));
}

void main() {
  vec2 rawF = texture(uFlow, uv).xy;
  vec2 f = (uUseFloat > 0.5) ? rawF : (rawF * 2.0 - 1.0) * uMaxF;
  float aspect = uView.x / max(uView.y, 1.0);

  vec3 paper = vec3(0.969, 0.953, 0.933);
  vec3 col = renderSilkCurtains(uv, aspect, uTime, uCam, f, uFlowStrength, 0.0);

  // Seamless atmospheric negative-space quiet zones for header nav, centered headline, and bottom-left caption
  float topQuiet = smoothstep(0.84, 0.98, uv.y) * 0.72;
  vec2 cDelta = vec2((uv.x - 0.5) * 0.78, (uv.y - 0.57) * 1.45);
  float centerQuiet = exp(-dot(cDelta, cDelta) / 0.18) * 0.62;
  float bottomLeftQuiet = smoothstep(0.24, 0.0, uv.y) * smoothstep(0.56, 0.18, uv.x) * 0.55;
  col = mix(col, paper, clamp(topQuiet + centerQuiet + bottomLeftQuiet, 0.0, 0.78));

  // Scroll-driven organic vertical strand dissolve into visibly animated bokeh silk waves (BL)
  if (uFog > 0.001) {
    float ys = 1.0 - uv.y;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    float streak = vnoise(vec2((uv.x * uView.x) / 2.6, (uv.y * uView.y) / 160.0 + uTime * 0.42));
    float field = (uFog * 2.25 - 0.72) - (1.0 - ys) + (lum - 0.52) * 0.85 + (streak - 0.5) * 0.24;
    float m = smoothstep(-0.035, 0.035, field + (hash(gl_FragCoord.xy + floor(uTime * 18.0)) - 0.5) * 0.04);
    float rim = exp(-abs(field) * 28.0) * (1.0 - m) * 0.14 * step(0.001, uFog);

    // Stronger autonomous bokeh wave drift + 2.6x blurred stir so background stays visibly alive below Hero
    vec2 macroDrift = vec2(
      sin(uTime * 0.38 + uv.y * 2.4) * 0.042 + cos(uTime * 0.23 - uv.x * 1.7) * 0.024,
      cos(uTime * 0.31 + uv.x * 2.1) * 0.036 + sin(uTime * 0.21 + uv.y * 1.9) * 0.020
    );
    vec2 blurUv = clamp(uv + macroDrift - f * (uFlowStrength * 5.7), vec2(0.004), vec2(0.996));
    float bokehBreath = 0.042 * sin(uv.x * 3.1 - uTime * 0.45 + sin(uv.y * 2.5 + uTime * 0.32));
    vec3 blurredSilk = texture(uBlur, blurUv).rgb + vec3(bokehBreath * 0.9, bokehBreath * 0.65, bokehBreath * 0.55);
    vec3 fogCol = mix(blurredSilk, paper, 0.10);
    col = mix(col, fogCol, m) + rim * vec3(0.92, 0.68, 0.56);
  }

  // Gentle internal canvas grain (complemented by global .page-tex soft-light overlay)
  vec3 grainTex = texture(uGrain, gl_FragCoord.xy / max(uTexS, 1.0)).rgb;
  col = mix(col, softLight(col, grainTex), 0.14);

  o = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

interface RenderTarget {
  tex: WebGLTexture;
  fbo: WebGLFramebuffer;
  w: number;
  h: number;
  isFloat: boolean;
}

function createFlowTarget(
  gl: WebGL2RenderingContext,
  w: number,
  h: number,
  preferFloat: boolean
): RenderTarget | null {
  const attempt = (useFloat: boolean): RenderTarget | null => {
    const tex = gl.createTexture();
    const fbo = gl.createFramebuffer();
    if (!tex || !fbo) return null;

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      useFloat ? gl.RGBA16F : gl.RGBA8,
      w,
      h,
      0,
      gl.RGBA,
      useFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
      null
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      tex,
      0
    );

    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteTexture(tex);
      gl.deleteFramebuffer(fbo);
      return null;
    }

    if (useFloat) {
      gl.clearColor(0.0, 0.0, 0.0, 1.0);
    } else {
      gl.clearColor(0.5, 0.5, 0.5, 1.0);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return { tex, fbo, w, h, isFloat: useFloat };
  };

  if (preferFloat) {
    const floatTarget = attempt(true);
    if (floatTarget) return floatTarget;
  }
  return attempt(false);
}

function createColorTarget(
  gl: WebGL2RenderingContext,
  w: number,
  h: number
): RenderTarget | null {
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) return null;

  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA8,
    w,
    h,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    tex,
    0
  );
  gl.clearColor(0.969, 0.953, 0.933, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { tex, fbo, w, h, isFloat: false };
}

function createPaperGrainTexture(gl: WebGL2RenderingContext) {
  const size = 72;
  const data = new Uint8Array(size * size * 4);
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < size * size; i++) {
    const base = 128 + (nextRand() - 0.5) * 56;
    data[i * 4] = Math.max(0, Math.min(255, Math.round(base + 2)));
    data[i * 4 + 1] = Math.max(0, Math.min(255, Math.round(base)));
    data[i * 4 + 2] = Math.max(0, Math.min(255, Math.round(base - 2)));
    data[i * 4 + 3] = 255;
  }

  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    size,
    size,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    data
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  return tex;
}

const OVERSCAN_SCALE = 1.05;
const MAX_FLOW = 0.06;
const FLOW_STRENGTH = 0.12;

export function WebGLHeroStage({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const scrollMediaRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parallaxEl = parallaxRef.current;
    const scrollEl = scrollMediaRef.current;
    if (!canvas || !parallaxEl || !scrollEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      canvas.style.display = "none";
      return;
    }

    // Gentle overscan settle + restrained DOM plane shift (per-layer 3D parallax runs in shader)
    gsap.fromTo(
      parallaxEl,
      { scale: 1.11 },
      { scale: OVERSCAN_SCALE, duration: 2.0, ease: "power3.out" }
    );
    const qx = gsap.quickTo(parallaxEl, "x", {
      duration: 1.8,
      ease: "power3.out",
    });
    const qy = gsap.quickTo(parallaxEl, "y", {
      duration: 1.8,
      ease: "power3.out",
    });

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    });

    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const canFloat = Boolean(
      gl.getExtension("EXT_color_buffer_float") ||
        gl.getExtension("EXT_color_buffer_half_float")
    );

    const flowProg = createProgram(gl, QUAD_VERT, FLOW_FRAG);
    const baseProg = createProgram(gl, QUAD_VERT, BASE_FRAG);
    const blurProg = createProgram(gl, QUAD_VERT, BLUR_FRAG);
    const compProg = createProgram(gl, QUAD_VERT, COMP_FRAG);
    const grainTex = createPaperGrainTexture(gl);
    if (!flowProg || !baseProg || !blurProg || !compProg || !grainTex) {
      canvas.style.display = "none";
      return;
    }

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const bindQuad = (prog: WebGLProgram) => {
      const loc = gl.getAttribLocation(prog, "aPos");
      gl.bindVertexArray(vao);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    };

    const isSafari =
      typeof window !== "undefined" && "GestureEvent" in window;
    let dprFactor = 1.0;

    let flowA: RenderTarget | null = null;
    let flowB: RenderTarget | null = null;
    let blurA: RenderTarget | null = null;
    let blurB: RenderTarget | null = null;

    const destroyTargets = () => {
      for (const t of [flowA, flowB, blurA, blurB]) {
        if (!t) continue;
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      }
    };

    const rebuildTargets = () => {
      const rect = canvas.getBoundingClientRect();
      const maxDpr = isSafari ? 1.25 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr) * dprFactor;
      const w = Math.min(2560, Math.max(1, Math.round(rect.width * dpr)));
      const h = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;

      const fw = Math.max(36, Math.round(w / 20));
      const fh = Math.max(22, Math.round(h / 20));
      const bw = Math.max(120, Math.round(w / 6));
      const bh = Math.max(68, Math.round(h / 6));

      destroyTargets();
      flowA = createFlowTarget(gl, fw, fh, canFloat);
      flowB = createFlowTarget(gl, fw, fh, Boolean(flowA?.isFloat));
      blurA = createColorTarget(gl, bw, bh);
      blurB = createColorTarget(gl, bw, bh);
    };

    rebuildTargets();
    if (!flowA || !flowB || !blurA || !blurB) {
      canvas.style.display = "none";
      return;
    }

    const pointer = {
      x: 0.5,
      y: 0.5,
      sx: 0.5,
      sy: 0.5,
      camX: 0,
      camY: 0,
      targetCamX: 0,
      targetCamY: 0,
    };

    let heroP = 0;
    let ctaP = 0;
    let fogSmooth = 0;
    let ctaEl: HTMLElement | null = null;

    const updateScrollState = () => {
      const hero = containerRef.current;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        heroP = Math.max(
          0,
          Math.min(1, -rect.top / Math.max(rect.height * 0.92, 1))
        );
      }
      if (!ctaEl || !ctaEl.isConnected) {
        ctaEl = document.querySelector<HTMLElement>(".cta");
      }
      if (ctaEl) {
        const rect = ctaEl.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        ctaP = Math.max(
          0,
          Math.min(1, (vh - rect.top) / Math.max(rect.height + vh, 1))
        );
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const tx = e.clientX / window.innerWidth - 0.5;
      const ty = e.clientY / window.innerHeight - 0.5;
      pointer.targetCamX = Math.max(-0.5, Math.min(0.5, tx));
      pointer.targetCamY = Math.max(-0.5, Math.min(0.5, -ty));

      if (e.pointerType === "mouse") {
        qx(tx * -14);
        qy(ty * -10);
      }

      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

      pointer.x = nx;
      pointer.y = ny;
    };

    const onPointerLeave = () => {
      pointer.targetCamX = 0;
      pointer.targetCamY = 0;
    };

    updateScrollState();

    const onResize = () => rebuildTargets();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", updateScrollState, { passive: true });

    const frameTimes: number[] = [];
    const sampleLimit = isSafari ? 60 : 150;
    let rafId = 0;
    let lastMs = performance.now();
    const startMs = lastMs;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden || !flowA || !flowB || !blurA || !blurB) {
        lastMs = now;
        return;
      }

      const dt = Math.min(64, Math.max(4, now - lastMs));
      lastMs = now;

      if (dprFactor === 1.0 && frameTimes.length < sampleLimit) {
        frameTimes.push(dt);
        if (frameTimes.length === sampleLimit) {
          const sorted = [...frameTimes].sort((a, b) => a - b);
          if (sorted[sampleLimit >> 1] > 22) {
            dprFactor = 0.6;
            rebuildTargets();
            return;
          }
        }
      }

      const elapsed = (now - startMs) / 1000;
      const aspect = canvas.width / Math.max(canvas.height, 1);

      // Restrained pointer smoothing + quiet fluid injection matching busybox.io
      const follow = 1 - Math.pow(0.82, (dt * 60) / 1000);
      const nextSx = pointer.sx + (pointer.x - pointer.sx) * follow;
      const nextSy = pointer.sy + (pointer.y - pointer.sy) * follow;
      const vx = Math.max(-0.035, Math.min(0.035, (nextSx - pointer.sx) * 2.2));
      const vy = Math.max(-0.035, Math.min(0.035, (nextSy - pointer.sy) * 2.2));
      pointer.sx = nextSx;
      pointer.sy = nextSy;

      const camK = 1 - Math.exp(-dt / 320);
      pointer.camX += (pointer.targetCamX - pointer.camX) * camK;
      pointer.camY += (pointer.targetCamY - pointer.camY) * camK;

      fogSmooth += (heroP - fogSmooth) * (1 - Math.exp(-dt / 220));

      // Scroll-driven canvas zoom & upward drift on outer media wrapper (busybox.io Lc pattern)
      const vh = window.innerHeight || 900;
      const scrollScale = 1.0 + 0.22 * fogSmooth + 0.12 * ctaP;
      const scrollYOffset = -0.09 * vh * fogSmooth - 0.06 * vh * ctaP;
      scrollEl.style.transform = `translate3d(0, ${scrollYOffset.toFixed(1)}px, 0) scale(${scrollScale.toFixed(4)})`;

      const useFloat = flowA.isFloat && flowB.isFloat ? 1.0 : 0.0;

      // Pass 1: Ping-pong velocity advection
      gl.bindFramebuffer(gl.FRAMEBUFFER, flowB.fbo);
      gl.viewport(0, 0, flowB.w, flowB.h);
      gl.useProgram(flowProg);
      bindQuad(flowProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, flowA.tex);
      gl.uniform1i(gl.getUniformLocation(flowProg, "uPrev"), 0);
      gl.uniform2f(gl.getUniformLocation(flowProg, "uMouse"), pointer.sx, pointer.sy);
      gl.uniform2f(gl.getUniformLocation(flowProg, "uVel"), vx, vy);
      gl.uniform2f(gl.getUniformLocation(flowProg, "uPx"), 1 / flowB.w, 1 / flowB.h);
      gl.uniform1f(gl.getUniformLocation(flowProg, "uAspect"), aspect);
      gl.uniform1f(gl.getUniformLocation(flowProg, "uRadius"), 0.16);
      gl.uniform1f(
        gl.getUniformLocation(flowProg, "uDecay"),
        Math.pow(0.965, (dt * 60) / 1000)
      );
      gl.uniform1f(gl.getUniformLocation(flowProg, "uMaxF"), MAX_FLOW);
      gl.uniform1f(gl.getUniformLocation(flowProg, "uUseFloat"), useFloat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      const tmpFlow = flowA;
      flowA = flowB;
      flowB = tmpFlow;

      // Pass 2 + 3: Two-pass Gaussian blur for light silk fog when scrolled past Hero
      if (fogSmooth > 0.001) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, blurA.fbo);
        gl.viewport(0, 0, blurA.w, blurA.h);
        gl.useProgram(baseProg);
        bindQuad(baseProg);
        gl.uniform2f(gl.getUniformLocation(baseProg, "uView"), blurA.w, blurA.h);
        gl.uniform1f(gl.getUniformLocation(baseProg, "uTime"), elapsed);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        gl.useProgram(blurProg);
        bindQuad(blurProg);
        gl.uniform1i(gl.getUniformLocation(blurProg, "uSrc"), 0);

        for (const radiusMul of [1.7, 3.0]) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, blurB.fbo);
          gl.viewport(0, 0, blurB.w, blurB.h);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, blurA.tex);
          gl.uniform2f(gl.getUniformLocation(blurProg, "uDir"), radiusMul / blurA.w, 0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

          gl.bindFramebuffer(gl.FRAMEBUFFER, blurA.fbo);
          gl.viewport(0, 0, blurA.w, blurA.h);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, blurB.tex);
          gl.uniform2f(gl.getUniformLocation(blurProg, "uDir"), 0, radiusMul / blurB.h);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
      }

      // Pass 4: Composite 4-layer 3D silk curtains + whisper sway + scroll fog BL + 72px soft-light grain
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(compProg);
      bindQuad(compProg);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, flowA.tex);
      gl.uniform1i(gl.getUniformLocation(compProg, "uFlow"), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, blurA.tex);
      gl.uniform1i(gl.getUniformLocation(compProg, "uBlur"), 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, grainTex);
      gl.uniform1i(gl.getUniformLocation(compProg, "uGrain"), 2);

      const cssW = Math.max(1, canvas.getBoundingClientRect().width);
      gl.uniform2f(gl.getUniformLocation(compProg, "uView"), canvas.width, canvas.height);
      gl.uniform2f(gl.getUniformLocation(compProg, "uCam"), pointer.camX, pointer.camY);
      gl.uniform1f(gl.getUniformLocation(compProg, "uTime"), elapsed);
      gl.uniform1f(gl.getUniformLocation(compProg, "uFog"), fogSmooth);
      gl.uniform1f(gl.getUniformLocation(compProg, "uFlowStrength"), FLOW_STRENGTH);
      gl.uniform1f(gl.getUniformLocation(compProg, "uMaxF"), MAX_FLOW);
      gl.uniform1f(gl.getUniformLocation(compProg, "uUseFloat"), useFloat);
      gl.uniform1f(gl.getUniformLocation(compProg, "uTexS"), (72 * canvas.width) / cssW);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", updateScrollState);
      destroyTargets();
      gl.deleteTexture(grainTex);
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(flowProg);
      gl.deleteProgram(baseProg);
      gl.deleteProgram(blurProg);
      gl.deleteProgram(compProg);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div
        ref={scrollMediaRef}
        className="stage__media absolute inset-0 h-full w-full will-change-transform"
      >
        <div
          ref={parallaxRef}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <HeroBackdrop />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
