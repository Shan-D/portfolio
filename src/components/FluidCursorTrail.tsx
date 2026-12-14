import { useEffect, useRef, useState } from "react";

const SIM_RESOLUTION = 128;
const DYE_RESOLUTION = 512;
const DENSITY_DISSIPATION = 0.965;
const VELOCITY_DISSIPATION = 0.98;
const PRESSURE_DISSIPATION = 0.8;
const PRESSURE_ITERATIONS = 16;
const CURL = 18;
const SPLAT_RADIUS = 0.22;
const SPLAT_FORCE = 4200;
const IDLE_PAUSE_MS = 2500;

// Restrained Cool Ice-Platinum / Liquid Silver palette (#DCE4EE, #EFF4FA, #8E9BAE)
const PLATINUM_COLORS = [
  [0.863, 0.894, 0.933], // #DCE4EE
  [0.937, 0.957, 0.98], // #EFF4FA
  [0.557, 0.608, 0.682], // #8E9BAE
] as const;

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap: () => void;
}

interface GLContextInfo {
  gl: WebGLRenderingContext | WebGL2RenderingContext;
  isWebGL2: boolean;
  halfFloatTexType: number;
  rgbaFormat: { internalFormat: number; format: number };
  rgFormat: { internalFormat: number; format: number };
  rFormat: { internalFormat: number; format: number };
  supportLinearFiltering: boolean;
}

function getWebGLContext(canvas: HTMLCanvasElement): GLContextInfo | null {
  const params: WebGLContextAttributes = {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  };

  let gl: WebGLRenderingContext | WebGL2RenderingContext | null =
    canvas.getContext("webgl2", params) as WebGL2RenderingContext | null;
  const isWebGL2 = Boolean(gl);

  if (!gl) {
    gl =
      (canvas.getContext("webgl", params) as WebGLRenderingContext | null) ||
      (canvas.getContext(
        "experimental-webgl",
        params
      ) as WebGLRenderingContext | null);
  }
  if (!gl) return null;

  let halfFloatTexType: number;
  let supportLinearFiltering = false;

  if (isWebGL2) {
    const gl2 = gl as WebGL2RenderingContext;
    const colorBufferFloat = gl2.getExtension("EXT_color_buffer_float");
    if (!colorBufferFloat) return null;
    supportLinearFiltering = Boolean(gl2.getExtension("OES_texture_float_linear"));
    halfFloatTexType = gl2.HALF_FLOAT;

    const rgbaFormat = { internalFormat: gl2.RGBA16F, format: gl2.RGBA };
    const rgFormat = { internalFormat: gl2.RG16F, format: gl2.RG };
    const rFormat = { internalFormat: gl2.R16F, format: gl2.RED };

    return {
      gl,
      isWebGL2,
      halfFloatTexType,
      rgbaFormat,
      rgFormat,
      rFormat,
      supportLinearFiltering,
    };
  }

  const halfFloat = gl.getExtension("OES_texture_half_float");
  if (!halfFloat) return null;
  supportLinearFiltering = Boolean(gl.getExtension("OES_texture_half_float_linear"));
  halfFloatTexType = halfFloat.HALF_FLOAT_OES;

  const fallbackFormat = { internalFormat: gl.RGBA, format: gl.RGBA };
  return {
    gl,
    isWebGL2: false,
    halfFloatTexType,
    rgbaFormat: fallbackFormat,
    rgFormat: fallbackFormat,
    rFormat: fallbackFormat,
    supportLinearFiltering,
  };
}

