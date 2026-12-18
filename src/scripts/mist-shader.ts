export class EmeraldMist {
  private gl: WebGL2RenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private animId = 0;
  private observer: IntersectionObserver | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private visible = true;
  private mouse = [0, 0];
  private targetMouse = [0, 0];
  private hover = 0;
  private uResLoc: WebGLUniformLocation | null = null;
  private uTimeLoc: WebGLUniformLocation | null = null;
  private uMouseLoc: WebGLUniformLocation | null = null;
  private uHoverLoc: WebGLUniformLocation | null = null;
  private reduced: boolean;
  private canvas: HTMLCanvasElement;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement, reduced: boolean) {
    this.canvas = canvas;
    this.reduced = reduced;

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power"
    });

    if (!gl) return;
    this.gl = gl;

    this.init();
    this.setupObservers();
  }

  get ok(): boolean {
    return this.gl !== null && !this.disposed;
  }

  private init(): void {
    const gl = this.gl!;

    // Vertex shader
    const vsSource = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

    // Fragment shader
    const fsSource = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;

out vec4 fragColor;

// Value noise function
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Warp function using low-frequency noise
vec2 warp(vec2 p, float t) {
  float n1 = noise(p * 0.8 + vec2(t * 0.12, t * 0.1));
  float n2 = noise(p * 0.8 + vec2(5.2, 1.3) + vec2(t * 0.08, -t * 0.11));
  return p + vec2(n1 - 0.5, n2 - 0.5) * 0.12;
}

// Gaussian pool falloff
float pool(vec2 p, vec2 center, float radius) {
  float d = length(p - center);
  return exp(-d * d / (radius * radius));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= uRes.x / uRes.y;
  
  float t = uTime * 0.14;
  p = warp(p, t);
  
  // Base ground color: richer botanical-emerald
  vec3 color = vec3(0.055, 0.095, 0.072);
  
  // 5 Gaussian pools drifting on slow Lissajous paths
  vec2 c1 = vec2(sin(t * 0.23) * 1.2, cos(t * 0.19) * 0.8);
  vec2 c2 = vec2(cos(t * 0.17) * 1.4, sin(t * 0.31) * 1.0);
  vec2 c3 = vec2(sin(t * 0.13 + 2.1) * 1.1, cos(t * 0.27 + 1.7) * 1.2);
  vec2 c4 = vec2(cos(t * 0.21 + 4.2) * 0.9, sin(t * 0.15 + 3.1) * 1.3);
  vec2 c5 = vec2(sin(t * 0.25 + 5.8) * 1.3, cos(t * 0.11 + 0.9) * 0.7);
  
  float w1 = pool(p, c1, 1.05);
  float w2 = pool(p, c2, 1.2);
  float w3 = pool(p, c3, 0.95);
  float w4 = pool(p, c4, 1.15);
  float w5 = pool(p, c5, 1.0);
  
  // Normalize weights
  float sum = w1 + w2 + w3 + w4 + w5 + 0.0001;
  
  // Blend pools by weight with richer botanical emerald/moss/Signal Green colors
  vec3 pool1 = vec3(0.03, 0.06, 0.045);
  vec3 pool2 = vec3(0.09, 0.24, 0.15);
  vec3 pool3 = vec3(0.15, 0.42, 0.23);
  vec3 pool4 = vec3(0.32, 0.78, 0.42);
  vec3 pool5 = vec3(0.20, 0.48, 0.28);
  
  color += (w1 / sum) * pool1;
  color += (w2 / sum) * pool2;
  color += (w3 / sum) * pool3;
  color += (w4 / sum) * pool4;
  color += (w5 / sum) * pool5;
  color += (w4 / sum) * pool4 * 0.75;
  
  // Ambient mix to keep soft emerald glow visibly alive
  color += vec3(0.02, 0.05, 0.03);
  
  // Pointer brings soft Signal Green light pool
  vec2 mp = (uMouse * 2.0 - 1.0);
  mp.x *= uRes.x / uRes.y;
  float pm = exp(-dot(p - mp, p - mp) / 0.06) * uHover * 0.24;
  color += vec3(0.28, 0.68, 0.36) * pm;
  
  // Gentler vignette settling into dark botanical ink
  float vign = smoothstep(0.0, 1.0, 1.0 - length(p * 0.36));
  color *= vign * 0.50 + 0.50;
  
  // Subtle 1-bit dither to prevent banding
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color += vec3((dither - 0.5) / 255.0);
  
  fragColor = vec4(color, 1.0);
}`;

    // Compile shaders
    const vs = this.compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = this.compileShader(gl.FRAGMENT_SHADER, fsSource);
    
    if (!vs || !fs) {
      this.gl = null;
      return;
    }

    // Create program
    const program = gl.createProgram();
    if (!program) {
      this.gl = null;
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      this.gl = null;
      return;
    }

    this.program = program;

    // Create VAO with fullscreen triangle
    const vao = gl.createVertexArray();
    if (!vao) {
      gl.deleteProgram(program);
      this.gl = null;
      return;
    }

    this.vao = vao;
    gl.bindVertexArray(vao);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.bindVertexArray(null);
    // Cache uniform locations once
    this.uResLoc = gl.getUniformLocation(program, "uRes");
    this.uTimeLoc = gl.getUniformLocation(program, "uTime");
    this.uMouseLoc = gl.getUniformLocation(program, "uMouse");
    this.uHoverLoc = gl.getUniformLocation(program, "uHover");
    // Render one static frame at init when reduced motion is set
    if (this.reduced) {
      this.renderStatic();
    }
    // Start rendering
    this.resize();
    if (!this.reduced) {
      this.start();
    }
  }

  private compileShader(type: number, source: string): WebGLShader | null {
    const gl = this.gl!;
    const shader = gl.createShader(type);
    if (!shader) return null;

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("Shader compile error:", gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }

    return shader;
  }

  private setupObservers(): void {
    const gl = this.gl;
    if (!gl) return;

    // IntersectionObserver: pause when offscreen
    this.observer = new IntersectionObserver(
      (entries) => {
        this.visible = entries[0].isIntersecting;
        if (this.visible && !this.reduced) {
          this.start();
        }
      },
      { threshold: 0.01 }
    );
    this.observer.observe(this.canvas);

    // ResizeObserver: update canvas resolution
    this.resizeObserver = new ResizeObserver(() => {
      this.resize();
    });
    this.resizeObserver.observe(this.canvas);
  }

  private resize(): void {
    if (!this.ok || !this.gl) return;

    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
      this.gl.viewport(0, 0, width, height);

      if (this.reduced) {
        this.renderStatic();
      }
    }
  }

  private start(): void {
    if (this.animId || this.reduced || !this.ok) return;

    const render = () => {
      if (!this.visible || !this.ok || this.disposed) {
        this.animId = 0;
        return;
      }

      this.renderFrame();
      this.animId = requestAnimationFrame(render);
    };

    this.animId = requestAnimationFrame(render);
  }

  private renderFrame(): void {
    if (!this.gl || !this.program || this.canvas.width < 1 || this.canvas.height < 1) return;

    const gl = this.gl;
    const program = this.program;

    // Smoothly interpolate mouse and hover
    const lerp = 0.08;
    this.mouse[0] += (this.targetMouse[0] - this.mouse[0]) * lerp;
    this.mouse[1] += (this.targetMouse[1] - this.mouse[1]) * lerp;
    this.hover += (this.targetHover - this.hover) * lerp;

    gl.useProgram(program);

    gl.uniform2f(this.uResLoc, this.canvas.width, this.canvas.height);
    const time = this.reduced ? 14.5 : performance.now() / 1000;
    gl.uniform1f(this.uTimeLoc, time);
    gl.uniform2f(this.uMouseLoc, this.mouse[0], this.mouse[1]);
    gl.uniform1f(this.uHoverLoc, this.hover);

    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  private renderStatic(): void {
    if (!this.ok || !this.visible) return;
    this.renderFrame();
  }

  setPointer(clientX: number, clientY: number, inside: boolean): void {
    const rect = this.canvas.getBoundingClientRect();
    this.targetMouse[0] = (clientX - rect.left) / Math.max(1, rect.width);
    this.targetMouse[1] = 1 - (clientY - rect.top) / Math.max(1, rect.height);
    this.targetHover = inside ? 1 : 0;

    if (this.reduced) {
      // Update directly for static render
      this.mouse[0] = this.targetMouse[0];
      this.mouse[1] = this.targetMouse[1];
      this.hover = this.targetHover;
      this.renderStatic();
    }
  }

  dispose(): void {
    this.disposed = true;

    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = 0;
    }

    this.observer?.disconnect();
    this.resizeObserver?.disconnect();

    if (this.gl && this.program) {
      this.gl.deleteProgram(this.program);
    }

    if (this.gl && this.vao) {
      this.gl.deleteVertexArray(this.vao);
    }

    this.gl = null;
    this.program = null;
    this.vao = null;
  }
}