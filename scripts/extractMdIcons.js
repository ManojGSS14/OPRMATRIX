const fs = require('fs');
const path = require('path');

// Import all Material Design icons
const MdIcons = require('react-icons/md');

// Get all icon names
const iconNames = Object.keys(MdIcons);

// Create JSON structure
const iconsData = {
  library: "react-icons/md",
  description: "Material Design Icons",
  totalIcons: iconNames.length,
  icons: iconNames
};

// Save to JSON file
const outputPath = path.join(__dirname, '..', 'md-icons-list.json');
fs.writeFileSync(outputPath, JSON.stringify(iconsData, null, 2));

console.log(`✓ Successfully extracted ${iconNames.length} Material Design icons`);
console.log(`✓ Saved to: ${outputPath}`);
console.log(`\nFirst 10 icons: ${iconNames.slice(0, 10).join(', ')}`);
