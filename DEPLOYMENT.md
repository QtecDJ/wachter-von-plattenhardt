# Deployment Instructions

## GitHub Pages Setup

1. Create a new GitHub repository with the name `wachter-von-plattenhardt` or any name you prefer.

2. Initialize Git in this directory and push the code to your GitHub repository:

```bash
cd /Users/q-tec/Documents/Qtec/GeoCach
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/wachter-von-plattenhardt.git
git push -u origin main
```

3. In your GitHub repository, go to Settings > Pages and configure the source to use the `main` branch.

## Staticman Configuration

To enable the message functionality, you need to configure Staticman:

1. Update the Staticman API endpoint in `_includes/message_form.html` with your GitHub username and repository name.

2. For Staticman v3, you can use the public instance or deploy your own:
   - Public Instance: `https://api.staticman.net/v3/entry/github/YOUR_GITHUB_USERNAME/wachter-von-plattenhardt/main/comments`
   - Self-hosted: Replace with your own instance URL

3. If you want to use reCaptcha to prevent spam, update the reCaptcha keys in `_config.yml`.

## QR Code Generation

To create QR codes for your physical geocaching stations:

1. Once your GitHub Pages site is published, get the URLs for each station page:
   - `https://YOUR_GITHUB_USERNAME.github.io/wachter-von-plattenhardt/mission/station-1`
   - `https://YOUR_GITHUB_USERNAME.github.io/wachter-von-plattenhardt/mission/station-2`
   - `https://YOUR_GITHUB_USERNAME.github.io/wachter-von-plattenhardt/mission/station-3`

2. Use a QR code generator (like qr-code-generator.com) to create QR codes for each URL.

3. Print these QR codes and place them at your physical geocaching locations.

## Coordinates

Remember to update the actual GPS coordinates in the station files before deploying:

1. Replace the placeholder coordinates (`N 48° XX.XXX' E 9° XX.XXX'`) in the mission pages with your actual geocaching locations.

2. Keep a record of all coordinates for your own reference.

## Testing

Before going live with your geocaching adventure:

1. Test the website thoroughly on different devices (desktop, tablet, mobile).
2. Check that all links between pages work correctly.
3. Verify that the QR codes scan properly and lead to the right pages.
4. Test the message submission system if you've configured Staticman.
