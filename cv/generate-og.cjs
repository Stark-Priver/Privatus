const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const html = `<!DOCTYPE html>
<html>
<head>
<style>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0A0A0F;overflow:hidden;font-family:'Space Grotesk',sans-serif;position:relative}

/* Grid pattern */
body::before{content:'';position:absolute;inset:0;background-image:
  linear-gradient(rgba(0,245,255,0.03) 1px,transparent 1px),
  linear-gradient(90deg,rgba(0,245,255,0.03) 1px,transparent 1px);
background-size:40px 40px}

/* Gradient orbs */
.orb1{position:absolute;width:500px;height:500px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,245,255,0.12) 0%,transparent 70%);
  top:-100px;right:-50px}
.orb2{position:absolute;width:400px;height:400px;border-radius:50%;
  background:radial-gradient(circle,rgba(123,47,255,0.10) 0%,transparent 70%);
  bottom:-80px;left:-30px}

.container{position:relative;z-index:1;display:flex;flex-direction:column;
  justify-content:center;align-items:flex-start;height:100%;padding:60px 80px}

/* Accent bar */
.accent-bar{width:80px;height:4px;border-radius:2px;
  background:linear-gradient(90deg,#00F5FF,#7B2FFF);margin-bottom:28px}

.name{font-family:'Syne',sans-serif;font-weight:800;font-size:64px;
  background:linear-gradient(135deg,#FFFFFF 0%,rgba(255,255,255,0.85) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  line-height:1.1;margin-bottom:12px;letter-spacing:-1px}

.role{font-size:24px;font-weight:500;color:rgba(255,255,255,0.6);
  margin-bottom:32px;letter-spacing:0.5px}
.role span.cyan{color:#00F5FF}
.role span.violet{color:#7B2FFF}

.tags{display:flex;gap:12px;flex-wrap:wrap}
.tag{padding:8px 18px;border-radius:20px;font-family:'JetBrains Mono',monospace;
  font-size:13px;font-weight:400;letter-spacing:0.5px;
  border:1px solid rgba(0,245,255,0.2);color:rgba(255,255,255,0.7);
  background:rgba(0,245,255,0.04)}

/* Hexagonal logo */
.logo{position:absolute;right:80px;bottom:60px}
.logo svg{width:80px;height:80px;opacity:0.7}

/* URL */
.url{position:absolute;bottom:60px;left:80px;font-family:'JetBrains Mono',monospace;
  font-size:14px;color:rgba(255,255,255,0.3);letter-spacing:1px}
</style>
</head>
<body>
  <div class="orb1"></div>
  <div class="orb2"></div>
  <div class="container">
    <div class="accent-bar"></div>
    <div class="name">Privatus<br/>Cosmas</div>
    <div class="role"><span class="cyan">Full-Stack Mobile Developer</span> &amp; <span class="violet">Flutter Specialist</span></div>
    <div class="tags">
      <span class="tag">Flutter</span>
      <span class="tag">React Native</span>
      <span class="tag">Python</span>
      <span class="tag">Go</span>
      <span class="tag">Django</span>
      <span class="tag">FastAPI</span>
      <span class="tag">AI / ML</span>
    </div>
  </div>
  <div class="logo">
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="30,2 55,16 55,44 30,58 5,44 5,16" stroke="url(#fg)" stroke-width="2.5" fill="#0A0A0F"/>
      <polygon points="30,10 48,20 48,40 30,50 12,40 12,20" stroke="rgba(0,245,255,0.15)" stroke-width="1" fill="rgba(0,245,255,0.03)"/>
      <path d="M19 40V20h6c3.5 0 6 2 6 5.5S28.5 31 25 31h-6" stroke="#00F5FF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M41 24c-1.5-2-3.5-3-6-3-4.5 0-7 3.5-7 9s2.5 9 7 9c2.5 0 4.5-1 6-3" stroke="#7B2FFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <defs>
        <linearGradient id="fg" x1="0" y1="0" x2="60" y2="60">
          <stop offset="0%" stop-color="#00F5FF"/>
          <stop offset="100%" stop-color="#7B2FFF"/>
        </linearGradient>
      </defs>
    </svg>
  </div>
  <div class="url">stark-priver.github.io/Privatus</div>
</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.screenshot({
    path: path.join(__dirname, '..', 'public', 'og-image.png'),
    type: 'png',
    clip: { x: 0, y: 0, width: 1200, height: 630 }
  });
  await browser.close();
  console.log('✓ OG image generated → public/og-image.png');
})();
