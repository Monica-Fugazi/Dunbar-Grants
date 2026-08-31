const fs = require('fs');
let code = fs.readFileSync('src/components/HolographicBackdrop.tsx', 'utf8');
code = code.replace(/\\`rotate\(\\\${i \* 15}deg\)\\`/g, "\`rotate(\${i * 15}deg)\`");
fs.writeFileSync('src/components/HolographicBackdrop.tsx', code, 'utf8');
