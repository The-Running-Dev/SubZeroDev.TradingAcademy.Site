// Builds the static site into dist/. PREVIEW=1 writes file links that work without a web server.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const preview = process.env.PREVIEW === "1";
const address = "https://trading-academy.subzerodev.com/";
const description = "A self-paced study app for market literacy: short lessons, decision stories and paper-trading practice with made-up prices. Early build.";

function page({ title, path, content }) {
  const up = path ? "../" : "";
  const home = preview ? up + "index.html" : "/";
  const guide = preview ? up + "docs/index.html" : "/docs/";
  const asset = (name) => (preview ? up : "/") + name;
  const anchor = (id) => (path ? home : "") + "#" + id;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${address}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${address}${path}">
<meta property="og:image" content="${address}screenshots/lesson.png">
<meta name="theme-color" content="#102b21">
<link rel="icon" href="${asset("icon.svg")}" type="image/svg+xml">
<link rel="stylesheet" href="${asset("page.css")}">
</head>
<body>
<div class="top"><header class="bar">
  <a class="mark" href="${home}"><img src="${asset("icon.svg")}" width="28" height="28" alt=""> Trading Academy</a>
  <nav aria-label="Sections">
    <a href="${guide}"${path ? ' aria-current="page"' : ""}>Guide</a>
    <a href="${anchor("screenshots")}">Screenshots</a>
    <a href="${anchor("inside")}">What is inside</a>
    <a href="${anchor("status")}">Status</a>
  </nav>
</header></div>
${content({ guide, asset, home })}
<footer>SubZeroDev Trading Academy by <a href="https://subzerodev.com/">SubZeroDev</a></footer>
</body>
</html>
`;
}

const front = ({ guide, asset }) => {
  const shot = (name, w, h, alt, caption, tall) => `<figure${tall ? ' class="tall"' : ""}><a href="${asset(`screenshots/${name}.png`)}"><img src="${asset(`screenshots/${name}.png`)}" width="${w}" height="${h}" alt="${alt}" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`;
  return `<main>
  <section class="hero">
    <p class="tag">Early build, not open to sign-ups</p>
    <h1>Learn to explain a market decision before you risk money on one</h1>
    <p class="lead">A self-paced study app with short lessons, decision stories and paper-trading exercises. Every price is made up, and nothing connects to a broker.</p>
    <p class="actions"><a class="button" href="${guide}">How it works</a> <a href="#status">What is ready today</a></p>
  </section>

  <section id="screenshots">
    <h2>Screenshots</h2>
    <div>
      ${shot("lesson", 2400, 1600, "A lesson on market, limit and stop orders, with the five starter lessons listed beside it", "A lesson: overview, core, deep dive, glossary, exercise and a check.")}
      ${shot("practice", 1608, 2124, "A paper-trading exercise showing three price bars, a ledger of cash and profit, and Buy, Sell and Hold buttons", "Paper practice: one decision per bar, with the ledger worked out to the cent.", true)}
      ${shot("curriculum", 2400, 1600, "The curriculum screen with tracks A to H and the modules of the active trading track", "The syllabus. Most of it is planned, not yet written.")}
    </div>
  </section>

  <section id="inside">
    <h2>What is inside</h2>
    <div>
      <div class="cards">
        <div><h3>Study</h3><p>Lessons in three depths with a glossary and a plain-text transcript. A check asks for your answer and how sure you are, then explains it.</p></div>
        <div><h3>Decide</h3><p>Short stories put a choice in front of you, such as what to compare when a price falls 30%.</p></div>
        <div><h3>Practise</h3><p>Buy, sell or hold one bar at a time, see fees and gaps take effect, then write down your reasoning and replay it.</p></div>
      </div>
      <p>Profit and loss is recorded as an outcome of an exercise. It is not the score.</p>
    </div>
  </section>

  <section id="status">
    <h2>Status</h2>
    <div>
      <h3>Ready today</h3>
      <ul>
        <li>Five lessons, two decision stories, two paper-trading exercises and one worked worksheet.</li>
        <li>A searchable syllabus of 8 tracks, 42 modules and 420 lesson titles, with a 28-day path.</li>
        <li>Bookmarks, saved progress, review dates and practice you can resume.</li>
      </ul>
      <h3>Not there yet</h3>
      <ul>
        <li>The other 415 lessons.</li>
        <li>Accounts, sign-in and a hosted version. It runs on one computer for one person.</li>
        <li>Narrated audio and a placement diagnostic.</li>
      </ul>
      <p class="note">This is study material, not financial advice. There are no real orders, deposits, live prices or trade signals, and no certificate.</p>
    </div>
  </section>
</main>`;
};

const docs = () => `<main>
  <section class="hero">
    <p class="tag">Guide, early build</p>
    <h1>How Trading Academy works</h1>
    <p class="lead">Read a lesson, check yourself, practise the decision, and look back at what you did.</p>
    <ul class="toc">
      <li><a href="#study">Study a lesson</a></li>
      <li><a href="#stories">Decision stories</a></li>
      <li><a href="#paper">Paper practice</a></li>
      <li><a href="#review">Reflect and replay</a></li>
      <li><a href="#progress">Progress and reviews</a></li>
    </ul>
  </section>

  <section id="study">
    <h2>Study a lesson</h2>
    <div>
      <ul>
        <li>Pick a starter lesson from the side list, search by title or lesson number, or open <strong>Curriculum</strong>.</li>
        <li>Move through Overview, Core, Deep dive, Glossary, Exercise and Check. Your place is saved when you use these links.</li>
        <li><strong>Bookmark</strong> keeps a lesson marked for later.</li>
        <li>In the check, choose an answer and how sure you are. The explanation appears after you submit.</li>
        <li><strong>28-day path</strong> orders the modules by day. Days without a written lesson show as planned.</li>
      </ul>
      <h3>The five lessons</h3>
      <ul>
        <li>Volatility and permanent loss</li>
        <li>Outcome bias versus process quality</li>
        <li>Market, limit and stop order types</li>
        <li>Post-trade journaling and tagging</li>
        <li>Conflicts of interest and compensation</li>
      </ul>
    </div>
  </section>

  <section id="stories">
    <h2>Decision stories</h2>
    <div>
      <p>A story describes a situation and offers a choice. Each choice leads to feedback on what it took into account. The two stories are <em>The price fell 30%</em> and <em>A green day and a broken rule</em>.</p>
    </div>
  </section>

  <section id="paper">
    <h2>Paper practice</h2>
    <div>
      <p>You see the price bars so far and decide at the latest close: buy, sell or hold. The next bar then appears.</p>
      <ul>
        <li>One made-up instrument, whole shares, cash only. No borrowing and no short selling.</li>
        <li>A buy fills at the next open plus $0.01 a share, a sell at the next open minus $0.01. The fee is $0.01 a share.</li>
        <li>Sales are matched against the oldest shares first (FIFO).</li>
        <li>If the next open makes a buy unaffordable, the bar advances with no fill and no fee.</li>
        <li>The ledger shows cash, shares, cost basis, realized and unrealized profit or loss, fees and equity.</li>
        <li>Limit and stop orders are taught in a lesson but are not simulated.</li>
      </ul>
      <p>The two exercises are <em>Three decisions, one ledger</em> and <em>The opening gap</em>.</p>
    </div>
  </section>

  <section id="review">
    <h2>Reflect and replay</h2>
    <div>
      <p>At the last bar, write what informed your decision and what you would check next time. You can then step back through your own decisions, or start the other exercise. Practice is not graded.</p>
    </div>
  </section>

  <section id="progress">
    <h2>Progress and reviews</h2>
    <div>
      <p><strong>Progress</strong> lists your lessons, bookmarks and saved practice. After a check, a lesson gets a review date:</p>
      <ul>
        <li>7 days if you were right and confident.</li>
        <li>3 days if you were right and less sure.</li>
        <li>1 day if you were wrong.</li>
      </ul>
    </div>
  </section>
</main>`;

const out = new URL("dist/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(new URL("docs/", out), { recursive: true });
writeFileSync(new URL("index.html", out), page({ title: "SubZeroDev Trading Academy: practise market decisions with made-up money", path: "", content: front }));
writeFileSync(new URL("docs/index.html", out), page({ title: "How SubZeroDev Trading Academy works", path: "docs/", content: docs }));
for (const file of ["page.css", "icon.svg", "screenshots"]) cpSync(new URL(file, import.meta.url), new URL(file, out), { recursive: true });
