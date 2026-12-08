const base = 'https://cdn.quietterminal.co.uk/press-materials';
const sizes = [32, 64, 128, 256, 512, 1024];
const set = (dir: string, file: string) => sizes.map((s) => ({ size: s, url: `${base}/${dir}/${file}-${s}.png` }));

export const logoSets = [
  { title: 'Primary', note: 'Spectrum Q on ink background', preview: `${base}/logo/QTILogo-512.png`, files: set('logo', 'QTILogo'), bg: '#222034' },
  { title: 'Transparent', note: 'Spectrum Q, no background', preview: `${base}/logo/QTILogo-NoBackground-512.png`, files: set('logo', 'QTILogo-NoBackground'), bg: 'checker' },
  { title: 'Background only', note: 'Ink tile for app icons', preview: `${base}/logo/QTILogo-OnlyBackground-512.png`, files: set('logo', 'QTILogo-OnlyBackground'), bg: 'checker' },
  { title: 'Inverted', note: 'Inverted colours', preview: `${base}/logo-inverted/QTILogo-Inverted-512.png`, files: set('logo-inverted', 'QTILogo-Inverted'), bg: '#ffffff' },
  { title: 'Mono, dark on light', note: 'Black on white', preview: `${base}/logo-bw/QTILogo-BW-512.png`, files: set('logo-bw', 'QTILogo-BW'), bg: '#ffffff' },
  { title: 'Mono, light on dark', note: 'White on black', preview: `${base}/logo-bw/QTILogo-WB-512.png`, files: set('logo-bw', 'QTILogo-WB'), bg: '#000000' },
];

export const specialLogos = [
  { title: 'Pride', preview: `${base}/logo-special/QTILogo-Pride-512.png`, files: set('logo-special', 'QTILogo-Pride') },
  { title: 'Halloween', preview: `${base}/logo-special/QTILogo-Halloween-512.png`, files: set('logo-special', 'QTILogo-Halloween') },
  { title: 'Christmas', preview: `${base}/logo-special/QTILogo-Christmas-512.png`, files: set('logo-special', 'QTILogo-Christmas') },
  { title: 'Teal', preview: `${base}/logo-special/QTILogo-00A19B.png`, files: [{ size: 0, url: `${base}/logo-special/QTILogo-00A19B.png` }] },
  { title: 'Oxblood', preview: `${base}/logo-special/QTILogo-6D0808.png`, files: [{ size: 0, url: `${base}/logo-special/QTILogo-6D0808.png` }] },
  { title: 'Mint', preview: `${base}/logo-special/QTILogo-A4E0C3.png`, files: [{ size: 0, url: `${base}/logo-special/QTILogo-A4E0C3.png` }] },
];

export const brandColours = [
  { name: 'Midnight Express', role: 'Background', hex: '#222034', rgb: '34 / 32 / 52' },
  { name: 'Roman', role: 'Red', hex: '#DD5F5F', rgb: '221 / 95 / 95' },
  { name: 'Coral', role: 'Orange', hex: '#FF954F', rgb: '255 / 149 / 79' },
  { name: 'Energy Yellow', role: 'Yellow', hex: '#F7DA47', rgb: '247 / 218 / 71' },
  { name: 'Pastel Green', role: 'Green', hex: '#80D35D', rgb: '128 / 211 / 93' },
  { name: 'Cornflower Blue', role: 'Blue', hex: '#5BB1EF', rgb: '91 / 177 / 239' },
  { name: 'Medium Orchid', role: 'Purple', hex: '#BC6DE0', rgb: '188 / 109 / 224' },
];
