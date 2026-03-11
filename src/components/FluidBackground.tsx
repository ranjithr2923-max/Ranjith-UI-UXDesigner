import { useEffect, useRef } from "react";

const vertexShader = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_prevMouse;
  uniform float u_mouseSpeed;

  #define NUM_RIPPLES 8

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec2 mouse = u_mouse / u_resolution;
    vec2 prevMouse = u_prevMouse / u_resolution;
    
    float dist = length(uv - mouse);
    float ripple = 0.0;
    
    // Primary ripple from current mouse
    ripple += sin(dist * 40.0 - u_time * 3.0) * exp(-dist * 8.0) * u_mouseSpeed * 0.015;
    
    // Trail ripple from previous mouse
    float dist2 = length(uv - prevMouse);
    ripple += sin(dist2 * 30.0 - u_time * 2.5) * exp(-dist2 * 10.0) * u_mouseSpeed * 0.008;
    
    // Subtle ambient waves
    ripple += sin(uv.x * 6.0 + u_time * 0.4) * sin(uv.y * 6.0 + u_time * 0.3) * 0.003;
    
    // Use the background color from CSS (warm off-white: hsl(45, 30%, 96%))
    vec3 bgColor = vec3(0.965, 0.957, 0.937);
    
    // Distort with subtle green/blue tints matching the brutal theme
    vec3 greenTint = vec3(0.498, 0.878, 0.0); // brutal-green
    vec3 blueTint = vec3(0.165, 0.388, 1.0);  // brutal-blue
    
    vec3 color = bgColor;
    color += greenTint * ripple * 0.4;
    color += blueTint * ripple * -0.2;
    
    // Very subtle alpha so it blends with background
    float alpha = abs(ripple) * 12.0;
    alpha = clamp(alpha, 0.0, 0.18);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

const FluidBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, px: 0, py: 0, speed: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false })!;
    if (!gl) return;

    const vs = createShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uPrevMouse = gl.getUniformLocation(program, "u_prevMouse");
    const uSpeed = gl.getUniformLocation(program, "u_mouseSpeed");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const m = mouseRef.current;
      m.px = m.x;
      m.py = m.y;
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      m.x = e.clientX * dpr;
      m.y = (window.innerHeight - e.clientY) * dpr;
      m.speed = Math.min(Math.hypot(m.x - m.px, m.y - m.py), 150);
    };
    window.addEventListener("mousemove", onMove);

    const start = performance.now();
    const render = () => {
      const m = mouseRef.current;
      // Decay speed
      m.speed *= 0.95;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - start) * 0.001);
      gl.uniform2f(uMouse, m.x, m.y);
      gl.uniform2f(uPrevMouse, m.px, m.py);
      gl.uniform1f(uSpeed, m.speed);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default FluidBackground;
