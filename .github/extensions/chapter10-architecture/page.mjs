export function createArchitecturePage() {
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chapter10 - Architektur</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0b1020;
      --panel: #121a2e;
      --panel-2: #17233d;
      --text: #edf4ff;
      --muted: #aab6cf;
      --route: #69d6a7;
      --view: #73a7ff;
      --controller: #b78cff;
      --model: #ffb86b;
      --middleware: #ff7a90;
      --line: #8392b2;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: radial-gradient(circle at top, #18264a 0, var(--bg) 45%);
      color: var(--text);
      font: 14px/1.45 system-ui, -apple-system, sans-serif;
    }
    main { max-width: 1500px; margin: 0 auto; padding: 28px; }
    header { display:flex; justify-content:space-between; align-items:end; gap:20px; margin-bottom:18px; }
    h1 { margin:0; font-size:28px; letter-spacing:-.02em; }
    .subtitle { color:var(--muted); margin-top:4px; }
    button {
      border:1px solid #53658a; background:#1b2948; color:var(--text);
      border-radius:8px; padding:9px 12px; cursor:pointer;
    }
    button:hover { background:#25385f; }
    button:focus-visible { outline:3px solid #fff; outline-offset:2px; }
    .canvas {
      position: relative;
      min-height: 760px;
      background:
        linear-gradient(rgba(131,146,178,.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(131,146,178,.07) 1px, transparent 1px),
        var(--panel);
      background-size: 24px 24px;
      border:1px solid #263451;
      border-radius:14px;
      overflow:hidden;
      padding:24px;
    }
    .topbar { display:flex; gap:12px; align-items:center; margin-bottom:20px; }
    .node {
      border:1px solid #425170;
      background:var(--panel-2);
      border-radius:10px;
      padding:12px 14px;
      box-shadow:0 8px 24px rgba(0,0,0,.18);
    }
    .browser { width:250px; }
    .browser strong, .lane-title { display:block; margin-bottom:8px; }
    .arrow-right { color:var(--line); font-size:23px; }
    .mvc-grid {
      display:grid;
      grid-template-columns: 1fr 1.15fr 1fr;
      gap:22px;
      align-items:start;
    }
    .lane {
      min-height:410px;
      border-top:3px solid;
      padding:14px;
      background:rgba(12,18,34,.72);
    }
    .lane.view { border-color:var(--view); }
    .lane.controller { border-color:var(--controller); }
    .lane.model { border-color:var(--model); }
    .lane-title { font-size:16px; }
    .lane.view .lane-title { color:var(--view); }
    .lane.controller .lane-title { color:var(--controller); }
    .lane.model .lane-title { color:var(--model); }
    .card {
      margin:8px 0;
      border:1px solid #3a4968;
      background:#11182a;
      border-radius:8px;
      padding:10px 11px;
    }
    .card code { color:#dfe7f8; font-size:12.5px; }
    .small { color:var(--muted); font-size:12px; }
    .routes { margin-top:18px; }
    .route {
      display:grid;
      grid-template-columns:64px 150px 1fr;
      gap:8px;
      align-items:center;
      padding:7px 0;
      border-top:1px solid rgba(131,146,178,.16);
    }
    .method {
      text-align:center; border-radius:5px; font-weight:800;
      padding:4px 6px; color:#06150e; background:var(--route);
    }
    .method.post { background:#8bc4ff; color:#08121f; }
    .route-path { font-family:ui-monospace, monospace; color:#eaf2ff; }
    .middleware {
      border:1px solid var(--middleware);
      border-left-width:5px;
      background:#251725;
      color:#ffdbe2;
      margin:8px 0;
      border-radius:8px;
      padding:9px;
    }
    .database {
      margin:18px auto 0;
      max-width:520px;
      text-align:center;
      border:1px solid #d89b54;
      background:#2a2118;
      border-radius:12px;
      padding:13px;
    }
    .database strong { color:#ffc27a; }
    .legend { display:flex; gap:16px; flex-wrap:wrap; color:var(--muted); margin-top:14px; }
    .dot { display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:5px; }
    @media (max-width: 900px) {
      .mvc-grid { grid-template-columns:1fr; }
      .lane { min-height:auto; }
      .route { grid-template-columns:58px 1fr; }
      .route span:last-child { grid-column:2; }
    }
  </style>
</head>
<body>
  <main>
    <header>
      <div>
        <h1>Chapter10 - MVC &amp; Routing</h1>
        <div class="subtitle">Express-Anwendung mit EJS, Mongoose und MongoDB</div>
      </div>
      <button id="download" type="button" aria-label="Architekturdiagramm als SVG herunterladen">SVG herunterladen</button>
    </header>

    <section id="diagram" class="canvas" aria-label="Architekturdiagramm der Chapter10-Applikation">
      <div class="topbar">
        <div class="node browser">
          <strong>Client / Browser</strong>
          <span class="small">HTTP-Request &amp; HTML-Response</span>
        </div>
        <span class="arrow-right" aria-hidden="true">→</span>
        <div class="node">
          <strong>Express Application</strong>
          <code>chapter10/index.js</code>
        </div>
      </div>

      <div class="mvc-grid">
        <section class="lane view" aria-label="View">
          <span class="lane-title">V - View</span>
          <div class="card"><code>views/index.ejs</code><br><span class="small">Blog-Liste</span></div>
          <div class="card"><code>views/post.ejs</code><br><span class="small">Einzelbeitrag</span></div>
          <div class="card"><code>views/create.ejs</code><br><span class="small">Post erstellen</span></div>
          <div class="card"><code>views/register.ejs</code><br><span class="small">Registrierung</span></div>
          <div class="card"><code>views/login.ejs</code><br><span class="small">Login</span></div>
          <div class="card"><code>views/layouts/*.ejs</code><br><span class="small">Header, Navbar, Footer, Scripts</span></div>
          <div class="card"><code>public/</code><br><span class="small">CSS, Bilder, Uploads</span></div>
        </section>

        <section class="lane controller" aria-label="Controller">
          <span class="lane-title">C - Controller</span>
          <div class="card"><code>home.index</code><br><span class="small">find({}) → views/index</span></div>
          <div class="card"><code>getPost.show</code><br><span class="small">findById(id) → views/post</span></div>
          <div class="card"><code>newPostController.show</code><br><span class="small">→ views/create</span></div>
          <div class="card"><code>storePost.store</code><br><span class="small">Bild speichern → BlogPost.create → redirect /</span></div>
          <div class="card"><code>newUserController.show</code><br><span class="small">→ views/register</span></div>
          <div class="card"><code>storeUser.store</code><br><span class="small">bcrypt.hash → User.create → redirect /</span></div>
          <div class="card"><code>loginController.show</code><br><span class="small">→ views/login</span></div>
          <div class="card"><code>loginUser.login</code><br><span class="small">findOne → bcrypt.compare → redirect / oder Login-Fehler</span></div>
        </section>

        <section class="lane model" aria-label="Model">
          <span class="lane-title">M - Model</span>
          <div class="card"><code>models/BlogPost.js</code><br><span class="small">title, content, username, datePosted, image</span></div>
          <div class="card"><code>models/Users.js</code><br><span class="small">username, password</span></div>
          <div class="middleware"><code>middleware/validateMiddleware</code><br><span class="small">prüft title und body; ungültig → /posts/new</span></div>
        </section>
      </div>

      <section class="routes" aria-label="Aktuelle Express-Routen">
        <strong>Aktuelles Routing</strong>
        <div class="route"><span class="method">GET</span><span class="route-path">/</span><span><code>homeController.index</code></span></div>
        <div class="route"><span class="method">GET</span><span class="route-path">/post/:id</span><span><code>getPostController.show</code></span></div>
        <div class="route"><span class="method">GET</span><span class="route-path">/posts/new</span><span><code>newPostController.show</code></span></div>
        <div class="route"><span class="method post">POST</span><span class="route-path">/posts/store</span><span><code>validateMiddleware → storePostController.store</code></span></div>
        <div class="route"><span class="method">GET</span><span class="route-path">/auth/register</span><span><code>newUserController.show</code></span></div>
        <div class="route"><span class="method">GET</span><span class="route-path">/auth/login</span><span><code>loginController.show</code></span></div>
        <div class="route"><span class="method post">POST</span><span class="route-path">/users/register</span><span><code>storeUserController.store</code></span></div>
        <div class="route"><span class="method post">POST</span><span class="route-path">/users/login</span><span><code>loginUserController.login</code></span></div>
      </section>

      <div class="database">
        <strong>MongoDB</strong>
        <code>mongodb://127.0.0.1:27017/my_database</code>
        <div class="small">Mongoose Collection-Zugriff über BlogPost und User</div>
      </div>

      <div class="legend" aria-label="Legende">
        <span><i class="dot" style="background:var(--view)"></i>View</span>
        <span><i class="dot" style="background:var(--controller)"></i>Controller</span>
        <span><i class="dot" style="background:var(--model)"></i>Model</span>
        <span><i class="dot" style="background:var(--middleware)"></i>Middleware</span>
      </div>
    </section>
  </main>
  <script>
    document.getElementById('download').addEventListener('click', () => {
      const width = 1280;
      const height = 1340;
      const colors = {
        background: '#0b1020',
        panel: '#121a2e',
        panelAlt: '#17233d',
        text: '#edf4ff',
        muted: '#aab6cf',
        route: '#69d6a7',
        view: '#73a7ff',
        controller: '#b78cff',
        model: '#ffb86b',
        middleware: '#ff7a90',
        border: '#3a4968',
      };
      const elements = [];
      const escapeXml = (value) => String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&apos;');
      const addText = (x, y, value, size, color, weight, anchor, family) => {
        elements.push(
          '<text x="' + x + '" y="' + y + '" fill="' + color + '" font-size="' + size +
          '" font-weight="' + (weight || 400) + '" text-anchor="' + (anchor || 'start') +
          '" font-family="' + (family || 'system-ui, -apple-system, sans-serif') + '">' +
          escapeXml(value) + '</text>',
        );
      };
      const addRect = (x, y, w, h, fill, stroke, radius, strokeWidth) => {
        elements.push(
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
          '" rx="' + (radius || 0) + '" fill="' + fill + '"' +
          (stroke ? ' stroke="' + stroke + '" stroke-width="' + (strokeWidth || 1) + '"' : '') +
          '/>',
        );
      };
      const wrapText = (value, maxLength) => {
        const lines = [];
        let line = '';
        String(value).split(/\\s+/).forEach((word) => {
          const next = line ? line + ' ' + word : word;
          if (line && next.length > maxLength) {
            lines.push(line);
            line = word;
          } else {
            line = next;
          }
        });
        if (line) lines.push(line);
        return lines;
      };
      const addArrow = (x1, y1, x2, y2) => {
        elements.push(
          '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
          '" stroke="#8392b2" stroke-width="2" marker-end="url(#arrow)"/>',
        );
      };
      const cardData = (card) => ({
        title: card.querySelector('code').textContent.trim(),
        detail: card.querySelector('.small')?.textContent.trim() || '',
      });
      const drawCard = (x, y, w, item, kind) => {
        const isMiddleware = kind === 'middleware';
        const detailLines = item.detail ? wrapText(item.detail, Math.floor((w - 28) / 8.5)) : [];
        const cardHeight = Math.max(58, 42 + detailLines.length * 18);
        addRect(
          x, y, w, cardHeight,
          isMiddleware ? '#251725' : '#11182a',
          isMiddleware ? colors.middleware : colors.border,
          8,
        );
        addText(x + 13, y + 23, item.title, 18, '#dfe7f8', 600, 'start',
          'ui-monospace, SFMono-Regular, Menlo, monospace');
        detailLines.forEach((line, index) => {
          addText(x + 13, y + 44 + index * 18, line, 16, isMiddleware ? '#ffdbe2' : colors.muted);
        });
        return cardHeight;
      };
      const drawLane = (selector, x, laneTitle, laneColor, laneWidth) => {
        const y = 240;
        const laneHeight = 600;
        addRect(x, y, laneWidth, laneHeight, '#0c1222', '#263451', 0);
        addRect(x, y, laneWidth, 4, laneColor);
        addText(x + 18, y + 34, laneTitle, 24, laneColor, 700);
        const lane = document.querySelector(selector);
        const items = [...lane.querySelectorAll('.card')].map(cardData);
        const middleware = lane.querySelector('.middleware');
        if (middleware) items.push(cardData(middleware));
        let cardY = y + 46;
        items.forEach((item, index) => {
          const kind = middleware && index === items.length - 1 ? 'middleware' : 'regular';
          cardY += drawCard(x + 14, cardY, laneWidth - 28, item, kind) + 7;
        });
      };
      const title = document.querySelector('h1').textContent.trim();
      const subtitle = document.querySelector('.subtitle').textContent.trim();

      elements.push(
        '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height +
        '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="title description">' +
        '<title id="title">' + escapeXml(title) + '</title>' +
        '<desc id="description">' + escapeXml(subtitle) + '</desc>' +
        '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">' +
        '<path d="M0,0 L8,4 L0,8 Z" fill="#8392b2"/></marker></defs>',
      );
      addRect(0, 0, width, height, colors.background);
      addText(32, 54, title, 36, colors.text, 700);
      addText(32, 82, subtitle, 18, colors.muted);

      addRect(32, 130, 230, 78, colors.panelAlt, '#425170', 10);
      addText(50, 161, 'Client / Browser', 20, colors.text, 700);
      addText(50, 187, 'HTTP-Request & HTML-Response', 16, colors.muted);
      addArrow(266, 169, 300, 169);
      addRect(310, 130, 938, 78, colors.panelAlt, '#425170', 10);
      addText(332, 162, 'Express Application', 20, colors.text, 700);
      addText(332, 190, 'chapter10/index.js', 16, '#dfe7f8', 400, 'start',
        'ui-monospace, SFMono-Regular, Menlo, monospace');

      drawLane('.lane.view', 32, 'V - View', colors.view, 350);
      drawLane('.lane.controller', 398, 'C - Controller', colors.controller, 460);
      drawLane('.lane.model', 874, 'M - Model', colors.model, 374);
      addArrow(383, 485, 395, 485);
      addArrow(859, 485, 871, 485);

      addText(32, 860, 'Aktuelles Routing', 24, colors.text, 700);
      const routes = [...document.querySelectorAll('.route')];
      routes.forEach((route, index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        const x = 32 + column * 616;
        const y = 880 + row * 70;
        const routeWidth = 600;
        const method = route.querySelector('.method').textContent.trim();
        const path = route.querySelector('.route-path').textContent.trim();
        const handler = route.querySelector('span:last-child').textContent.trim();
        addRect(x, y, routeWidth, 58, colors.panel, colors.border, 8);
        addRect(x + 14, y + 14, 58, 30, method === 'POST' ? '#8bc4ff' : colors.route, null, 5);
        addText(x + 43, y + 34, method, 16, '#08121f', 800, 'middle');
        addText(x + 84, y + 35, path, 16, colors.text, 500, 'start',
          'ui-monospace, SFMono-Regular, Menlo, monospace');
        wrapText(handler, 40).forEach((line, lineIndex) => {
          addText(x + 250, y + 24 + lineIndex * 16, line, 14, '#dfe7f8', 400, 'start',
            'ui-monospace, SFMono-Regular, Menlo, monospace');
        });
      });

      addRect(32, 1170, 1216, 82, '#2a2118', '#d89b54', 12);
      addText(640, 1196, 'MongoDB', 22, '#ffc27a', 700, 'middle');
      addText(640, 1217, 'mongodb://127.0.0.1:27017/my_database', 16, colors.text, 400, 'middle',
        'ui-monospace, SFMono-Regular, Menlo, monospace');
      addText(640, 1240, 'Mongoose Collection-Zugriff über BlogPost und User', 15, colors.muted, 400, 'middle');

      const legend = [
        ['View', colors.view],
        ['Controller', colors.controller],
        ['Model', colors.model],
        ['Middleware', colors.middleware],
      ];
      let legendX = 32;
      legend.forEach(([label, color]) => {
        elements.push('<circle cx="' + (legendX + 6) + '" cy="1290" r="6" fill="' + color + '"/>');
        addText(legendX + 18, 1295, label, 16, colors.muted);
        legendX += label === 'Controller' ? 144 : label === 'Middleware' ? 142 : 92;
      });
      elements.push('</svg>');

      const blob = new Blob([elements.join('')], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'chapter10-architecture.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  </script>
</body>
</html>`;
}
