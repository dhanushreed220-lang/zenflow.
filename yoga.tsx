@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --sage-primary: #557f55;
  --sage-light: #a5c0a5;
  --cream: #faf3e7;
  --earth: #d4c4b5;
  --text-dark: #1a2e1a;
  --text-mid: #4a6a4a;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'DM Sans', sans-serif;
  background-color: #fdfaf5;
  color: #1a2e1a;
  overflow-x: hidden;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #f4f7f4;
}
::-webkit-scrollbar-thumb {
  background: #a5c0a5;
  border-radius: 3px;
}

/* Noise texture overlay */
.noise-bg::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9999;
  opacity: 0.3;
}

/* Orb background */
.orb {
  border-radius: 50%;
  filter: blur(80px);
  position: absolute;
  pointer-events: none;
}

/* Glass card */
.glass {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.glass-dark {
  background: rgba(26, 46, 26, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(85, 127, 85, 0.3);
}

/* Breathing circle animation */
@keyframes breatheCircle {
  0%, 100% { 
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(85, 127, 85, 0.4);
  }
  50% { 
    transform: scale(1.1);
    box-shadow: 0 0 0 30px rgba(85, 127, 85, 0);
  }
}

.breathe-circle {
  animation: breatheCircle 4s ease-in-out infinite;
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #557f55 0%, #a5c0a5 50%, #d4a054 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Shimmer button */
.btn-shimmer {
  background: linear-gradient(90deg, #557f55, #779d77, #557f55);
  background-size: 200% auto;
  transition: background-position 0.5s ease;
}
.btn-shimmer:hover {
  background-position: right center;
}

/* Card hover */
.card-hover {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(85, 127, 85, 0.15);
}

/* Pulse dot */
@keyframes pulseDot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}
.pulse-dot {
  animation: pulseDot 2s ease-in-out infinite;
}

/* Voice wave */
@keyframes voiceWave {
  0%, 100% { height: 8px; }
  50% { height: 28px; }
}
.voice-bar {
  animation: voiceWave 0.8s ease-in-out infinite;
}
.voice-bar:nth-child(2) { animation-delay: 0.1s; }
.voice-bar:nth-child(3) { animation-delay: 0.2s; }
.voice-bar:nth-child(4) { animation-delay: 0.3s; }
.voice-bar:nth-child(5) { animation-delay: 0.2s; }
.voice-bar:nth-child(6) { animation-delay: 0.1s; }
