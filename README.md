# Saurabh & Isha — Luxury Interactive Engagement Invitation Website

A bespoke, interactive, responsive engagement invitation website designed with a **Royal Eternal Love** aesthetic (Champagne Gold, Ivory, Blush Pink, Rose Gold, Deep Burgundy, Soft Beige).

---

## Project Structure

```text
/
├── index.html                           # Main website entry point
├── config.js                            # Central configuration file (edit all details here)
├── css/
│   └── styles.css                       # Royal Eternal Love styles & responsive layout
├── js/
│   └── main.js                          # Interactive envelope, 3D carousel, countdown, RSVP, canvas
├── assets/
│   ├── images/                          # Hero, couple & story/gallery photography
│   └── audio/                           # Place optional background MP3 here
├── saurabh-isha-engagement-invitation.zip # Ready-to-upload Netlify Drop package
└── README.md                            # Editing & deployment guide
```

---

## How to Edit Names, Dates, Photographs, Venue & WhatsApp Number

All website content is controlled from **one single file**: `config.js`.
Open `config.js` in any text editor (Notepad, VS Code, etc.), update the values, and save:

1. **Couple Names**:
   - Edit `couple.groom.name` and `couple.bride.name`
   - Edit `couple.groom.intro` and `couple.bride.intro` for short introductions
   - (Optional) Set `families.showInUI: true` and fill in `families.groomParentsLabel` / `families.brideParentsLabel`
2. **Event Date, Time & Countdown**:
   - Edit `event.dateDisplay`, `event.shortDateDisplay`, `event.timeDisplay`
   - Edit `event.isoDateTime` (keep `+05:30` for IST / `Asia/Kolkata`) so the live countdown & calendar invite match automatically
   - Add more events anytime inside the `events: [ ... ]` array
3. **Venue & Google Maps**:
   - Edit `venue.name`, `venue.address`, `venue.googleMapsUrl`, `venue.directionsUrl`, and `venue.mapEmbedUrl`
4. **Photographs**:
   - Drop your real photos into `assets/images/`
   - Update `couple.groom.photo`, `couple.bride.photo`, `storySection.slides`, and `gallerySection.photos` in `config.js`
5. **WhatsApp RSVP Number**:
   - In `rsvp.whatsappNumber`, enter your WhatsApp number in international format **without `+` or spaces** (e.g. `"919876543210"`).
   - While left blank (`""`), the RSVP form prepares and previews the formatted RSVP message with a one-click Copy button.
6. **Background Music (Optional)**:
   - Place an `.mp3` file in `assets/audio/` (e.g. `assets/audio/royal-melody.mp3`)
   - Set `music.src: "assets/audio/royal-melody.mp3"` in `config.js`

---

## Simple Instructions for Publishing Through Netlify Drop

1. Go to **[https://app.netlify.com/drop](https://app.netlify.com/drop)** in your browser.
2. Drag and drop **`saurabh-isha-engagement-invitation.zip`** (or drag this entire project folder after editing `config.js`) directly onto the Netlify Drop upload box.
3. Wait a few seconds — Netlify will automatically deploy the site and give you a live HTTPS link you can share on WhatsApp with your guests.
4. *(Optional)* Sign in to a free Netlify account to claim the site permanently and customize the URL (e.g. `saurabh-and-isha.netlify.app`).
