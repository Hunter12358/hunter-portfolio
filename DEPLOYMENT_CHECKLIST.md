# Pre-Deployment Checklist

## Before Pushing to GitHub - Security & Configuration

### Personal Information ✅
- [ ] Updated `src/utils/constants.js` with your actual GitHub URL
- [ ] Updated `src/utils/constants.js` with your actual email address
- [ ] Removed any API keys or tokens from code
- [ ] No sensitive data visible in code comments
- [ ] No phone numbers or home address in any files

### Configuration Files ✅
- [ ] Updated `package.json` homepage to your GitHub Pages URL
- [ ] Updated `vite.config.js` base path if needed (default is `/hunter-portfolio/`)
- [ ] Checked `index.html` meta tags are not too personal
- [ ] Verified `vite.config.js` has correct settings

### Repository Setup ✅
- [ ] Created GitHub repository named `hunter-portfolio`
- [ ] `.gitignore` file prevents `node_modules` from being committed
- [ ] `.gitignore` prevents `.env` files from being exposed
- [ ] No local environment files in repository

### Code Quality ✅
- [ ] No console.log statements left in production code
- [ ] No commented-out code blocks for security reasons
- [ ] No hardcoded passwords or secrets
- [ ] Dependencies are from trusted sources

### Assets & Media ✅
- [ ] Using public images (Unsplash) or your own images
- [ ] No personal photos exposed unnecessarily
- [ ] Images are optimized for web
- [ ] Custom assets in `src/assets/` folder

### Deployment ✅
- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` with no errors (optional config)
- [ ] Tested locally with `npm run preview`
- [ ] GitHub Pages enabled in repository settings

### Final Checks ✅
- [ ] No `REPLACE_WITH_` placeholders remaining
- [ ] No `you@example.com` addresses in production
- [ ] README.md has proper deployment instructions
- [ ] All links point to correct repositories

## What NOT to Commit

❌ `.env` files with secrets
❌ API keys or tokens
❌ Personal credentials
❌ `node_modules/` folder
❌ `/dist/` folder (generated on deploy)
❌ IDE configuration (usually in .gitignore)
❌ OS files (.DS_Store, Thumbs.db)

## After Deployment

1. Verify the site loads at: `https://yourusername.github.io/hunter-portfolio`
2. Test all links are working
3. Verify contact form opens email client correctly
4. Test on mobile devices
5. Check GitHub profile link works

## Security Notes

- Email address is safe to use in `mailto:` links (visitors have to click to reveal)
- GitHub profile link is public information
- No private data should be stored in your portfolio
- Keep your actual personal contact info safe
