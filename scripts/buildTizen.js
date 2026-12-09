const fs = require('fs');
const path = require('path');
const { toSVGFiles, removeDir } = require('./utils');

// Tizen NUI's SVG renderer does not support `currentcolor`,
const TIZEN_COLOR = '#ffffff';

const toTizenStyles = (styles) => Object.fromEntries(
    Object.entries(styles).map(([key, value]) => [key, value === 'currentcolor' ? TIZEN_COLOR : value])
);

const buildTizen = (icons) => {
    const tizenIconsPath = path.join(process.cwd(), 'tizen', 'icons');
    removeDir(tizenIconsPath);
    fs.mkdirSync(tizenIconsPath, { recursive: true });

    const tizenIcons = icons.map((icon) => ({
        ...icon,
        paths: icon.paths.map(({ d, styles }) => ({ d, styles: toTizenStyles(styles) })),
    }));

    toSVGFiles(tizenIcons).forEach(({ filename, buffer }) => {
        fs.writeFileSync(path.join(tizenIconsPath, filename), buffer);
    });
};

module.exports = buildTizen;
