/* Curate + download the image library into assets/img.
   Run: node fetch-images.js
   Source: SAHAS India's public website and published interview only — no stock imagery. */

const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'assets', 'img');
fs.mkdirSync(DIR, { recursive: true });

const wix = (id, ext = 'jpg') => `https://static.wixstatic.com/media/${id}/v1/fit/w_1400,h_1400,q_82/file.${ext}`;

/* Real imagery from sahasindia.org and the public CanvasRebel interview */
const real = [
  { file: 'sahas-neev-classroom.jpg', url: wix('7afd31_c7365ebb23484e869888bcc6d49bd9bc~mv2.jpg'), title: 'NEEV classroom', description: 'The NEEV school inside its classroom — the learning space built through donated material and pro-bono design.', category: 'Education', source: 'https://www.sahasindia.org/', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-neev-trainers.png', url: wix('7afd31_4ab4e6518a7147acb2863c3fb1abea6e~mv2.png', 'png'), title: 'Sunita with NEEV trainers', description: 'Sunita Palita addressing the NEEV community of trainers.', category: 'People', source: 'https://www.sahasindia.org/getinvolved', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-neev-group.jpg', url: wix('7afd31_23248313f46941f2973fc1135df45dfc~mv2.jpg'), title: 'NEEV group', description: 'A NEEV gathering from the organisation’s own archive.', category: 'Education', source: 'https://www.sahasindia.org/getinvolved', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-satwik-archive.jpg', url: wix('7afd31_58cdaf3cd61b405c99b9ff79b11981fc~mv2.jpg'), title: 'SATWIK', description: 'SATWIK, the kitchen and food project, from SAHAS’s own archive.', category: 'Livelihood', source: 'https://www.sahasindia.org/getinvolved', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-mural.jpg', url: wix('7afd31_fea013bf8fb946149f2be4064ea1f5bf~mv2.jpg'), title: 'Outside mural', description: 'The mural outside the SAHAS workspace, photographed for the About page.', category: 'Place', source: 'https://www.sahasindia.org/aboutus', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-project-1.jpg', url: wix('7afd31_2415883d94f04f92a2cd1989857c0ff5~mv2.jpg'), title: 'Project archive 01', description: 'An image from the SAHAS projects archive. Confirm subject and caption before publishing.', category: 'Archive', source: 'https://www.sahasindia.org/projects', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-project-2.jpg', url: wix('7afd31_544d706e9eb4421fb707488f7c0985fc~mv2.jpg'), title: 'Project archive 02', description: 'An image from the SAHAS projects archive. Confirm subject and caption before publishing.', category: 'Archive', source: 'https://www.sahasindia.org/projects', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-project-3.jpg', url: wix('7afd31_5f25973279d649189c94c7566bb5aae8~mv2.jpg'), title: 'Project archive 03', description: 'An image from the SAHAS projects archive. Confirm subject and caption before publishing.', category: 'Archive', source: 'https://www.sahasindia.org/', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-poster.png', url: wix('7afd31_f98ba01f25d54c688df22cb5a825badc~mv2.png', 'png'), title: 'NEEV archive poster', description: 'The archive poster containing the real NEEV emblem: a child seated on a leaf with the sun. Source for the transparent site logo.', category: 'Brand', source: 'https://www.sahasindia.org/', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-founder.jpg', url: 'https://cdn.canvasrebel.com/wp-content/uploads/2024/05/c-PersonalSunitaPalita__SunitaCavasRebel_1713729452711-1080x715.jpg', title: 'Sunita Palita', description: 'Portrait of the founder from the CanvasRebel interview.', category: 'People', source: 'https://canvasrebel.com/meet-sunita-palita', credit: 'CanvasRebel / SAHAS India', license: 'Editorial — confirm reuse rights' },
  { file: 'sahas-product-1.jpg', url: wix('22e53e_c9bafb2ad1424aff97c33ef56eaca801~mv2.jpg'), title: 'SAHAS product 01', description: 'A product photograph from the SAHAS shop — likely a handmade item from SWATI or SATWIK.', category: 'Livelihood', source: 'https://www.sahasindia.org/shop', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' },
  { file: 'sahas-product-2.jpg', url: wix('22e53e_efc1552d8050407f82ea158302d0debd~mv2.jpg'), title: 'SAHAS product 02', description: 'A second product photograph from the SAHAS shop.', category: 'Livelihood', source: 'https://www.sahasindia.org/shop', credit: 'SAHAS India', license: 'Public site — confirm reuse rights' }
];

/* Only real SAHAS imagery is used — no stock placeholders. */
const all = [...real];
const manifest = [];

(async () => {
  for (const item of all) {
    const dest = path.join(DIR, item.file);
    try {
      const res = await fetch(item.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NeevImageLibrary/1.0)' }
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 5000) throw new Error('Suspiciously small file');
      fs.writeFileSync(dest, buf);
      const { url, ...meta } = item;
      manifest.push({ ...meta, bytes: buf.length, local: `assets/img/${item.file}` });
      console.log(`ok  ${item.file}  ${(buf.length / 1024).toFixed(0)} KB`);
    } catch (e) {
      console.log(`FAIL ${item.file}: ${e.message}`);
    }
  }
  const logoPath = path.join(DIR, 'neev-logo.png');
  if (fs.existsSync(logoPath)) {
    manifest.push({
      file: 'neev-logo.png',
      title: 'NEEV emblem',
      description: 'The real emblem extracted from the archive poster: a child seated on a leaf with the sun. Used in the header, footer and favicon.',
      category: 'Brand',
      source: 'https://www.sahasindia.org/',
      credit: 'SAHAS India',
      license: 'Derived from public archive image — confirm reuse rights',
      bytes: fs.statSync(logoPath).size,
      local: 'assets/img/neev-logo.png'
    });
  }

  fs.writeFileSync(path.join(DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  const credits = ['# Image credits and usage notes', '', 'Every image here comes from SAHAS India’s public website or published interview. Confirm reuse rights and consent before publishing. `neev-logo.png` is derived from the archive poster by `make-logo.py`.', ''].concat(
    manifest.map(m => `- **${m.file}** — ${m.title}. Source: ${m.source}. Credit: ${m.credit}. Licence: ${m.license}.`)
  ).join('\n');
  fs.writeFileSync(path.join(DIR, 'CREDITS.md'), credits, 'utf8');
  console.log(`\n${manifest.length}/${all.length} images downloaded. Manifest and credits written.`);
})();
