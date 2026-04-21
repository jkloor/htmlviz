const express = require('express');
const fetch = require('node-fetch');
const cheerio = require('cheerio');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint to fetch and parse HTML from a URL
app.get('/parse', async (req, res) => {
  let url = req.query.url;
  if (!url) return res.status(400).json({ error: 'No URL provided' });

  // Auto-add https:// if missing
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  try {
    const response = await fetch(url, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; HTMLViz/1.0)'
      }
    });

    const html = await response.text();
    const $ = cheerio.load(html);
    const nodes = [];
    let idCounter = 0;

    // Recursively walk the DOM and build a node tree
    function walk(el, parentId) {
      const tag = el.tagName ? el.tagName.toLowerCase() : null;
      if (!tag) return;

      // Skip script/style content
      if (tag === 'script' || tag === 'style') return;

      const id = idCounter++;
      const attribs = el.attribs || {};
      nodes.push({
        id,
        parentId: parentId !== undefined ? parentId : null,
        tag,
        href: attribs.href || null,
        src: attribs.src || null,
        class: attribs.class || null,
        attrId: attribs.id || null
      });

      const children = $(el).children().toArray();
      for (const child of children) {
        walk(child, id);
      }
    }

    const root = $('html').get(0);
    if (root) walk(root, null);

    res.json({ url, nodes });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch URL: ' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`HTMLViz server running at http://localhost:${PORT}`);
});
