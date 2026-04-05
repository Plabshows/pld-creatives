const fs = require('fs');

function getWebPDimensions(path) {
    const buffer = fs.readFileSync(path);
    if (buffer.toString('utf8', 0, 4) !== 'RIFF' || buffer.toString('utf8', 8, 12) !== 'WEBP') {
        throw new Error('Not a WebP file');
    }

    const type = buffer.toString('utf8', 12, 16);
    if (type === 'VP8 ') {
        // Simple WebP
        const width = buffer.readUInt16LE(26) & 0x3fff;
        const height = buffer.readUInt16LE(28) & 0x3fff;
        return { width, height };
    } else if (type === 'VP8L') {
        // Lossless WebP
        const b0 = buffer[21];
        const b1 = buffer[22];
        const b2 = buffer[23];
        const b3 = buffer[24];
        const width = 1 + (((b1 & 0x3F) << 8) | b0);
        const height = 1 + (((b3 & 0xF) << 10) | (b2 << 2) | ((b1 & 0xC0) >> 6));
        return { width, height };
    } else if (type === 'VP8X') {
        // Extended WebP
        const width = 1 + buffer.readUIntLE(24, 3);
        const height = 1 + buffer.readUIntLE(27, 3);
        return { width, height };
    }
    throw new Error('Unsupported WebP type: ' + type);
}

try {
    const dims = getWebPDimensions('public/images/transition.webp');
    console.log(JSON.stringify(dims));
} catch (e) {
    console.error(e.message);
}
