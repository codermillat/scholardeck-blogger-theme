import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'dist', 'blogger-education-theme.xml');

try {
    const buffer = fs.readFileSync(filePath);

    // Find index of first '<'
    let startIndex = -1;
    for (let i = 0; i < buffer.length; i++) {
        if (buffer[i] === 60) { // 60 is ascii for '<'
            startIndex = i;
            break;
        }
    }

    if (startIndex === -1) {
        console.error('Error: No "<" character found in file.');
        process.exit(1);
    }

    console.log(`Found XML start at byte index: ${startIndex}`);

    if (startIndex > 0) {
        console.log('Stripping preliminary bytes...');
    }

    const newBuffer = buffer.slice(startIndex);

    fs.writeFileSync(filePath, newBuffer);
    console.log('File sanitized successfully.');

} catch (err) {
    console.error('Error sanitizing file:', err);
    process.exit(1);
}
