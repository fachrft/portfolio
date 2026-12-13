"use client";

import { useEffect, useRef, useState } from "react";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uImgAspect;
uniform float uFill;
uniform vec2 uMouse;
uniform float uHover;
uniform float uTime;
varying vec2 vUv;

vec4 tex(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(uTex, uv);
}

void main() {
  float aspect = uRes.x / uRes.y;
  float bh = uFill;
  float bw = uFill * uImgAspect / aspect;
  vec2 uv = vec2((vUv.x - (1.0 - bw) * 0.5) / bw, vUv.y / bh);

  vec2 d = vUv - uMouse;
  d.x *= aspect;
  float dist = length(d);
  vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
  float wave = sin(dist * 38.0 - uTime * 5.0) * exp(-dist * 4.5) * 0.02 * uHover;
  vec2 off = vec2(dir.x / bw, dir.y / bh) * wave;
  float split = 0.008 * uHover * exp(-dist * 3.0);

  vec4 r = tex(uv + off + vec2(split, 0.0));
  vec4 g = tex(uv + off);
  vec4 b = tex(uv + off - vec2(split, 0.0));
  vec3 col = vec3(r.r, g.g, b.b);
  float a = g.a;
  float grey = dot(col, vec3(0.299, 0.587, 0.114)) * 1.05;
  col = mix(vec3(grey), col, uHover);
  gl_FragColor = vec4(col * a, a);
}`;

type Props = { src: string; alt: string; fill?: number };

/**
 * Draws a transparent cut-out photo in WebGL: greyscale at rest, and on hover
 * a ripple with a slight RGB split that fades into full colour.
 * Falls back to a plain greyscale <img> when WebGL is unavailable.
 */
export default function PhotoShader({ src, alt, fill = 0.96 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = wrap.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: true });
    if (!canvas || !box || !gl) return;

    const compile = (type: number, code: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, code);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes");
    const uImgAspect = u("uImgAspect");
    const uMouse = u("uMouse");
    const uHover = u("uHover");
    const uTime = u("uTime");
    gl.uniform1f(u("uFill"), fill);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const state = { hover: 0, target: 0, mx: 0.5, my: 0.5, visible: true, loaded: false };
    let raf = 0;
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.clientWidth * dpr);
      canvas.height = Math.round(box.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const render = () => {
      state.hover += (state.target - state.hover) * 0.07;
      gl.uniform1f(uHover, state.hover);
      gl.uniform2f(uMouse, state.mx, state.my);
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const busy = state.target > 0 || state.hover > 0.002;
      raf = state.visible && busy ? requestAnimationFrame(render) : 0;
    };
    const kick = () => {
      if (!raf && state.loaded) raf = requestAnimationFrame(render);
    };

    const img = new Image();
    img.onload = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform1f(uImgAspect, img.naturalWidth / img.naturalHeight);
      state.loaded = true;
      resize();
      render();
      setReady(true);
    };
    img.src = src;

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      state.mx = (e.clientX - r.left) / r.width;
      state.my = 1 - (e.clientY - r.top) / r.height;
      state.target = 1;
      kick();
    };
    const onLeave = () => {
      state.target = 0;
      kick();
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (state.loaded) render();
    });
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      state.visible = e.isIntersecting;
      if (state.visible) kick();
    });
    io.observe(box);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, [src, fill]);

  return (
    <div ref={wrap} className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`absolute bottom-0 left-1/2 w-auto -translate-x-1/2 grayscale transition-opacity duration-300 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
        style={{ height: `${fill * 100}%` }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
