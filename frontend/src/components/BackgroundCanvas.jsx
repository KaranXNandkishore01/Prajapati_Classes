import React, { useEffect, useRef } from 'react';

const BackgroundCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error("WebGL not supported");
      return;
    }

    const vsSource = `
        attribute vec4 aVertexPosition;
        attribute float aPointSize;
        void main() {
            gl_Position = aVertexPosition;
            gl_PointSize = aPointSize;
        }
    `;

    const fsSource = `
        precision mediump float;
        uniform vec4 uColor;
        void main() {
            float dist = distance(gl_PointCoord, vec2(0.5, 0.5));
            if (dist > 0.5) discard;
            gl_FragColor = uColor * (1.0 - dist * 2.0);
        }
    `;

    function createShader(gl, type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error(gl.getShaderInfoLog(shader));
            return null;
        }
        return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const numPoints = 150;
    const pointsData = new Float32Array(numPoints * 5); // x, y, vx, vy, size
    for(let i=0; i < numPoints; i++) {
        pointsData[i*5] = (Math.random() * 2) - 1;     // x
        pointsData[i*5 + 1] = (Math.random() * 2) - 1; // y
        pointsData[i*5 + 2] = (Math.random() - 0.5) * 0.001; // vx
        pointsData[i*5 + 3] = (Math.random() - 0.5) * 0.001; // vy
        pointsData[i*5 + 4] = Math.random() * 3.0 + 1.0;     // size
    }

    const buffer = gl.createBuffer();
    const sizeBuffer = gl.createBuffer();
    const positionLoc = gl.getAttribLocation(program, 'aVertexPosition');
    const sizeLoc = gl.getAttribLocation(program, 'aPointSize');
    const colorLoc = gl.getUniformLocation(program, 'uColor');

    let animationFrameId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
    }

    window.addEventListener('resize', resize);
    resize();

    function animate() {
        gl.clearColor(0.98, 0.98, 0.98, 1.0); 
        gl.clear(gl.COLOR_BUFFER_BIT);

        const currentPoints = new Float32Array(numPoints * 2);
        const currentSizes = new Float32Array(numPoints);

        for(let i=0; i < numPoints; i++) {
            pointsData[i*5] += pointsData[i*5 + 2];
            pointsData[i*5 + 1] += pointsData[i*5 + 3];

            if (pointsData[i*5] > 1) pointsData[i*5] = -1;
            if (pointsData[i*5] < -1) pointsData[i*5] = 1;
            if (pointsData[i*5 + 1] > 1) pointsData[i*5 + 1] = -1;
            if (pointsData[i*5 + 1] < -1) pointsData[i*5 + 1] = 1;

            currentPoints[i*2] = pointsData[i*5];
            currentPoints[i*2 + 1] = pointsData[i*5 + 1];
            currentSizes[i] = pointsData[i*5 + 4];
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, currentPoints, gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(positionLoc);
        
        gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, currentSizes, gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(sizeLoc, 1, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(sizeLoc);

        gl.uniform4f(colorLoc, 0.4, 0.5, 0.6, 0.1);
        gl.drawArrays(gl.POINTS, 0, numPoints);
        
        animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} id="canvas-container" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', opacity: 0.1 }}></canvas>;
};

export default BackgroundCanvas;
