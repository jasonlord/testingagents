# FTP Deployment Guide

This guide walks you through deploying your JavaScript and CSS files to an FTP server.

## Current Setup

Your project is configured with:
- **`deploy-ftp.js`** - FTP deployment script
- **`dist/script.js`** - Your JavaScript file that will be served as CDN
- **`dist/style.css`** - Your CSS file that will be served as CDN

## FTP Configuration

The FTP credentials are configured in `deploy-ftp.js`:
- **Host:** `107.180.12.18`
- **Username:** `puz5xw9p6frc`
- **Password:** Set via `FTP_PASSWORD` environment variable (see below)

## Initial Setup

### Step 1: Install Dependencies

```bash
npm install
```

This will install the required packages including `basic-ftp` for FTP uploads.

### Step 2: Set FTP Password

For security, the FTP password should be set as an environment variable. Choose one of these methods:

#### Option A: Environment Variable (Recommended)

**macOS/Linux:**
```bash
export FTP_PASSWORD=your_ftp_password
```

**Windows (Command Prompt):**
```cmd
set FTP_PASSWORD=your_ftp_password
```

**Windows (PowerShell):**
```powershell
$env:FTP_PASSWORD="your_ftp_password"
```

#### Option B: Create .env File

1. Create a `.env` file in the project root:
```bash
FTP_PASSWORD=your_ftp_password
```

2. Make sure `.env` is in your `.gitignore` file (it should be by default)

**Note:** If you use a `.env` file, you'll need to install and use `dotenv` package. The current script reads from `process.env.FTP_PASSWORD` directly.

### Step 3: Build Your Project

```bash
npm run build
```

This creates the `dist/` folder with your compiled files.

### Step 4: Deploy to FTP

```bash
npm run deploy
```

Or deploy manually:
```bash
npm run build
node deploy-ftp.js
```

The script will:
1. Connect to the FTP server
2. Upload all files from the `dist/` directory
3. Preserve the directory structure

---

## How It Works

### The `deploy-ftp.js` Script

The deployment script:
- Connects to your FTP server using the configured credentials
- Uploads all files from the `dist/` directory
- Maintains the directory structure on the server
- Provides progress feedback during upload

### File Structure

```
your-project/
├── dist/
│   ├── script.js          ← JavaScript file uploaded to FTP
│   └── style.css          ← CSS file uploaded to FTP
├── deploy-ftp.js          ← FTP deployment script
└── package.json
```

When you deploy:
- Files in `dist/` are uploaded to the FTP server root
- `dist/script.js` → `ftp://107.180.12.18/script.js`
- `dist/style.css` → `ftp://107.180.12.18/style.css`

---

## Updating Your Script

1. Edit `src/script.js` or `src/input.css`
2. Build: `npm run build`
3. Deploy:
   ```bash
   npm run deploy
   ```

The `npm run deploy` command automatically builds and then uploads to FTP.

---

## Using in Webflow

After deployment, add these to your Webflow page:

**Custom Code → Head Code:**
```html
<link rel="stylesheet" href="http://107.180.12.18/style.css">
```

**Custom Code → Footer Code:**
```html
<script src="http://107.180.12.18/script.js"></script>
```

**Note:** Replace `http://107.180.12.18` with your actual domain if you have one configured. If your FTP server is accessible via HTTPS, use `https://` instead.

**Important:** The CSS file must be loaded in the `<head>` section, and the JavaScript file should be loaded before the closing `</body>` tag (Footer Code).

---

## Customizing Deployment

### Change Remote Directory

Edit `deploy-ftp.js` and modify the `REMOTE_DIR` variable:

```javascript
const REMOTE_DIR = '/public_html'; // Upload to a subdirectory
```

### Enable FTPS (Secure FTP)

Edit `deploy-ftp.js` and change:

```javascript
secure: true, // Use FTPS instead of regular FTP
```

### Change FTP Host or Username

Edit `deploy-ftp.js` and modify the `FTP_CONFIG` object:

```javascript
const FTP_CONFIG = {
  host: 'your-ftp-host.com',
  user: 'your-username',
  password: process.env.FTP_PASSWORD || '',
  secure: false,
};
```

---

## Troubleshooting

### "dist directory does not exist"
- Run `npm run build` first to create the `dist/` folder

### "FTP_PASSWORD environment variable is not set"
- Set the password using one of the methods described in Step 2 above
- Make sure the environment variable is set in the same terminal session

### Connection timeout or refused
- Check that the FTP host and port are correct
- Verify your firewall allows FTP connections
- Try enabling `secure: true` if your server requires FTPS

### Authentication failed
- Double-check your username and password
- Ensure the password environment variable is set correctly
- Some FTP servers require the full email address as username

### Files not appearing on server
- Check the `REMOTE_DIR` setting - files might be uploading to a different directory
- Verify you have write permissions on the FTP server
- Check the FTP server logs if available

---

## Security Best Practices

1. **Never commit passwords to Git**
   - Always use environment variables for passwords
   - Make sure `.env` is in your `.gitignore`

2. **Use FTPS when possible**
   - Change `secure: true` in `deploy-ftp.js` if your server supports it
   - This encrypts your connection

3. **Restrict FTP access**
   - Use strong passwords
   - Limit FTP access to specific IP addresses if possible

---

## Quick Reference

**Build and deploy:**
```bash
npm run deploy
```

**Build only:**
```bash
npm run build
```

**Deploy only (after build):**
```bash
node deploy-ftp.js
```

**Set password (macOS/Linux):**
```bash
export FTP_PASSWORD=your_password
```

**Set password (Windows PowerShell):**
```powershell
$env:FTP_PASSWORD="your_password"
```