function compileShader(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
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

class FluidProgram {
  readonly program: WebGLProgram;
  readonly uniforms: Record<string, WebGLUniformLocation | null> = {};
  private readonly gl: WebGLRenderingContext | WebGL2RenderingContext;

  constructor(
    gl: WebGLRenderingContext | WebGL2RenderingContext,
    vertexShader: WebGLShader,
    fragmentSource: string
  ) {
    this.gl = gl;
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!program || !fragmentShader) {
      if (fragmentShader) gl.deleteShader(fragmentShader);
      if (program) gl.deleteProgram(program);
      throw new Error("Shader compilation failed");
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      throw new Error("Program link failed");
    }

    this.program = program;
    const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < uniformCount; i++) {
      const info = gl.getActiveUniform(program, i);
      if (info) {
        this.uniforms[info.name] = gl.getUniformLocation(program, info.name);
      }
    }
  }

  bind(): void {
    this.gl.useProgram(this.program);
  }

  set1i(name: string, value: number): void {
    this.gl.uniform1i(this.uniforms[name] ?? null, value);
  }

  set1f(name: string, value: number): void {
    this.gl.uniform1f(this.uniforms[name] ?? null, value);
  }

  set2f(name: string, x: number, y: number): void {
    this.gl.uniform2f(this.uniforms[name] ?? null, x, y);
  }

  set3f(name: string, x: number, y: number, z: number): void {
    this.gl.uniform3f(this.uniforms[name] ?? null, x, y, z);
  }

  dispose(): void {
    this.gl.deleteProgram(this.program);
  }
}

const BASE_VERTEX_SHADER = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const CLEAR_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const DISPLAY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTexture;

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float lum = max(c.r, max(c.g, c.b));
    float alpha = clamp(lum, 0.0, 0.18);
    gl_FragColor = vec4(c, alpha);
  }
`;

const SPLAT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;

  void main () {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = dissipation * texture2D(uSource, coord);
    gl_FragColor = result;
  }
`;

const DIVERGENCE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 vel = texture2D(uVelocity, vUv).xy;
    gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
  }
