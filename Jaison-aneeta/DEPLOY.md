# Wedding Invitation Website — Aneeta John Morasi & Christudason C David (Jaison)

## Project Files
- `index.html` — Wedding invitation with interlocking-rings tap cover, couple hero & portrait, Wedding Ceremony card (live countdown + church map), Reception card (auditorium map), Wishes & RSVP wall, and Save the Date / Share actions
- `styles.css` — Pastel ivory, blush pink, and gold theme (`Cormorant Garamond` & `Jost`)
- `script.js` — Falling petals, tap-to-open music fade-in, countdown to `28 Dec 2026, 10:00 AM IST`, Wishes wall, `.ics` calendar export, and WhatsApp share
- `assets/couple-portrait.png` — Couple portrait image
- `assets/perfect-cello-piano.m4a` — Background music (*Vesislava – Perfect (Cello and Piano)*)
- `netlify.toml` & `vercel.json` — Asset caching headers for static hosting

## Quick Free Deployment Options (No Build Step Needed)

### Option 1: Netlify Drop (Fastest)
1. Go to https://app.netlify.com/drop
2. Drag and drop this entire `Project` folder into the browser window.
3. Share the generated URL with friends and family.

### Option 2: Vercel
1. Run `vercel --prod` from this folder (Framework Preset: **Other** / Static).

### Option 3: GitHub Pages
1. Push this folder to a GitHub repository.
2. Under **Settings → Pages**, select `main` branch and `/ (root)` folder, then click **Save**.

## Optional Customization
- **Direct WhatsApp RSVP**: Open `script.js` and set `whatsappNumber` inside `CONFIG` (e.g. `"919876543210"`) so guests' WhatsApp RSVPs open straight to your number.
