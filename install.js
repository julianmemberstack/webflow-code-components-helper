#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Get the directory where the package is being installed
const projectRoot = process.env.INIT_CWD || process.cwd();
const packageDir = __dirname;

console.log('📦 Installing Webflow Code Components documentation...');

// Copy the main guide
const guidePath = path.join(packageDir, 'WEBFLOW_CODE_COMPONENTS_GUIDE.md');
const guideDestination = path.join(projectRoot, 'WEBFLOW_CODE_COMPONENTS_GUIDE.md');

try {
  fs.copyFileSync(guidePath, guideDestination);
  console.log('✅ Copied WEBFLOW_CODE_COMPONENTS_GUIDE.md to project root');
} catch (error) {
  console.error('❌ Error copying guide:', error.message);
}

// Handle .claude.md with smart merging
const claudeContextPath = path.join(packageDir, 'claude-context.md');
const claudeDestination = path.join(projectRoot, '.claude.md');
const marker = '## Webflow Code Components';

try {
  const claudeContent = fs.readFileSync(claudeContextPath, 'utf8');

  if (fs.existsSync(claudeDestination)) {
    // File exists - check if our content is already there
    const existingContent = fs.readFileSync(claudeDestination, 'utf8');

    if (existingContent.includes(marker)) {
      console.log('ℹ️  .claude.md already contains Webflow Code Components context');
    } else {
      // Append our content
      const updatedContent = existingContent + '\n\n' + claudeContent;
      fs.writeFileSync(claudeDestination, updatedContent, 'utf8');
      console.log('✅ Added Webflow Code Components context to existing .claude.md');
    }
  } else {
    // File doesn't exist - create it
    fs.writeFileSync(claudeDestination, claudeContent, 'utf8');
    console.log('✅ Created .claude.md with Webflow Code Components context');
  }
} catch (error) {
  console.error('❌ Error handling .claude.md:', error.message);
}

console.log('🎉 Installation complete! Your project now has Webflow Code Components documentation.');
