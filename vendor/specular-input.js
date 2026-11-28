/*! React Bits Specular Button, adapted for the AlensX query field.
MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const PAD = 24;
  const TAU = Math.PI * 2;

  const VERTEX = `#version 300 es
  in vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }`;

  const FRAGMENT = `#version 300 es
  precision highp float;
  uniform vec2 uCenter;
  uniform vec2 uHalf;
  uniform float uRadius;
  uniform float uPx;
  uniform float uSpot;
  uniform vec2 uEntry;
  uniform vec3 uLineColor;
  uniform vec3 uBaseColor;
  uniform float uIntensity;
  uniform vec2 uWindow;
  uniform float uThickness;
  uniform float uGlow;
  out vec4 outColor;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  float loopPosition(vec2 p, vec2 b, float r) {
    vec2 inner = b - r;
    float arc = 1.5707963 * r;
    float quarter = inner.x + inner.y + arc;
    vec2 a = abs(p);
    vec2 q = a - inner;
    float s = q.x > 0.0 && q.y > 0.0
      ? inner.y + atan(q.y, q.x) * r
      : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
    if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
    else if (p.y < 0.0) s = 4.0 * quarter - s;
    return s / max(4.0 * quarter, 0.0001);
  }

  float lobe(float position, float center) {
    float gap = abs(fract(position - center + 0.5) - 0.5);
    return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
  }

  void main() {
    vec2 p = gl_FragCoord.xy - uCenter;
    float d = roundedBox(p, uHalf, uRadius);
    float position = loopPosition(p, uHalf, uRadius);
    float key = lobe(position, uSpot);
    float back = lobe(position, uSpot + 0.5);
    float streak = key + back * 0.45;
    float width = max(uThickness * uPx * mix(1.0, max(key, back), 0.6), 0.35);
    float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
    float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
    float inside = 1.0 - smoothstep(-0.6, 0.6, d);
    vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
    float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));
    float light = clamp((band * streak + glow * uGlow) * uIntensity, 0.0, 1.0);
    vec4 base = vec4(uBaseColor, 1.0) * hair * 0.6;
    outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);
  }`;

  const UNIFORMS = [
    'uCenter',
    'uHalf',
    'uRadius',
    'uPx',
    'uSpot',
    'uEntry',
    'uLineColor',
    'uBaseColor',
    'uIntensity',
    'uWindow',
    'uThickness',
    'uGlow'
  ];

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const wrap = value => value - Math.floor(value);

  const loopPosition = (x, y, halfX, halfY, r) => {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    const ax = Math.abs(x);
    const ay = Math.abs(y);
    const qx = ax - innerX;
    const qy = ay - innerY;
    let s;
    if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
    else if (qx > qy) s = Math.min(ay, innerY);
    else s = innerY + arc + innerX - Math.min(ax, innerX);
    if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
    else if (y < 0) s = 4 * quarter - s;
    return wrap(s / Math.max(4 * quarter, 0.0001));
  };

  const rimPoint = (position, halfX, halfY, r) => {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    let s = wrap(position) * 4 * quarter;
    let signX = 1;
    let signY = 1;
    if (s > 3 * quarter) {
      s = 4 * quarter - s;
      signY = -1;
    } else if (s > 2 * quarter) {
      s -= 2 * quarter;
      signX = -1;
      signY = -1;
    } else if (s > quarter) {
      s = 2 * quarter - s;
      signX = -1;
    }
    let x = innerX - (s - innerY - arc);
    let y = halfY;
    if (s <= innerY) {
      x = halfX;
      y = s;
    } else if (s <= innerY + arc) {
      const angle = (s - innerY) / Math.max(r, 0.0001);
      x = innerX + Math.cos(angle) * r;
      y = innerY + Math.sin(angle) * r;
    }
    return [x * signX, y * signY];
  };

  const compile = (gl, type, source) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  };

  const link = gl => {
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
    gl.deleteProgram(program);
    return null;
  };

  const profile = {
    intensity: 1, idleIntensity: 0.35, shineSize: 10, shineFade: 34,
    thickness: 1.2, glow: 1, proximity: 250, autoAnimate: false, speed: 0.35
  };

  function makeRenderer(canvas, form) {
    const gl = canvas.getContext('webgl2', {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false
    });
    if (!gl) return null;
    const program = link(gl);
    if (!program) return null;
    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      return null;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uniforms = Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name)]));
    const style = getComputedStyle(form);
    function setColor(uniform, property) {
      const hex = style.getPropertyValue(property).trim().slice(1);
      gl.uniform3fv(uniform, hex.match(/../g).map(pair => parseInt(pair, 16) / 255));
    }
    setColor(uniforms.uLineColor, '--rim-light');
    setColor(uniforms.uBaseColor, '--rim-edge');
    gl.uniform1f(uniforms.uThickness, profile.thickness);
    gl.uniform1f(uniforms.uGlow, profile.glow);

    return (view, spot, level, press) => {
      const { halfX, halfY, radius, ratio } = view;
      const scaleX = canvas.width / (2 * (halfX + PAD));
      const scaleY = canvas.height / (2 * (halfY + PAD));
      const [x, y] = rimPoint(spot, halfX, halfY, radius);
      const length = Math.hypot(x, y);
      const pull = 1 - Math.min(0.35 * halfY, length) / Math.max(length, 0.0001);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.uCenter, canvas.width / 2, canvas.height / 2);
      gl.uniform2f(uniforms.uHalf, halfX * scaleX, halfY * scaleY);
      gl.uniform1f(uniforms.uRadius, radius * scaleX);
      gl.uniform1f(uniforms.uPx, ratio);
      gl.uniform1f(uniforms.uSpot, spot);
      gl.uniform2f(uniforms.uEntry, x * pull * scaleX, y * pull * scaleY);
      gl.uniform1f(uniforms.uIntensity, profile.intensity * (level + press * 0.8));
      gl.uniform2f(uniforms.uWindow, profile.shineSize / 360 + press * 0.06, profile.shineFade / 360 + 0.0001);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  }

  window.AlensSpecularInput = function (form) {
    const canvas = form.querySelector('.trial-specular');
    const view = {};
    let render;
    let active = false;
    let pointer;
    let nextFrame = 0;
    let lastTime = 0;
    let spot = 0;
    let level = profile.idleIntensity;
    let press = 0;
    let dirty = true;

    function measure() {
      const width = form.offsetWidth, height = form.offsetHeight;
      const ratio = Math.min(devicePixelRatio || 1, 3);
      if (width === view.halfX * 2 && height === view.halfY * 2 && ratio === view.ratio) return;
      view.halfX = width / 2;
      view.halfY = height / 2;
      view.radius = Math.min(parseFloat(getComputedStyle(form).borderTopLeftRadius), view.halfX, view.halfY);
      view.ratio = ratio;
      const inset = view.radius * (1 - Math.SQRT1_2);
      view.rest = loopPosition(inset - view.halfX, view.halfY - inset, view.halfX, view.halfY, view.radius);
      canvas.width = Math.round((width + 2 * PAD) * ratio);
      canvas.height = Math.round((height + 2 * PAD) * ratio);
      spot = view.rest;
      dirty = true;
      wake();
    }

    function aim() {
      const { halfX, halfY, radius, rest } = view;
      if (!pointer) return { spot: rest, near: 0 };
      const rect = form.getBoundingClientRect();
      const x = pointer.x - rect.left - halfX, y = rect.top + halfY - pointer.y;
      const distance = Math.hypot(Math.max(Math.abs(x) - halfX, 0), Math.max(Math.abs(y) - halfY, 0));
      if (distance >= profile.proximity) return { spot: rest, near: 0 };
      const t = 1 - distance / profile.proximity;
      const near = t * t * (3 - 2 * t);
      const nearest = loopPosition(x, y, halfX, halfY, radius);
      if (distance > 0) return { spot: nearest, near };
      const depth = clamp(Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (halfY * 0.8), 0, 1);
      const sway = rest - (x / halfX) * 0.06 - (y / halfY) * 0.02;
      const shift = sway - nearest - Math.round(sway - nearest);
      return { spot: wrap(nearest + shift * depth * depth * (3 - 2 * depth)), near };
    }

    function draw(now) {
      nextFrame = 0;
      if (render === undefined) render = makeRenderer(canvas, form);
      if (!render) return;
      const target = aim();
      const elapsed = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      const spin = profile.autoAnimate && target.near === 0;
      let gap = target.spot - spot;
      gap -= Math.round(gap);
      const brightness = profile.autoAnimate ? 1 : profile.idleIntensity + (1 - profile.idleIntensity) * target.near;
      const moving = spin || Math.abs(gap) > 0.0002 || Math.abs(brightness - level) > 0.001 || press > 0.002;
      if (dirty || moving || lastTime) {
        spot = spin ? wrap(spot + profile.speed * elapsed / TAU) : wrap(spot + gap * (1 - Math.exp(-8 * elapsed)));
        level += (brightness - level) * (1 - Math.exp(-7 * elapsed));
        press = press < 0.002 ? 0 : press * Math.exp(-5 * elapsed);
        render(view, spot, level, press);
        form.setAttribute('data-specular-ready', '');
        dirty = false;
      }
      lastTime = moving ? now : 0;
      if (moving) wake();
    }

    function wake() {
      if (active && render !== null && !nextFrame) nextFrame = requestAnimationFrame(draw);
    }
    function track(event) {
      pointer = { x: event.clientX, y: event.clientY };
      wake();
    }
    function release() {
      pointer = null;
      wake();
    }
    function endTouch(event) { if (event.pointerType !== 'mouse') release(); }
    addEventListener('pointermove', track, { passive: true });
    addEventListener('scroll', wake, { passive: true });
    addEventListener('blur', release);
    addEventListener('pointerup', endTouch, { passive: true });
    addEventListener('pointercancel', release, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    form.addEventListener('pointerdown', event => {
      press = 1;
      track(event);
    }, { passive: true });
    new ResizeObserver(measure).observe(form);
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      form.removeAttribute('data-specular-ready');
      render = null;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      render = undefined;
      dirty = true;
      wake();
    });
    return enabled => {
      if (active === enabled) return;
      active = enabled;
      if (active) {
        measure();
        dirty = true;
        wake();
      } else {
        cancelAnimationFrame(nextFrame);
        nextFrame = lastTime = press = 0;
        level = profile.idleIntensity;
        spot = view.rest;
        form.removeAttribute('data-specular-ready');
      }
    };
  };
})();
