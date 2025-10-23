# Publishing to GitHub

Follow these steps to publish your Tab Summarizer extension to GitHub:

## Before You Start

✅ **IMPORTANT**: Make sure your `config.js` has `'YOUR_API_KEY_HERE'` (not your real API key!)
- The `.gitignore` file will prevent `config.js` from being uploaded
- But double-check to be safe!

## Step 1: Initialize Git

```bash
cd /c/Users/vigne/Desktop/projects/proextension
git init
```

## Step 2: Add All Files

```bash
git add .
```

This will add all files EXCEPT:
- `config.js` (contains your API key - protected by .gitignore)
- Other ignored files listed in `.gitignore`

## Step 3: Make First Commit

```bash
git commit -m "Initial commit: Tab Summarizer extension with Gemini AI"
```

## Step 4: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `tab-summarizer` (or your preferred name)
3. Description: "AI-powered browser extension that summarizes open tabs using Google Gemini"
4. Choose **Public** or **Private**
5. **DON'T** initialize with README (we already have one)
6. Click **"Create repository"**

## Step 5: Connect and Push

GitHub will show you commands. Use these:

```bash
# Add GitHub as remote
git remote add origin https://github.com/7vignesh/tabextension.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 6: Verify

1. Go to your GitHub repository
2. Check that files are uploaded
3. **IMPORTANT**: Verify that `config.js` is NOT in the repository
4. You should see `config.example.js` instead

## Step 7: Update README (Optional)

Update the clone URL in README.md (already done):
```markdown
git clone https://github.com/7vignesh/tabextension.git
```

Then commit and push:
```bash
git add README.md
git commit -m "Update clone URL in README"
git push
```

## Future Updates

When you make changes:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## ⚠️ Security Checklist

Before pushing, verify:

- [ ] `config.js` has placeholder text, NOT your real API key
- [ ] `.gitignore` exists and includes `config.js`
- [ ] `config.example.js` exists as template
- [ ] Run `git status` to ensure `config.js` is not staged

## 🎉 Done!

Your extension is now on GitHub! Others can:
1. Clone your repository
2. Copy `config.example.js` to `config.js`
3. Add their own Gemini API key
4. Use the extension

## Optional: Add Topics

On GitHub, add topics to your repository:
- `browser-extension`
- `chrome-extension`
- `gemini-api`
- `ai`
- `tab-manager`
- `javascript`

This helps others discover your project!
