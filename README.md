# Campaign Check Builder

Static single-page tool. Pick a campaign, set rules, copy a check file, paste it into a Claude chat that has the Meta Ads connection.

## Files
- `index.html` - the whole app
- `snapshot.example.js` - template for the optional account/campaign list
- `snapshot.js` - your real list (git-ignored, create it yourself)

## Local use
Open `index.html` in a browser. Put `snapshot.js` next to it for the account and campaign dropdowns.

## Deploy
Static site, no build step. Connect the repo to Vercel with framework "Other" and no build command; every push to `main` redeploys.