`;

const PRESSURE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

function checkFluidEligibility(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return (
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  );
}

export function FluidCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState<boolean>(() => checkFluidEligibility());

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => {
      setEnabled(pointerQuery.matches && motionQuery.matches);
    };

    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctxInfo = getWebGLContext(canvas);
    if (!ctxInfo) return;

    const { gl, halfFloatTexType, rgbaFormat, rgFormat, rFormat, supportLinearFiltering } =
      ctxInfo;

    const baseVertexShader = compileShader(gl, gl.VERTEX_SHADER, BASE_VERTEX_SHADER);
    if (!baseVertexShader) return;

    const createdTextures: WebGLTexture[] = [];
    const createdFbos: WebGLFramebuffer[] = [];
    const programs: FluidProgram[] = [];
    let vertexBuffer: WebGLBuffer | null = null;
    let indexBuffer: WebGLBuffer | null = null;
    let rafId = 0;
    let contextLost = false;
    let disposed = false;

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      for (const prog of programs) prog.dispose();
      gl.deleteShader(baseVertexShader);
      for (const tex of createdTextures) gl.deleteTexture(tex);
      for (const fbo of createdFbos) gl.deleteFramebuffer(fbo);
      if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
      if (indexBuffer) gl.deleteBuffer(indexBuffer);
    };

    let clearProgram: FluidProgram;
    let displayProgram: FluidProgram;
    let splatProgram: FluidProgram;
    let advectionProgram: FluidProgram;
    let divergenceProgram: FluidProgram;
    let curlProgram: FluidProgram;
    let vorticityProgram: FluidProgram;
    let pressureProgram: FluidProgram;
    let gradientSubtractProgram: FluidProgram;

    try {
      clearProgram = new FluidProgram(gl, baseVertexShader, CLEAR_SHADER);
      displayProgram = new FluidProgram(gl, baseVertexShader, DISPLAY_SHADER);
      splatProgram = new FluidProgram(gl, baseVertexShader, SPLAT_SHADER);
      advectionProgram = new FluidProgram(gl, baseVertexShader, ADVECTION_SHADER);
      divergenceProgram = new FluidProgram(gl, baseVertexShader, DIVERGENCE_SHADER);
      curlProgram = new FluidProgram(gl, baseVertexShader, CURL_SHADER);
      vorticityProgram = new FluidProgram(gl, baseVertexShader, VORTICITY_SHADER);
      pressureProgram = new FluidProgram(gl, baseVertexShader, PRESSURE_SHADER);
      gradientSubtractProgram = new FluidProgram(
        gl,
        baseVertexShader,
        GRADIENT_SUBTRACT_SHADER
      );
      programs.push(
        clearProgram,
        displayProgram,
        splatProgram,
        advectionProgram,
        divergenceProgram,
        curlProgram,
        vorticityProgram,
        pressureProgram,
        gradientSubtractProgram
      );
    } catch {
      cleanup();
      return;
    }

    vertexBuffer = gl.createBuffer();
    indexBuffer = gl.createBuffer();
    if (!vertexBuffer || !indexBuffer) {
      cleanup();
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    );
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      gl.STATIC_DRAW
    );
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const blit = (destination: WebGLFramebuffer | null, w: number, h: number) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, destination);
      gl.viewport(0, 0, w, h);
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const createFBO = (
      w: number,
      h: number,
      internalFormat: number,
      format: number,
      param: number
    ): FBO | null => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (!texture || !fbo) return null;

      createdTextures.push(texture);
      createdFbos.push(fbo);

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        internalFormat,
        w,
        h,
        0,
        format,
        halfFloatTexType,
        null
      );

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );

      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        return null;
      }

      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (
      w: number,
      h: number,
      internalFormat: number,
      format: number,
      param: number
    ): DoubleFBO | null => {
      let fbo1 = createFBO(w, h, internalFormat, format, param);
      let fbo2 = createFBO(w, h, internalFormat, format, param);
      if (!fbo1 || !fbo2) return null;

      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1!;
        },
        set read(value: FBO) {
          fbo1 = value;
        },
        get write() {
          return fbo2!;
        },
        set write(value: FBO) {
          fbo2 = value;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    };

    const getResolution = (resolution: number) => {
      let aspectRatio = gl.drawingBufferWidth / Math.max(gl.drawingBufferHeight, 1);
      if (aspectRatio < 1) aspectRatio = 1 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return gl.drawingBufferWidth > gl.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max };
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    resizeCanvas();

    const filtering = supportLinearFiltering ? gl.LINEAR : gl.NEAREST;
    const simRes = getResolution(SIM_RESOLUTION);
    const dyeRes = getResolution(DYE_RESOLUTION);

    const dye = createDoubleFBO(
      dyeRes.width,
      dyeRes.height,
      rgbaFormat.internalFormat,
      rgbaFormat.format,
      filtering
    );
    const velocity = createDoubleFBO(
      simRes.width,
      simRes.height,
      rgFormat.internalFormat,
      rgFormat.format,
      filtering
    );
    const divergence = createFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      gl.NEAREST
    );
    const curl = createFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      gl.NEAREST
    );
    const pressure = createDoubleFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      gl.NEAREST
    );

    if (!dye || !velocity || !divergence || !curl || !pressure) {
      cleanup();
      return;
    }

    let lastTime = performance.now();
    let lastActivityTime = lastTime;
    let colorIndex = 0;
    let prevX = -1;
    let prevY = -1;

    const splat = (x: number, y: number, dx: number, dy: number) => {
      const aspectRatio = canvas.width / Math.max(canvas.height, 1);
      const radius = SPLAT_RADIUS / 100;

      splatProgram.bind();
      splatProgram.set1i("uTarget", velocity.read.attach(0));
      splatProgram.set1f("aspectRatio", aspectRatio);
      splatProgram.set2f("point", x, y);
      splatProgram.set3f("color", dx, dy, 0);
      splatProgram.set1f("radius", radius);
      blit(velocity.write.fbo, velocity.width, velocity.height);
      velocity.swap();

      const palette = PLATINUM_COLORS[colorIndex % PLATINUM_COLORS.length] ?? PLATINUM_COLORS[0];
      colorIndex += 1;
      const intensity = 0.14;

      splatProgram.set1i("uTarget", dye.read.attach(0));
      splatProgram.set3f(
        "color",
        palette[0] * intensity,
        palette[1] * intensity,
        palette[2] * intensity
      );
      blit(dye.write.fbo, dye.width, dye.height);
      dye.swap();
    };

    const step = (dt: number) => {
      gl.disable(gl.BLEND);

      curlProgram.bind();
      curlProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      curlProgram.set1i("uVelocity", velocity.read.attach(0));
      blit(curl.fbo, curl.width, curl.height);

      vorticityProgram.bind();
      vorticityProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      vorticityProgram.set1i("uVelocity", velocity.read.attach(0));
      vorticityProgram.set1i("uCurl", curl.attach(1));
      vorticityProgram.set1f("curl", CURL);
      vorticityProgram.set1f("dt", dt);
      blit(velocity.write.fbo, velocity.width, velocity.height);
      velocity.swap();

      divergenceProgram.bind();
      divergenceProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      divergenceProgram.set1i("uVelocity", velocity.read.attach(0));
      blit(divergence.fbo, divergence.width, divergence.height);

      clearProgram.bind();
      clearProgram.set1i("uTexture", pressure.read.attach(0));
      clearProgram.set1f("value", PRESSURE_DISSIPATION);
      blit(pressure.write.fbo, pressure.width, pressure.height);
      pressure.swap();

      pressureProgram.bind();
      pressureProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      pressureProgram.set1i("uDivergence", divergence.attach(0));
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        pressureProgram.set1i("uPressure", pressure.read.attach(1));
        blit(pressure.write.fbo, pressure.width, pressure.height);
        pressure.swap();
      }

      gradientSubtractProgram.bind();
      gradientSubtractProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      gradientSubtractProgram.set1i("uPressure", pressure.read.attach(0));
      gradientSubtractProgram.set1i("uVelocity", velocity.read.attach(1));
      blit(velocity.write.fbo, velocity.width, velocity.height);
      velocity.swap();

      advectionProgram.bind();
      advectionProgram.set2f("texelSize", velocity.texelSizeX, velocity.texelSizeY);
      const velocityId = velocity.read.attach(0);
      advectionProgram.set1i("uVelocity", velocityId);
      advectionProgram.set1i("uSource", velocityId);
      advectionProgram.set1f("dt", dt);
      advectionProgram.set1f("dissipation", VELOCITY_DISSIPATION);
      blit(velocity.write.fbo, velocity.width, velocity.height);
      velocity.swap();

      advectionProgram.set1i("uVelocity", velocity.read.attach(0));
      advectionProgram.set1i("uSource", dye.read.attach(1));
      advectionProgram.set1f("dissipation", DENSITY_DISSIPATION);
      blit(dye.write.fbo, dye.width, dye.height);
      dye.swap();
    };

    const render = () => {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      displayProgram.bind();
      displayProgram.set1i("uTexture", dye.read.attach(0));
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const loop = (now: number) => {
      if (disposed || contextLost) {
        rafId = 0;
        return;
      }
      if (document.visibilityState === "hidden") {
        rafId = 0;
        return;
      }
      if (now - lastActivityTime > IDLE_PAUSE_MS) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.01667);
      lastTime = now;
      step(dt);
      render();
      rafId = window.requestAnimationFrame(loop);
    };

    const scheduleLoop = () => {
      if (disposed || contextLost || document.visibilityState === "hidden") return;
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const x = event.clientX / Math.max(window.innerWidth, 1);
      const y = 1 - event.clientY / Math.max(window.innerHeight, 1);

      if (prevX < 0 || prevY < 0) {
        prevX = x;
        prevY = y;
        return;
      }

      const dx = (x - prevX) * SPLAT_FORCE;
      const dy = (y - prevY) * SPLAT_FORCE;
      prevX = x;
      prevY = y;

      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return;

      lastActivityTime = performance.now();
      splat(x, y, dx, dy);
      scheduleLoop();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (performance.now() - lastActivityTime <= IDLE_PAUSE_MS) {
        scheduleLoop();
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleContextRestored = () => {
      contextLost = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      cleanup();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-fluid-cursor-trail
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
