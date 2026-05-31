# RealTimeFractalGenerator

A real-time interactive fractal renderer running in the browser, built with JavaScript and WebGL (GLSL shaders). Explore the Mandelbrot set and other fractals with smooth pan and zoom.

## Features

- GPU-accelerated rendering via GLSL fragment shaders
- Real-time pan and zoom
- High iteration depth for fine fractal detail

## Requirements

- Node.js 16+
- npm

## Installation

```bash
git clone https://github.com/chrisguzun/RealTimeFractalGenerator.git
cd RealTimeFractalGenerator
npm install
```

## Usage

```bash
npm run dev
```

Then open the URL shown in your terminal (typically `http://localhost:5173`) in a browser.

### Controls

| Input | Action |
|---|---|
| Click + drag | Pan |
| Scroll wheel | Zoom in / out |
