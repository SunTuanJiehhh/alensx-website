(() => {
  /*
React Bits Orb — David Haz / DavidHDev/react-bits
Source: https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/Orb/Orb.jsx
Adapted within the AlensX website prototype. The original GLSL noise, distance-field lighting, orbiting highlight and hover distortion are retained; blue palette, motion amplitude, coordinate alignment and photographic grain are customized. Native WebGL host replaces the React/OGL wrapper for standalone use.

MIT + Commons Clause License Condition v1.0
Copyright (c) 2026 David Haz
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, and distribute the Software as part of an application, website, or product, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
Commons Clause Restriction: You may use this Software, including for any commercial purpose, so long as you do not sell, sublicense, or redistribute the components themselves—whether alone, in a bundle, or as a ported version.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  function smooth(a, b, x) {
    x = clamp((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  /* Crystalized Ball — David Haz / React Bits, particle-only adaptation.
   Source: https://github.com/DavidHDev/react-bits/blob/main/src/content/Animations/CrystalizedBall/CrystalizedBall.jsx
   See original MIT + Commons Clause notice above. Port of the sphere chord distribution,
   drift motion and lifetime envelope to Canvas; all electrical rim/spark passes omitted.
   The local vortex and spring are specific to this standalone AlensX composition. */
  function particleRenderer(canvas, reportCount) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');
    let p = 0,
      isMobile = false,
      lastCount = -1;
    const N = 15000;
    let rs = 1337;
    const random = () => {
      rs = (rs + 0x6d2b79f5) >>> 0;
      let t = rs;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // A volumetric spherical cloud, with the original bottom-weighted settling distribution softened to keep the center readable.
    const dust = [];
    while (dust.length < N) {
      const x = random() * 2 - 1,
        y = random() * 2 - 1,
        r = Math.hypot(x, y);
      if (r > 0.965) continue;
      const bowl = Math.pow(smooth(-0.25, 0.85, -y), 1.3),
        band = smooth(0.66, 0.96, r) * smooth(-0.7, 0.3, -y);
      const weight = Math.max(bowl, band * 0.55);
      if (random() > 0.25 + 0.75 * weight) continue;
      const z = (random() * 2 - 1) * Math.sqrt(Math.max(0, 0.95 - x * x - y * y));
      dust.push({
        x,
        y,
        z,
        phase: random(),
        period: 2.5 + random() * 3.5,
        travel: 0.16 + random() * 0.26,
        size: random(),
        tone: random(),
        wobble: 0.002 + 0.006 * random(),
        w1: 0.8 + 2.4 * random(),
        w2: 0.8 + 2.4 * random(),
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      });
    }
    let paper = false;
    const particleColors = ['#3b82f6', '#70a8ff', '#f5fbff'];

    let w = 1,
      h = 1,
      dpr = 1,
      cx = 0,
      cy = 0,
      R = 1,
      time = 0,
      turnX = 0,
      turnY = 0,
      raf = 0,
      last = 0,
      lastDraw = 0,
      running = false;
    const mouse = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      vx: 0,
      vy: 0,
      inside: false,
      energy: 0,
      prevX: 0,
      prevY: 0,
      stamp: 0,
    };
    function resize(width, height, ratio, mobileView, light) {
      paper = light;
      w = Math.max(1, width);
      h = Math.max(1, height);
      dpr = Math.min(ratio || 1, 3);
      isMobile = mobileView;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      cx = w * 0.5;
      cy = (h * 372) / 760;
      R = h * 0.345;
      draw(0);
    }
    function pointer(x, y, now) {
      if (Math.hypot(x, y) > 1.25) {
        mouse.inside = false;
        return;
      }
      if (mouse.inside) {
        const dt = Math.max(0.008, Math.min(0.08, (now - mouse.stamp) / 1000));
        mouse.vx = clamp((x - mouse.prevX) / dt, -4, 4);
        mouse.vy = clamp((y - mouse.prevY) / dt, -4, 4);
        mouse.energy = Math.min(1, mouse.energy + 0.11 + Math.hypot(mouse.vx, mouse.vy) * 0.025);
      } else {
        mouse.x = x;
        mouse.y = y;
        mouse.vx = mouse.vy = 0;
      }
      mouse.inside = true;
      mouse.tx = x;
      mouse.ty = y;
      mouse.prevX = x;
      mouse.prevY = y;
      mouse.stamp = now;
    }
    function draw(dt) {
      if (!w || !h) return;
      time += dt * 1.02;
      const t = time;
      const load = smooth(0.035, 0.46, p),
        select = smooth(0.49, 0.72, p),
        presence = 0.34 + 0.92 * load;
      const baseCount = isMobile ? 9000 : N;
      const amount = Math.floor(baseCount * (0.12 + 0.88 * load));
      const swarm = 2.35 - select * 0.95;
      const breath = 0.034 * Math.sin(t * 1.8) * (1 - select * 0.35);
      mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 10));
      mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 10));
      mouse.energy *= Math.exp(-dt * 1.9);
      mouse.vx *= Math.exp(-dt * 4);
      mouse.vy *= Math.exp(-dt * 4);
      const aimX = mouse.inside ? clamp(mouse.x, -1, 1) * 0.15 : 0,
        aimY = mouse.inside ? clamp(mouse.y, -1, 1) * 0.13 : 0;
      turnX += (aimX - turnX) * (1 - Math.exp(-dt * 3.5));
      turnY += (aimY - turnY) * (1 - Math.exp(-dt * 3.5));
      const sy = Math.sin(turnX),
        cyy = Math.cos(turnX),
        sx = Math.sin(turnY),
        cxx = Math.cos(turnY);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = paper ? 'source-over' : 'lighter';
      const pixelX = canvas.width / w,
        pixelY = canvas.height / h;
      for (let i = 0; i < amount; i++) {
        const q = dust[i];
        const u = ((t * (1.0 + 0.48 * swarm)) / q.period + q.phase) % 1,
          life = Math.sin(Math.PI * u);
        const rise = (u * 2 - 1) * 0.52 * swarm * (1 - select);
        const floatDrift =
          (0.038 + 0.014 * (1 - select)) *
          (Math.sin(t * (0.48 + 0.08 * swarm) + q.period * 11) +
            0.42 * Math.sin(t * (0.92 + 0.1 * swarm) + q.travel * 7));
        let x =
            q.x +
            0.09 *
              swarm *
              (Math.sin(t * (0.65 + 0.1 * swarm) + q.phase * 17) +
                0.52 * Math.sin(t * (1.22 + 0.15 * swarm) + q.period * 5)),
          y = q.y + rise + floatDrift,
          z = q.z + 0.082 * swarm * Math.sin(t * (0.54 + 0.11 * swarm) + q.travel * 23);
        x += q.wobble * (1.8 + 0.55 * swarm) * Math.sin(t * (q.w1 + 0.4 * swarm) + q.phase * 40);
        y += q.wobble * (1.6 + 0.5 * swarm) * Math.cos(t * (q.w2 + 0.32 * swarm) + q.period * 30);
        z +=
          q.wobble * (1.4 + 0.5 * swarm) * Math.sin(t * ((q.w1 + q.w2) * 0.5 + 0.28 * swarm) + q.travel * 20);
        const strand = Math.sin(x * 4.8 + t * 0.95 + q.phase * 6.28) * 0.028 * swarm;
        x += strand;
        z += Math.cos(y * 4.2 + t * 0.72 + q.travel * 10) * 0.018 * swarm;
        const xx = cyy * x + sy * z;
        z = -sy * x + cyy * z;
        x = xx;
        const yy = cxx * y + sx * z;
        z = -sx * y + cxx * z;
        y = yy;
        if (dt > 0) {
          const dx = x + q.ox - mouse.x,
            dy = y + q.oy - mouse.y,
            dist2 = dx * dx + dy * dy,
            field =
              Math.exp(-dist2 * 6.2) * (mouse.inside ? 0.28 + mouse.energy * 0.66 : mouse.energy * 0.45);
          const torque = field * (0.56 + Math.hypot(mouse.vx, mouse.vy) * 0.08);
          q.vx += (mouse.vx * field * 0.26 - dy * torque - q.ox * 5.1 - q.vx * 3.2) * dt;
          q.vy += (mouse.vy * field * 0.26 + dx * torque - q.oy * 5.1 - q.vy * 3.2) * dt;
          q.ox = clamp(q.ox + q.vx * dt, -0.18, 0.18);
          q.oy = clamp(q.oy + q.vy * dt, -0.18, 0.18);
        }
        x += q.ox;
        y += q.oy;
        const len = Math.hypot(x, y, z);
        const limit = 0.95 + breath;
        if (len > limit) {
          x *= limit / len;
          y *= limit / len;
          z *= limit / len;
        }
        const edge = 1 - smooth(0.8, 0.994, Math.hypot(x, y)),
          front = clamp(z * 0.5 + 0.5),
          persp = 1 + z * 0.05,
          px = cx + x * R * persp,
          py = cy - y * R * persp;
        const scale = clamp(R / 175, 0.48, 1.45),
          size = (0.46 + q.size * q.size * 1.34) * (0.82 + front * 0.82) * scale;
        let alpha =
          presence *
          edge *
          (0.082 + q.size * 0.34) *
          (0.34 + 0.78 * life) *
          (0.52 + 0.68 * front) *
          (1 - select * 0.08);
        if (q.tone > 0.93) alpha *= 1.75;
        const twinkle = 1 + 0.62 * Math.sin(t * 3.1 + q.phase * 31) * (q.tone > 0.7 ? 0.52 : 0.22); // No shadow or resampled sprite: one hard-edged square per particle, aligned to the backing-store pixels.
        ctx.globalAlpha = clamp(alpha * twinkle * 0.9, 0, 0.93);
        ctx.fillStyle = paper ? "#5785b3" : particleColors[q.tone > 0.93 ? 2 : q.tone > 0.55 ? 1 : 0];
        const side = Math.max(1, Math.round(size * (q.size > 0.82 ? 0.95 : 0.79) * dpr));
        ctx.fillRect(Math.round(px * pixelX - side * 0.5), Math.round(py * pixelY - side * 0.5), side, side);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      if (amount !== lastCount) {
        lastCount = amount;
        reportCount(amount);
      }
    }
    const requestTick =
      typeof requestAnimationFrame === 'function'
        ? (cb) => requestAnimationFrame(cb)
        : (cb) => setTimeout(() => cb(performance.now()), 16);
    const cancelTick =
      typeof cancelAnimationFrame === 'function'
        ? (id) => cancelAnimationFrame(id)
        : (id) => clearTimeout(id);
    function frame(now) {
      raf = 0;
      if (!running) return;
      if (!last) last = now;
      if (now - lastDraw >= 29) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        lastDraw = now;
        draw(dt);
      }
      raf = requestTick(frame);
    }
    function setRunning(value) {
      if (value === running) return;
      running = value;
      last = 0;
      if (running) {
        raf = requestTick(frame);
      } else {
        cancelTick(raf);
        raf = 0;
      }
    }
    function progress(value, still) {
      p = value;
      if (still) draw(0);
    }
    function destroy() {
      setRunning(false);
      dust.length = 0;
      canvas.width = canvas.height = 1;
    }
    function leave() {
      mouse.inside = false;
    }
    return { resize, pointer, leave, progress, setRunning, destroy };
  }
  if (typeof document === 'undefined') {
    let particles;
    self.onmessage = ({ data }) => {
      if (data.type === 'init') {
        particles = particleRenderer(data.canvas, (count) => self.postMessage({ count }));
      } else if (particles) {
        particles[data.type](...data.args);
      }
    };
    return;
  }
  const scriptURL = document.currentScript?.src;

  const ORB_FRAGMENT = `precision highp float;
uniform float iTime;
uniform bool uPaper;
uniform vec3 iResolution;
uniform float hue;
uniform float rot;
uniform vec2 uReach;
uniform float uNear;
uniform float uAwake;
uniform float uOrbit;
uniform float uSwirl;
uniform float uPulse;
uniform vec2 uEcho;
uniform vec3 backgroundColor;
varying vec2 vUv;
// React Bits Orb: core noise and lighting functions retained.
vec3 rgb2yiq(vec3 c) {
 float y = dot(c, vec3(0.299, 0.587, 0.114));
 float i = dot(c, vec3(0.596, -0.274, -0.322));
 float q = dot(c, vec3(0.211, -0.523, 0.312));
 return vec3(y, i, q);
}
vec3 yiq2rgb(vec3 c) {
 float r = c.x + 0.956 * c.y + 0.621 * c.z;
 float g = c.x - 0.272 * c.y - 0.647 * c.z;
 float b = c.x - 1.106 * c.y + 1.703 * c.z;
 return vec3(r, g, b);
}
vec3 adjustHue(vec3 color, float hueDeg) {
 float hueRad = hueDeg * 3.14159265 / 180.0;
 vec3 yiq = rgb2yiq(color);
 float cosA = cos(hueRad);
 float sinA = sin(hueRad);
 float i = yiq.y * cosA - yiq.z * sinA;
 float q = yiq.y * sinA + yiq.z * cosA;
 yiq.y = i;
 yiq.z = q;
 return yiq2rgb(yiq);
}
vec3 hash33(vec3 p3) {
 p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
 p3 += dot(p3, p3.yxz + 19.19);
 return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}
float snoise3(vec3 p) {
 const float K1 = 0.333333333;
 const float K2 = 0.166666667;
 vec3 i = floor(p + (p.x + p.y + p.z) * K1);
 vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
 vec3 e = step(vec3(0.0), d0 - d0.yzx);
 vec3 i1 = e * (1.0 - e.zxy);
 vec3 i2 = 1.0 - e.zxy * (1.0 - e);
 vec3 d1 = d0 - (i1 - K2);
 vec3 d2 = d0 - (i2 - K1);
 vec3 d3 = d0 - 0.5;
 vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
 vec4 n = h * h * h * h * vec4(dot(d0, hash33(i)), dot(d1, hash33(i + i1)), dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0)));
 return dot(vec4(31.316), n);
}
vec4 extractAlpha(vec3 colorIn) {
 float a = max(max(colorIn.r, colorIn.g), colorIn.b);
 return vec4(colorIn.rgb / (a + 1e-5), a);
}
// AlensX C: all three original Orb colors remapped to the established blue exposure palette.
const vec3 baseColor1 = vec3(0.020, 0.320, 0.710);
const vec3 baseColor2 = vec3(0.075, 0.675, 1.000);
const vec3 baseColor3 = vec3(0.008, 0.032, 0.095);
const float innerRadius = 0.6;
const float noiseScale = 0.65;
float light1(float intensity, float attenuation, float dist) { return intensity / (1.0 + dist * attenuation); }
float light2(float intensity, float attenuation, float dist) { return intensity / (1.0 + dist * dist * attenuation); }
vec4 draw(vec2 uv) {
 vec3 color1 = adjustHue(baseColor1, hue);
 vec3 color2 = adjustHue(baseColor2, hue);
 vec3 color3 = adjustHue(baseColor3, hue);
 // Current Orb interaction: directional stretch, not a global sine-wave wobble.
 float rawLen = length(uv);
 vec2 dir = rawLen > 0.0001 ? uv / rawLen : vec2(1.0, 0.0);
 float reachAmount = length(uReach);
 vec2 reachDir = reachAmount > 0.00001 ? uReach / reachAmount : vec2(1.0, 0.0);
 float facing = exp((dot(dir, reachDir) - 1.0) * 3.2);
 float len = max(rawLen - reachAmount * facing * smoothstep(0.25, 0.65, rawLen), 0.0);
 uv = dir * len;
 float ang = atan(dir.y, dir.x);
 float near = facing * uNear;
 float invLen = len > 0.0 ? 1.0 / len : 0.0;
 float bgLuminance = dot(backgroundColor, vec3(0.299, 0.587, 0.114));
 float n0 = snoise3(vec3(uv * noiseScale, iTime * 0.5)) * 0.5 + 0.5;
 // Original 0.4..0.6 radius variation reduced to 0.425..0.575 to keep the circle coherent.
 float r0 = mix(mix(innerRadius, 1.0, 0.425), mix(innerRadius, 1.0, 0.575), n0);
 float d0 = distance(uv, (r0 * invLen) * uv);
 float v0 = light1(1.0, 10.0, d0);
 v0 *= smoothstep(r0 * 1.05, r0, len);
 float innerFade = smoothstep(r0 * 0.8, r0 * 0.95, len);
 v0 *= mix(innerFade, 1.0, bgLuminance * 0.7);
 float cl = cos(ang + uSwirl) * 0.5 + 0.5;
 float a = uOrbit;
 vec2 pos = vec2(cos(a), sin(a)) * r0;
 float d = distance(uv, pos);
 vec2 head = vec2(cos(a), sin(a));
 float lag = atan(head.x * dir.y - head.y * dir.x, dot(dir, head));
 float trail = smoothstep(0.0, 0.35, lag) * exp(-max(lag, 0.0) * 2.6);
 float v1 = light2(1.5, 5.0, d) + trail * 0.6;
 v1 *= light1(1.0, 50.0, d0);
 float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
 float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);
 vec3 colBase = mix(color1, color2, cl);
 float fadeAmount = mix(1.0, 0.1, bgLuminance);
 vec3 darkCol = mix(color3, colBase, v0);
 // Original white orbiting highlight tinted to C's blue rather than white or violet.
 vec3 highlight = v1 * vec3(0.13,0.52,0.92);
 float echoD = abs(len-r0-uEcho.x);
 float echo = light1(1.0,60.0,echoD)*smoothstep(0.12,0.0,echoD)*uEcho.y;
 darkCol = (darkCol + highlight) * v2 * v3 * (1.0 + uAwake + near*0.35) + colBase*echo;
 darkCol = clamp(darkCol, 0.0, 1.0);
 vec3 lightCol = (colBase + highlight) * mix(1.0, v2 * v3, fadeAmount);
 lightCol = mix(backgroundColor, lightCol, v0);
 lightCol = clamp(lightCol, 0.0, 1.0);
 vec3 finalCol = mix(darkCol, lightCol, bgLuminance);
 return extractAlpha(finalCol);
}
vec4 mainImage(vec2 fragCoord) {
 // Center aligns with existing 1440 x 760 data plane; radius remains approximately 284 units.
 vec2 center = vec2(iResolution.x * 0.5, iResolution.y * (1.0-372.0/760.0));
 float size = min(iResolution.x, iResolution.y) * 0.9342 * (1.0 + uPulse);
 vec2 uv = (fragCoord - center) / size * 2.0;
 float angle = rot;
 float s = sin(angle);
 float c = cos(angle);
 uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
 return draw(uv);
}
void main() {
 vec2 fragCoord = vUv * iResolution.xy;
 vec4 col = mainImage(fragCoord);
 // Fixed, very fine photographic grain rather than a moving image or background halo.
 vec2 grainUV=floor(vUv*vec2(1440.0,760.0));
 float grain=fract(sin(dot(grainUV,vec2(12.9898,78.233)))*43758.5453);
 vec3 rgb=col.rgb*col.a*(0.90+0.20*grain);
 if (uPaper) rgb = vec3(1.)-vec3(dot(rgb,vec3(.11,.29,.13)),dot(rgb,vec3(.065,.17,.075)),dot(rgb,vec3(.025,.068,.029)));
 gl_FragColor=vec4(rgb,1.0);
}
`;
  const template = document.createElement('template');
  template.innerHTML = `
    <div class="track">
      <div class="screen">
        <div class="story-stage">
          <div class="story-head">
            <h2 id="shopping-title"><span>40 件同类商品，</span><span>Alexa 只回 3 件。</span></h2>
            <div class="shopping-question">
              <div class="querylabel">买家提问</div>
              <p class="query">“刚搬进<span>小户型</span>，预算 <span>200 美元</span>，有哪些<span>不用安装</span>的厨房小家电？”</p>
            </div>
          </div>
          <div class="scene" data-part="scene" aria-label="购物场景：40件候选商品，3件获推荐">
            <div class="art art-2 active" aria-hidden="true"></div>
            <canvas class="dust" data-part="dust" aria-hidden="true"></canvas>
            <div class="focus-field"></div>
            <svg class="leader" data-part="leader" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
              <path data-part="leaderpath" />
            </svg>
          </div>
          <div class="tooltip" data-part="tooltip" role="status">
            <div class="tag" data-part="tag">AI 推荐理由</div>
            <div class="name" data-part="name"></div>
            <p class="reason" data-part="reason"></p>
            <div class="matches" data-part="matches"></div>
          </div>
          <div class="metrics" data-part="metrics" aria-label="候选与推荐数量">
            <div class="metric-group" data-part="candidateGroup">
              <div class="num" data-part="count">0</div>
              <div class="unit">件候选商品</div>
            </div>
            <div class="metric-group" data-part="recommendGroup" aria-hidden="true">
              <div class="num">
                <span class="copy" data-part="copyCount">40</span>
                <span class="new" data-part="result">3</span>
              </div>
              <div class="unit">
                <span class="copy" data-part="copyUnit">件候选商品</span>
                <span class="new" data-part="resultUnit">件获推荐</span>
              </div>
            </div>
          </div>
          <div class="final-message">
            <div class="status" data-part="status"><span class="risk-word">你的商品</span>未出现在本次推荐中</div>
            <div class="caption" data-part="caption">购物场景与推荐理由均为示意 · 悬停或点击推荐节点查看理由</div>
          </div>
        </div>
      </div>
    </div>
  `;
  function mount(root, signal) {
    root.replaceChildren(template.content.cloneNode(true));
    root.removeAttribute('data-static');
    root.removeAttribute('data-entered');
    const part = (name) => root.querySelector('[data-part="' + name + '"]');
    const scene = part('scene'),
      count = part('count'),
      result = part('result'),
      status = part('status'),
      tip = part('tooltip'),
      leader = part('leader'),
      path = part('leaderpath');
    const metrics = part('metrics'),
      candidateGroup = part('candidateGroup'),
      recommendGroup = part('recommendGroup'),
      copyCount = part('copyCount'),
      copyUnit = part('copyUnit'),
      resultUnit = part('resultUnit'),
      caption = part('caption');
    const track = root.querySelector('.track'),
      screen = root.querySelector('.screen'),
      shell = root.closest('.home-story') || root,
      reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const collectionEnd = 0.46;
    const collectionTravel = 0.76;
    const scheme = matchMedia('(prefers-color-scheme: light)');
    const isLight = () => scheme.matches && document.documentElement.dataset.previewTheme !== 'dark';
    let autoFloor = collectionEnd;
    let timer = 0, idle = 0, warmTimer = 0;
    function cancelWarm() {
      clearTimeout(timer);
      timer = 0;
      clearTimeout(warmTimer);
      warmTimer = 0;
      if (idle) window.cancelIdleCallback?.(idle);
      idle = 0;
    }
    function prepareVisuals() {
      cancelWarm();
      if (orb || failed || signal.aborted || !pageActive || document.hidden) return;
      if (reduced.matches) return;
      try {
        orb = initOrb();
        orb.resize();
        dust = initDust();
        dust.resize();
      } catch {
        staticResult();
      }
    }
    function scheduleWarm(delay) {
      if (orb || failed || signal.aborted || reduced.matches || !pageActive || document.hidden || idle || warmTimer) return;
      if (delay && timer) return;
      clearTimeout(timer);
      timer = 0;
      if (delay) {
        timer = setTimeout(() => scheduleWarm(0), delay);
      } else if (window.requestIdleCallback) {
        idle = requestIdleCallback(prepareVisuals, {timeout: 450});
      } else {
        warmTimer = setTimeout(prepareVisuals, 32);
      }
    }
    let scrollHold = null;
    let previousOffset = null, trackTop = 0, shellTop = 0, screenHeight = 0, trackHeight = 0;
    let entered = false,
      recommendationFrame = 0,
      inView = false,
      active = false,
      pageActive = true,
      failed = false,
      orb = null,
      dust = null,
      p = -1,
      pinned = null,
      hovered = null;
    let sceneWidth = 1,
      sceneHeight = 1,
      metricsWidth = 1,
      travel = 1;
    const ns = [];
    let seed = 382;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    function mobile() {
      return window.innerWidth <= 760;
    }
    function xy(x, y) {
      return [50 + (((x - 720) * (sceneHeight / 760)) / Math.max(1, sceneWidth)) * 100, (y / 760) * 100];
    }
    function listen(target, name, fn, options = {}) {
      target.addEventListener(name, fn, { passive: true, ...options, signal });
    }
    const details = [
      {
        name: '迷你空气炸锅',
        reason: '不必为小份餐食腾出大烤箱的位置。放在台面上，插电就能用。',
        matches: ['小户型', '无需安装'],
        start: [610, 245],
        end: [603, 300],
      },
      {
        name: '便携式单头电磁炉',
        reason: '无需改造厨房，做饭时拿出来用，用完就能收进柜子。',
        matches: ['无需改造', '便携收纳'],
        start: [846, 298],
        end: [837, 300],
      },
      {
        name: '小容量电饭煲',
        reason: '小份米饭也能煮，不必为一台电饭煲腾出太多厨房台面。',
        matches: ['小份烹饪', '节省空间'],
        start: [728, 530],
        end: [720, 425],
      },
      {
        name: '你的商品',
        reason: '本次购物场景中，未进入最终推荐结果。具体原因需要结合商品信息分析。',
        matches: [],
        start: [542, 472],
        end: [506, 478],
      },
    ];
    const used = details.map((d) => d.end);
    for (let i = 0; i < 36; i++) {
      let x, y;
      for (let tries = 0; tries < 500; tries++) {
        const ang = rand() * Math.PI * 2,
          r = 135 + Math.sqrt(rand()) * 126;
        x = 720 + Math.cos(ang) * r;
        y = 372 + Math.sin(ang) * r;
        if (used.every((v) => Math.hypot(v[0] - x, v[1] - y) > 30)) break;
      }
      used.push([x, y]);
      let startR = 45 + rand() * 205,
        ang = Math.atan2(y - 372, x - 720) + (0.5 - rand()) * 0.24;
      let el = document.createElement('span');
      el.className = 'node ordinary';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<span class="dot"></span>';
      el.style.opacity = '0';
      scene.append(el);
      ns.push({
        el,
        start: [720 + Math.cos(ang) * startR, 372 + Math.sin(ang) * startR],
        end: [x, y],
        z: rand(),
        i,
      });
    }
    for (let i = 0; i < 4; i++) {
      let el = document.createElement('button');
      el.type = 'button';
      el.className = 'node ' + (i === 3 ? 'seller' : 'rec');
      el.setAttribute('aria-label', details[i].name + '，查看' + (i === 3 ? '结果' : '推荐理由'));
      el.dataset.index = String(i);
      el.innerHTML = '<span class="dot"></span><span class="node-label">' + details[i].name + '</span>';
      listen(el, 'pointerenter', (event) => {
        if (event.pointerType !== 'touch' && p >= 0.9) {
          hovered = i;
          setTip(i);
        }
      });
      listen(el, 'pointerleave', (event) => {
        if (event.pointerType === 'touch') return;
        hovered = null;
        setTip(pinned);
      });
      listen(el, 'click', () => {
        if (p >= 0.9) {
          pinned = pinned === i ? null : i;
          hovered = null;
          setTip(pinned);
        }
      });
      listen(el, 'focus', () => {
        if (p >= 0.9) setTip(i);
      });
      listen(el, 'blur', () => setTip(pinned));
      scene.append(el);
      ns.push({ el, ...details[i], i: i + 36, z: 0.9 });
    }
    let activeTip = null;
    function dismissTip() {
      hovered = null;
      pinned = null;
      setTip(null);
    }
    listen(root, 'click', (event) => {
      if (activeTip !== null && !event.target.closest('button.node, .tooltip')) dismissTip();
    });

    function mobileTipPosition(i, ax, ay) {
      const frame = scene.getBoundingClientRect();
      const bounds = ns.slice(36).flatMap(({ el }) => [
        el.getBoundingClientRect(), el.lastElementChild.getBoundingClientRect(),
      ]);
      const edge = 4, gap = 8;
      const upperEnd = Math.min(...bounds.map(r => r.top)) - frame.top - gap;
      const lowerStart = Math.max(...bounds.map(r => r.bottom)) - frame.top + gap;
      let above = upperEnd - edge, below = frame.height - lowerStart - edge;
      const left = Math.min(...bounds.map(r => r.left)) - frame.left - gap - edge;
      const right = frame.right - Math.max(...bounds.map(r => r.right)) - gap - edge;
      if (Math.max(above, below) < tip.offsetHeight) {
        const stage = tip.offsetParent.getBoundingClientRect();
        const visibleTop = Math.max(stage.top, 0) - frame.top + edge;
        const visibleBottom = Math.min(stage.bottom, window.innerHeight) - frame.top - edge;
        if (Math.max(left, right) >= tip.offsetWidth && visibleBottom - visibleTop >= tip.offsetHeight) {
          const x = left >= right ? left + edge - tip.offsetWidth : frame.width - edge - right;
          return [x, clamp(ay - tip.offsetHeight / 2, visibleTop, visibleBottom - tip.offsetHeight)];
        }
        tip.style.width = Math.min(300, frame.width - 2 * edge) + 'px';
        if (Math.max(above, below) < tip.offsetHeight) {
          above = upperEnd - visibleTop;
          below = visibleBottom - lowerStart;
          tip.style.maxHeight = Math.max(1, Math.max(above, below)) + 'px';
        }
      }
      const upperRoom = Math.min(above, tip.offsetHeight);
      const lowerRoom = Math.min(below, tip.offsetHeight);
      const placeAbove = upperRoom === lowerRoom ? i < 2 : upperRoom > lowerRoom;
      return [
        clamp(ax - tip.offsetWidth / 2, edge, frame.width - tip.offsetWidth - edge),
        placeAbove ? upperEnd - tip.offsetHeight : lowerStart,
      ];
    }

    function setTip(i, reposition = false) {
      if (p < 0.9 || i == null) {
        if (activeTip === null) return;
        activeTip = null;
        tip.classList.remove('visible');
        leader.classList.remove('visible');
        ns.slice(36).forEach((n) => n.el.classList.remove('active'));
        return;
      }
      if (activeTip === i && !reposition) return;
      const d = details[i];
      if (activeTip !== i) {
        ns.slice(36).forEach((n, j) => n.el.classList.toggle('active', j === i));
        tip.classList.toggle('seller', i === 3);
        leader.classList.toggle('seller', i === 3);
        part('tag').textContent = i === 3 ? '未获推荐' : '推荐理由';
        part('name').textContent = d.name;
        part('reason').textContent = d.reason;
        part('matches').replaceChildren(
          ...d.matches.map((x) => {
            const span = document.createElement('span');
            span.textContent = x;
            return span;
          }),
        );
        tip.scrollTop = 0;
        activeTip = i;
      }
      tip.classList.add('visible');
      leader.classList.add('visible');
      tip.style.width = '';
      tip.style.maxHeight = '';
      const [px, py] = xy(...d.end),
        w = scene.clientWidth,
        h = scene.clientHeight,
        tw = tip.offsetWidth,
        th = tip.offsetHeight,
        ax = (px * w) / 100,
        ay = (py * h) / 100;
      let tx, ty;
      const avoidNodes = mobile() || matchMedia('(pointer: coarse)').matches;
      if (avoidNodes) {
        [tx, ty] = mobileTipPosition(i, ax, ay);
      } else {
        tx = clamp(i === 3 || i === 0 ? ax - tw - 48 : ax + 58, 4, Math.max(4, w - tw - 4));
        ty = clamp(i === 2 ? ay + 28 : ay - th * 0.52, 4, Math.max(4, h - th - 4));
      }
      tip.style.left = (scene.offsetLeft + tx) + 'px';
      tip.style.top = (scene.offsetTop + ty) + 'px';
      if (avoidNodes) {
        leader.classList.remove('visible');
      } else {
        const endX = tx > ax ? tx : tx + tw,
          endY = clamp(ay, ty + 10, ty + th - 10);
        let scaleX = 1440 / w,
          scaleY = 760 / h;
        let fromX = ax * scaleX + (endX > ax ? 17 : -17),
          fromY = ay * scaleY,
          toX = endX * scaleX,
          toY = endY * scaleY;
        path.setAttribute('d', `M ${fromX} ${fromY} L ${lerp(fromX, toX, 0.68)} ${toY} L ${toX} ${toY}`);
      }
    }
    function render(v, repositionTip = false) {
      p = clamp(v);
      const loaded = clamp((p - 0.035) / (collectionEnd - 0.035)),
        nCount = Math.min(40, Math.floor(loaded * 40 + 1e-7));
      const focus = smooth(0.49, 0.68, p),
        split = smooth(0.685, 0.875, p),
        reveal = smooth(0.685, 0.736, p),
        show = smooth(0.865, 0.96, p),
        names = smooth(0.835, 0.915, p);
      const settled = p >= 0.9;
      scene.dataset.settled = String(settled);
      scene.dataset.selecting = String(p >= 0.49);
      scene.dataset.count = String(nCount);
      scene.style.setProperty('--artopacity', lerp(0.68, 1, smooth(0, 0.19, p)));
      scene.style.setProperty('--artscale', '1');
      scene.style.setProperty('--artblur', '0px');
      scene.style.setProperty('--focusopacity', focus * 0.68);
      count.textContent = nCount;
      const dist = Math.min(metricsWidth * 0.225, 148);
      candidateGroup.style.setProperty('--shift', -dist * split + 'px');
      recommendGroup.style.setProperty('--shift', dist * split + 'px');
      recommendGroup.style.opacity = reveal;
      recommendGroup.setAttribute('aria-hidden', String(p < 0.82));
      const oldAlpha = 1 - smooth(0.728, 0.763, p),
        newAlpha = smooth(0.754, 0.795, p);
      copyCount.style.opacity = oldAlpha;
      copyUnit.style.opacity = oldAlpha;
      result.style.opacity = newAlpha;
      resultUnit.style.opacity = newAlpha;
      copyCount.style.transform = `translateY(${-(1 - oldAlpha) * 7}px)`;
      result.style.transform = `translateY(${(1 - newAlpha) * 7}px)`;
      status.style.opacity = show;
      caption.style.opacity = show;
      status.style.visibility = p > 0.865 ? 'visible' : 'hidden';
      caption.style.visibility = p > 0.865 ? 'visible' : 'hidden';
      for (let j = 36; j < ns.length; j++) {
        const n = ns[j],
          rec = j >= 36 && j <= 38,
          seller = j === 39;
        const revealRec = rec ? smooth(0.57 + (j - 36) * 0.035, 0.68 + (j - 36) * 0.035, p) : 0;
        const revealSeller = seller ? smooth(0.83, 0.91, p) : 0;
        const itemProgress = rec ? revealRec : seller ? revealSeller : 0;
        const size = rec
          ? lerp(2.6, 7.2, itemProgress)
          : seller
            ? lerp(2.8, 6.6, itemProgress)
            : 1.4 + n.z * 1.4;
        const sx = rec
          ? lerp(720, n.end[0], itemProgress)
          : seller
            ? lerp(720, n.end[0], itemProgress)
            : n.start[0];
        const sy = rec
          ? lerp(372, n.end[1], itemProgress)
          : seller
            ? lerp(372, n.end[1], itemProgress)
            : n.start[1];
        const [x, y] = xy(sx, sy);
        n.el.style.transform = `translate3d(${sceneWidth * x / 100}px, ${sceneHeight * y / 100}px, 0) translate(-50%, -50%)`;
        const visible = rec ? itemProgress : seller ? itemProgress : 0;
        n.el.style.opacity = String(visible);
        n.el.style.setProperty('--size', size + 'px');
        n.el.style.setProperty('--color', seller ? '#ff6868' : rec ? '#f7f9fa' : '#3b82f6');
        n.el.style.setProperty(
          '--dotopacity',
          rec ? lerp(0.0, 1, itemProgress) : seller ? lerp(0, 1, itemProgress) : 0,
        );
        n.el.style.setProperty(
          '--labelopacity',
          rec ? names * itemProgress : seller ? show * itemProgress : 0,
        );
        n.el.style.setProperty('--ringopacity', rec ? 0.72 * itemProgress : seller ? 0.82 * itemProgress : 0);
        if (j >= 36) {
          const mix = itemProgress,
            base = rec ? [59, 130, 246] : [255, 104, 104],
            target = rec ? [247, 249, 250] : [255, 104, 104];
          const dot = n.el.firstElementChild;
          dot.style.background = `rgb(${base.map((v, k) => Math.round(lerp(v, target[k], mix))).join(',')})`;
          dot.style.boxShadow = rec
            ? `0 0 ${18 * mix}px rgba(199,223,255,${0.42 * mix})`
            : `0 0 ${13 * mix}px rgba(255,104,104,${0.36 * mix})`;
          n.el.disabled = !settled;
        }
      }
      if (!settled) {
        hovered = null;
        pinned = null;
      }
      setTip(hovered ?? pinned, repositionTip);
      dust?.progress(p, reduced.matches && active);
    }

    function staticResult() {
      failed = true;
      active = false;
      root.setAttribute('data-static', '');
      root.removeAttribute('data-active');
      orb?.refresh();
      dust?.refresh();
      finishRecommendation();
    }
    function initOrb() {
      const art = scene.querySelector('.art');

      const paused = () => !active || reduced.matches || signal.aborted;
      const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
      const strength = 1,
        speed = 0.9,
        size = 0.9342;
      const pointer = { x: 0, y: 0, inside: false };
      const state = {
        time: 0.65,
        swirl: 1.3,
        orbit: -0.65,
        rotation: 0,
        hover: 0,
        near: 0,
        reachX: 0,
        reachY: 0,
        reachSpeedX: 0,
        reachSpeedY: 0,
        pulse: 0,
        pulseSpeed: 0,
        kick: 0,
        echo: 1,
      };
      let raf = 0,
        last = 0,
        renderer = null;
      const TAU = Math.PI * 2;
      function toOrb() {
        const r = art.getBoundingClientRect(),
          side = Math.min(r.width, r.height),
          scale = 2 / (Math.max(1, side) * size * (1 + state.pulse));
        const x = (pointer.x - r.left - r.width * 0.5) * scale,
          y = (r.top + (r.height * 372) / 760 - pointer.y) * scale;
        const c = Math.cos(state.rotation),
          s = Math.sin(state.rotation);
        return [c * x - s * y, s * x + c * y];
      }
      function update(now) {
        raf = 0;
        if (paused()) {
          last = 0;
          return;
        }
        const dt = last ? clamp((now - last) / 1000, 0.0005, 0.05) : 1 / 60;
        last = now;
        const [px, py] = pointer.inside ? toOrb() : [0, 0],
          distance = Math.hypot(px, py);
        const r = pointer.inside ? scene.getBoundingClientRect() : null;
        const inside =
          pointer.inside &&
          pointer.x >= r.left &&
          pointer.x <= r.right &&
          pointer.y >= r.top &&
          pointer.y <= r.bottom;
        const region = inside ? clamp((1.45 - distance) / 0.4) : 0;
        const zone = region * region * (3 - 2 * region),
          aimed = zone * clamp((distance - 0.15) / 0.45);
        state.hover += (zone - state.hover) * (1 - Math.exp(-dt / 0.16));
        const reach = 0.075 * strength * aimed;
        const gx = distance > 0.0001 ? (px / distance) * reach : 0,
          gy = distance > 0.0001 ? (py / distance) * reach : 0;
        state.reachSpeedX += (70 * (gx - state.reachX) - 7 * state.reachSpeedX) * dt;
        state.reachSpeedY += (70 * (gy - state.reachY) - 7 * state.reachSpeedY) * dt;
        state.reachX += state.reachSpeedX * dt;
        state.reachY += state.reachSpeedY * dt;
        state.near += (aimed * strength - state.near) * (1 - Math.exp(-dt / 0.12));
        const step = dt * speed;
        state.time += step;
        state.swirl += step * 2 * (1 + state.kick);
        state.echo = Math.min(1, state.echo + dt / 1.2);
        state.rotation += dt * 0.3 * state.hover;
        if (zone > 0.5 && distance > 0.0001) {
          const aim = Math.atan2(py, px),
            delta = Math.atan2(Math.sin(aim - state.orbit), Math.cos(aim - state.orbit));
          state.orbit += delta * (1 - Math.exp(-dt * 6));
        } else state.orbit -= step;
        state.orbit = Math.atan2(Math.sin(state.orbit), Math.cos(state.orbit));
        state.pulseSpeed += (-170 * state.pulse - 11 * state.pulseSpeed) * dt;
        state.pulse += state.pulseSpeed * dt;
        state.kick *= Math.exp(-dt * 2.5);
        renderer.draw(now);
        wake();
      }
      function wake() {
        if (!raf && !paused()) raf = requestAnimationFrame(update);
      }
      function locate(e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.inside = true;
      }
      function move(e) {
        locate(e);
        wake();
      }
      function down(e) {
        locate(e);
        if (paused() || !scene.contains(e.target) || e.target.closest('.tooltip')) return;
        const [x, y] = toOrb();
        if (Math.hypot(x, y) > 1) return;
        state.pulseSpeed += 0.9;
        state.kick = 2.2;
        state.echo = 0;
        wake();
      }
      function leave() {
        pointer.inside = false;
        wake();
      }
      listen(scene, 'pointerenter', move);
      listen(scene, 'pointermove', move);
      listen(scene, 'pointerdown', down);
      listen(scene, 'pointerup', (e) => {
        if (e.pointerType !== 'mouse') leave();
      });
      listen(scene, 'pointercancel', leave);
      listen(scene, 'pointerleave', leave);
      listen(window, 'blur', leave);
      function webglRenderer() {
        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-hidden', 'true');
        let gl;
        try {
          gl = canvas.getContext('webgl', {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            premultipliedAlpha: false,
          });
        } catch {}
        if (!gl) return null;
        const vertex = `attribute vec2 position; varying vec2 vUv; void main(){vUv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
        const parallel = gl.getExtension('KHR_parallel_shader_compile');
        function compile(type, source) {
          const sh = gl.createShader(type);
          shaders.push(sh);
          gl.shaderSource(sh, source);
          gl.compileShader(sh);
          if (!parallel && !gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
          return sh;
        }
        const shaders = [];
        let program;
        try {
          program = gl.createProgram();
          gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
          gl.attachShader(program, compile(gl.FRAGMENT_SHADER, ORB_FRAGMENT));
          gl.linkProgram(program);
          if (parallel) {
            let frame;
            function dispose() {
              cancelAnimationFrame(frame);
              if (!gl.isContextLost()) {
                for (const sh of shaders) gl.deleteShader(sh);
                gl.deleteProgram(program);
                gl.getExtension('WEBGL_lose_context')?.loseContext();
              }
            }
            function poll() {
              if (signal.aborted) return;
              if (!gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
                frame = requestAnimationFrame(poll);
                return;
              }
              try {
                if (!gl.isContextLost() && gl.getProgramParameter(program, gl.LINK_STATUS)) {
                  renderer = attach();
                } else {
                  dispose();
                  renderer = cpuRenderer();
                }
                if (!renderer) { staticResult(); return; }
                renderer.resize();
                wake();
              } catch {
                staticResult();
              }
            }
            frame = requestAnimationFrame(poll);
            return { resize() {}, draw() {}, destroy: dispose };
          }
          if (!gl.getProgramParameter(program, gl.LINK_STATUS))
            throw new Error(gl.getProgramInfoLog(program));
        } catch (e) {
          console.warn('Orb WebGL:', e);
          for (const sh of shaders) gl.deleteShader(sh);
          if (program) gl.deleteProgram(program);
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return null;
        }
        return attach();

        function attach() {
          gl.useProgram(program);
          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const pos = gl.getAttribLocation(program, 'position');
          gl.enableVertexAttribArray(pos);
          gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
          const u = {};
          [
            'iTime', 'uPaper',
            'iResolution',
            'hue',
            'rot',
            'backgroundColor',
            'uReach',
            'uNear',
            'uAwake',
            'uOrbit',
            'uSwirl',
            'uPulse',
            'uEcho',
          ].forEach((n) => (u[n] = gl.getUniformLocation(program, n)));
          gl.uniform1f(u.hue, 0);
          gl.uniform3f(u.backgroundColor, 0, 0, 0);
          function draw() {
            if (gl.isContextLost()) return;
            gl.uniform1i(u.uPaper, Number(isLight()));
            gl.uniform1f(u.iTime, state.time);
            gl.uniform1f(u.rot, state.rotation);
            gl.uniform2f(u.uReach, state.reachX, state.reachY);
            gl.uniform1f(u.uNear, state.near);
            gl.uniform1f(u.uAwake, state.hover * strength * 0.18);
            gl.uniform1f(u.uOrbit, state.orbit);
            gl.uniform1f(u.uSwirl, state.swirl);
            gl.uniform1f(u.uPulse, state.pulse);
            gl.uniform2f(u.uEcho, state.echo * 0.55, (1 - state.echo) * (1 - state.echo));
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          }
          function resize() {
            const dpr = Math.min(devicePixelRatio || 1, 1.6);
            canvas.width = Math.max(1, Math.round(art.clientWidth * dpr));
            canvas.height = Math.max(1, Math.round(art.clientHeight * dpr));
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform3f(u.iResolution, canvas.width, canvas.height, canvas.width / canvas.height);
            draw();
          }
          listen(
            canvas,
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              if (signal.aborted) return;
              renderer = cpuRenderer();
              if (renderer) {
                renderer.resize();
                wake();
              } else {
                staticResult();
              }
            },
            { passive: false, once: true },
          );
          art.replaceChildren(canvas);
          art.dataset.renderer = 'orb-webgl';
          function destroy() {
            gl.useProgram(null);
            gl.bindBuffer(gl.ARRAY_BUFFER, null);
            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
            for (const sh of shaders) gl.deleteShader(sh);
            gl.getExtension('WEBGL_lose_context')?.loseContext();
            canvas.width = canvas.height = 1;
          }
          return { draw, resize, destroy };
        }
      }
      function cpuRenderer() {
        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-hidden', 'true');
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return null;
        // A polar lookup table is evaluated from the same pointer spring, angular highlight,
        // radial reach and click impulse as the GPU. Angular noise is a lightweight approximation.
        const A = 480,
          R = 200,
          maxR = 1.15,
          table = new Uint32Array(A * R),
          angles = new Float32Array(A),
          co = new Float32Array(A),
          si = new Float32Array(A);
        for (let a = 0; a < A; a++) {
          angles[a] = (a / A) * TAU - Math.PI;
          co[a] = Math.cos(angles[a]);
          si[a] = Math.sin(angles[a]);
        }
        let img,
          out,
          indices,
          radial,
          grain,
          active = [],
          lastDraw = -Infinity;
        const sm = (a, b, x) => {
          const t = clamp((x - a) / (b - a));
          return t * t * (3 - 2 * t);
        };
        function resize() {
          const w = Math.min(720, Math.max(320, Math.round(art.clientWidth * 0.64))),
            h = Math.max(1, Math.round((w * art.clientHeight) / Math.max(1, art.clientWidth)));
          canvas.width = w;
          canvas.height = h;
          img = ctx.createImageData(w, h);
          out = new Uint32Array(img.data.buffer);
          indices = new Uint16Array(w * h);
          radial = new Uint16Array(w * h);
          grain = new Float32Array(w * h);
          active = [];
          const side = Math.min(w, h) * size;
          for (let y = 0; y < h; y++)
            for (let x = 0; x < w; x++) {
              const i = y * w + x,
                xx = ((x + 0.5 - w * 0.5) * 2) / side,
                yy = (((h * 372) / 760 - y - 0.5) * 2) / side,
                len = Math.hypot(xx, yy);
              out[i] = isLight() ? 0xffffffff : 0xff000000;
              if (len < 1.27 && len > 0.35) {
                indices[i] = Math.min(A - 1, Math.floor(((Math.atan2(yy, xx) + Math.PI) / TAU) * A));
                radial[i] = Math.round((len * (R - 1)) / maxR);
                grain[i] = 0.92 + 0.16 * ((((i * 1664525 + 1013904223) >>> 0) % 997) / 996);
                active.push(i);
              }
            }
          draw(performance.now(), true);
        }
        function draw(now = performance.now(), force = false) {
          if (!img || (!force && now - lastDraw < 26)) return;
          lastDraw = now;
          const t = state.time,
            rr = Math.hypot(state.reachX, state.reachY),
            rx = rr > 1e-5 ? state.reachX / rr : 1,
            ry = rr > 1e-5 ? state.reachY / rr : 0,
            rot = Math.round((state.rotation / TAU) * A),
            or = state.orbit,
            echoAlpha = (1 - state.echo) ** 2;
          for (let a = 0; a < A; a++) {
            const ang = angles[a],
              c = co[a],
              sn = si[a],
              facing = Math.exp((c * rx + sn * ry - 1) * 3.2),
              near = facing * state.near,
              reach = rr * facing,
              cl = Math.cos(ang + state.swirl) * 0.5 + 0.5,
              lag = Math.atan2(Math.sin(ang - or), Math.cos(ang - or));
            const noise = clamp(
              0.5 +
                0.23 * Math.sin(ang * 3 + t * 0.63) +
                0.14 * Math.cos(ang * 5 - t * 0.42) +
                0.09 * Math.sin(ang * 8 + t * 0.32),
            );
            const r0 = 0.77 + 0.06 * noise,
              cosd = Math.cos(ang - or),
              trail = sm(0, 0.35, lag) * Math.exp(-Math.max(lag, 0) * 2.6),
              cr = 0.02 + 0.055 * cl,
              cg = 0.32 + 0.355 * cl,
              cb = 0.71 + 0.29 * cl;
            for (let r = 0; r < R; r++) {
              const raw = (r / (R - 1)) * maxR,
                len = Math.max(0, raw - reach * sm(0.25, 0.65, raw)),
                d0 = Math.abs(len - r0);
              let v0 = 1 / (1 + 10 * d0);
              v0 *= sm(r0 * 1.05, r0, len) * sm(r0 * 0.8, r0 * 0.95, len);
              const d2 = len * len + r0 * r0 - 2 * len * r0 * cosd,
                v1 = (1.5 / (1 + 5 * d2) + trail * 0.6) / (1 + 50 * d0),
                v2 = sm(1, 0.6 + 0.2 * noise, len),
                v3 = sm(0.6, 0.8, len),
                gain = v2 * v3 * (1 + state.hover * 0.18 + near * 0.35),
                ed = Math.abs(len - r0 - state.echo * 0.55),
                echo = (1 / (1 + 60 * ed)) * sm(0.12, 0, ed) * echoAlpha;
              const red = clamp((0.008 + (cr - 0.008) * v0 + v1 * 0.13) * gain + cr * echo),
                green = clamp((0.032 + (cg - 0.032) * v0 + v1 * 0.52) * gain + cg * echo),
                blue = clamp((0.095 + (cb - 0.095) * v0 + v1 * 0.92) * gain + cb * echo);
              table[a * R + r] =
                0xff000000 |
                (Math.round(blue * 255) << 16) |
                (Math.round(green * 255) << 8) |
                Math.round(red * 255);
            }
          }
          const scale = 1 / (1 + state.pulse);
          const paper = isLight();
          for (let k = 0; k < active.length; k++) {
            const i = active[k],
              r = Math.round(radial[i] * scale);
            if (r >= R) {
              out[i] = isLight() ? 0xffffffff : 0xff000000;
              continue;
            }
            const a = (((indices[i] + rot) % A) + A) % A,
              v = table[a * R + r],
              g = grain[i];
            out[i] =
              0xff000000 |
              (Math.min(255, ((v >>> 16) & 255) * g) << 16) |
              (Math.min(255, ((v >>> 8) & 255) * g) << 8) |
              Math.min(255, (v & 255) * g);
            if (paper) {
              const red = out[i] & 255, green = (out[i] >>> 8) & 255, b = (out[i] >>> 16) & 255;
              out[i] = 0xff000000 | ((255 - .025*red - .068*green - .029*b) << 16) |
                ((255 - .065*red - .17*green - .075*b) << 8) | (255 - .11*red - .29*green - .13*b);
            }
          }
          ctx.putImageData(img, 0, 0);
        }
        art.replaceChildren(canvas);
        art.dataset.renderer = 'orb-cpu';
        return {
          draw,
          resize,
          destroy() {
            canvas.width = canvas.height = 1;
          },
        };
      }
      renderer = webglRenderer() || cpuRenderer();
      if (!renderer) throw new Error('Orb renderers unavailable');
      let lastW = 0,
        lastH = 0,
        lastDpr = 0;
      function resize() {
        const w = art.clientWidth,
          h = art.clientHeight,
          dpr = devicePixelRatio;
        if (renderer && (w !== lastW || h !== lastH || dpr !== lastDpr)) {
          lastW = w;
          lastH = h;
          lastDpr = dpr;
          renderer.resize();
        }
      }
      function refresh() {
        last = 0;
        if (paused()) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else wake();
      }
      function destroy() {
        cancelAnimationFrame(raf);
        renderer?.destroy();
        renderer = null;
      }
      return { resize, refresh, destroy };
    }

    function initDust() {
      let canvas = scene.querySelector('.dust');
      let renderer,
        worker,
        currentW = 0,
        currentH = 0,
        currentDpr = 0,
        currentMobile, currentLight;
      function recordCount(n) {
        if (!signal.aborted) canvas.dataset.visibleParticles = n;
      }
      function invoke(type, ...args) {
        if (worker) {
          worker.postMessage({ type, args });
        } else {
          renderer?.[type](...args);
        }
      }
      function startMainThread() {
        renderer = particleRenderer(canvas, recordCount);
        canvas.dataset.thread = 'main';
      }
      function workerFailed() {
        if (signal.aborted || !worker) return;
        worker.terminate();
        worker = null;
        const replacement = canvas.cloneNode(false);
        canvas.replaceWith(replacement);
        canvas = replacement;
        try {
          startMainThread();
          currentW = 0;
          resize();
          refresh();
        } catch {
          staticResult();
        }
      }
      if (
        scriptURL &&
        location.protocol !== 'file:' &&
        typeof Worker === 'function' &&
        typeof canvas.transferControlToOffscreen === 'function'
      ) {
        try {
          worker = new Worker(scriptURL);
          worker.onmessage = ({ data }) => recordCount(data.count);
          worker.onerror = (e) => {
            e.preventDefault();
            workerFailed();
          };
          const surface = canvas.transferControlToOffscreen();
          worker.postMessage({ type: 'init', canvas: surface }, [surface]);
          canvas.dataset.thread = 'worker';
        } catch {
          if (worker) {
            workerFailed();
          } else {
            startMainThread();
          }
        }
      } else {
        startMainThread();
      }
      canvas.dataset.particleStyle = 'crisp-square';
      function resize() {
        const w = scene.clientWidth,
          h = scene.clientHeight,
          dpr = Math.min(devicePixelRatio || 1, 3),
          mobileView = mobile();
        if (w === currentW && h === currentH && dpr === currentDpr && mobileView === currentMobile && currentLight === isLight()) return;
        currentLight = isLight();
        currentW = w;
        currentH = h;
        currentDpr = dpr;
        currentMobile = mobileView;
        invoke('progress', p, false);
        invoke('resize', w, h, dpr, mobileView, currentLight);
      }
      function refresh() {
        invoke('setRunning', active && !reduced.matches);
        if (active && reduced.matches) invoke('progress', p, true);
      }
      function move(e) {
        if (!active || reduced.matches) return;
        const r = scene.getBoundingClientRect(),
          radius = r.height * 0.345;
        invoke(
          'pointer',
          (e.clientX - r.left - r.width * 0.5) / radius,
          (r.top + (r.height * 372) / 760 - e.clientY) / radius,
          performance.now(),
        );
      }
      listen(scene, 'pointermove', move);
      listen(scene, 'pointerleave', () => invoke('leave'));
      listen(scene, 'pointercancel', () => invoke('leave'));
      listen(window, 'blur', () => invoke('leave'));
      return {
        resize,
        refresh,
        progress: (value, still) => invoke('progress', value, still),
        destroy() {
          if (worker) {
            worker.terminate();
            worker = null;
          }
          renderer?.destroy();
          renderer = null;
        },
      };
    }
    function releaseScroll() {
      scrollHold?.abort();
      scrollHold = null;
    }
    function holdAtCollectionEnd() {
      if (isLight() || scrollHold) return;
      scrollHold = new AbortController();
      const capture = { capture: true, passive: false, signal: scrollHold.signal };
      const atLimit = () => scrollY - trackTop >= travel * collectionTravel - 1;
      let touchY = null;
      window.addEventListener('wheel', (event) => {
        if (event.deltaY > 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.cancelable && atLimit()) {
          event.preventDefault();
        }
      }, capture);
      window.addEventListener('touchstart', (event) => {
        touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
      }, { ...capture, passive: true });
      window.addEventListener('touchmove', (event) => {
        const nextY = event.touches.length === 1 ? event.touches[0].clientY : null;
        if (touchY !== null && nextY !== null && nextY < touchY && event.cancelable && atLimit()) event.preventDefault();
        touchY = nextY;
      }, capture);
      window.addEventListener('hashchange', () => finishRecommendation(), { signal: scrollHold.signal });
    }
    function finishRecommendation(reposition = false) {
      cancelAnimationFrame(recommendationFrame);
      recommendationFrame = 0;
      if (p !== 1 || reposition) render(1, reposition);
      releaseScroll();
    }
    function startRecommendation() {
      if (!active || p !== collectionEnd || recommendationFrame) return;
      holdAtCollectionEnd();
      const started = performance.now();
      let previous = started;
      const lightRun = isLight();
      function advance(now) {
        if (lightRun) {
          const step = Math.max(0, now - previous) / 1800;
          previous = Math.max(now, previous);
          const next = Math.max(autoFloor, p + (1 - collectionEnd) * step);
          if (next >= 1 || now >= started + 1800) {
            finishRecommendation();
            return;
          }
          if (p !== next) render(next);
          recommendationFrame = requestAnimationFrame(advance);
          return;
        }
        const elapsed = clamp((now - started) / 1800);
        if (elapsed === 1) {
          finishRecommendation();
          return;
        }
        render(lerp(collectionEnd, 1, elapsed));
        recommendationFrame = requestAnimationFrame(advance);
      }
      recommendationFrame = requestAnimationFrame(advance);
    }
    function syncScroll(force = false) {
      if (p === 1 && !force) return;
      const offset = scrollY - trackTop;
      const bounds = { top: -offset, bottom: trackHeight - offset };
      const light = isLight();
      const limit = travel * (light ? .60 : collectionTravel);
      const crossed = previousOffset !== null && previousOffset >= -screenHeight &&
        previousOffset < limit && offset >= limit;
      previousOffset = offset;
      if (!entered && (reduced.matches || shellTop - scrollY <= window.innerHeight / 3)) {
        entered = true;
        root.setAttribute('data-entered', '');
        refresh();
      }
      if (!entered) {
        if (force) render(0, true);
        return;
      }
      if (light) {
        if (scrollHold) releaseScroll();
        if (failed || reduced.matches || offset >= travel * .95 || bounds.bottom <= 0 || (p >= collectionEnd && bounds.top >= innerHeight)) {
          finishRecommendation(force);
          return;
        }
        autoFloor = lerp(collectionEnd, 1, clamp((offset - limit) / (travel * .35)));
        const target = p >= collectionEnd ? p : collectionEnd * clamp(offset / limit);
        if (force || target !== p) render(target, force);
        startRecommendation();
        return;
      }
      if (!failed && !reduced.matches && pageActive && !document.hidden) {
        if (!force && p < collectionEnd && crossed) {
          render(collectionEnd);
          holdAtCollectionEnd();
        }
        if (scrollHold && offset > limit + .5) {
          const stop = Math.round(window.scrollY + bounds.top + limit);
          if (window.AlensScroll) window.AlensScroll.jumpTo(stop);
          else window.scrollTo({ top: stop, behavior: 'instant' });
          startRecommendation();
          return;
        }
      }
      const skippedResult = offset >= travel && (p < collectionEnd || !inView);
      if (failed || reduced.matches || skippedResult || bounds.bottom <= 0 || (p >= collectionEnd && bounds.top >= innerHeight)) {
        finishRecommendation(force);
        return;
      }
      const next = p >= collectionEnd ? p : collectionEnd * clamp(offset / limit);
      if (force || next !== p) render(next, force);
      startRecommendation();
    }
    function measure() {
      if (signal.aborted) return;
      sceneWidth = scene.clientWidth;
      sceneHeight = scene.clientHeight;
      metricsWidth = metrics.clientWidth;
      trackTop = track.getBoundingClientRect().top + scrollY;
      shellTop = shell.getBoundingClientRect().top + scrollY;
      trackHeight = track.offsetHeight;
      screenHeight = screen.offsetHeight;
      travel = Math.max(1, trackHeight - screenHeight);
      syncScroll(true);
      orb?.resize();
      dust?.resize();
    }
    function refresh() {
      if (signal.aborted) return;
      active = entered && inView && pageActive && !document.hidden && !failed;
      root.toggleAttribute('data-active', active);
      if (active && !orb) prepareVisuals();
      orb?.refresh();
      dust?.refresh();
      if (!active && (recommendationFrame || (scrollHold && (!pageActive || document.hidden)))) finishRecommendation();
      else startRecommendation();
    }
    listen(document, 'keydown', (e) => {
      if (
        active &&
        activeTip !== null &&
        e.key === 'Escape' &&
        (e.target === document.body || e.target === document.documentElement || root.contains(e.target))
      ) {
        dismissTip();
      }
    });
    let measureFrame = 0;
    function queueMeasure() {
      if (measureFrame || signal.aborted) return;
      measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
      });
    }
    listen(window, 'resize', queueMeasure);
    listen(window, 'pageshow', () => {
      pageActive = true;
      measure();
      refresh();
    });
    listen(window, 'pagehide', () => {
      pageActive = false;
      refresh();
    });
    listen(reduced, 'change', () => {
      measure();
      refresh();
    });
    listen(scheme, 'change', () => {
      if (isLight()) releaseScroll();
      else cancelWarm();
      measure();
      refresh();
    });
    listen(document, 'visibilitychange', refresh);
    if (window.AlensScroll?.onScroll) {
      window.AlensScroll.onScroll(syncScroll, signal);
    } else {
      listen(window, 'scroll', () => syncScroll());
    }
    const sizes = new ResizeObserver(queueMeasure);
    sizes.observe(document.body);
    sizes.observe(scene);
    const warm = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) scheduleWarm(0);
      else cancelWarm();
    }, { rootMargin: '600px' });
    warm.observe(track);
    sizes.observe(track);
    sizes.observe(metrics);
    const viewport = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      refresh();
    });
    viewport.observe(scene);
    measure();
    signal.addEventListener(
      'abort',
      () => {
        releaseScroll();
        cancelWarm();
        cancelAnimationFrame(measureFrame);
        cancelAnimationFrame(recommendationFrame);
        sizes.disconnect();
        warm.disconnect();
        viewport.disconnect();
        orb?.destroy();
        dust?.destroy();
        root.removeAttribute('data-active');
      },
      { once: true },
    );
  }
  class AlensShoppingStory extends HTMLElement {
    connectedCallback() {
      if (this.events || typeof IntersectionObserver !== 'function' || typeof ResizeObserver !== 'function')
        return;
      this.events = new AbortController();
      mount(this, this.events.signal);
    }
    disconnectedCallback() {
      if (!this.events) return;
      this.events.abort();
      this.events = null;
      this.replaceChildren();
    }
  }
  if (!customElements.get('alens-shopping-story'))
    customElements.define('alens-shopping-story', AlensShoppingStory);
})();
