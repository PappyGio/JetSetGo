# Jet, Set, Go! Travels Website

A responsive, multi-page travel agency website for Jet, Set, Go! Travels, using the supplied company logo and visual identity.

## Pages
- `index.html` — Home, destinations, popular packages, welcome section, custom trip, testimonials
- `about.html` — Company background, mission, vision, USP, target market
- `services.html` — Flagship personalized travel packages and other services
- `packages.html` — Four featured package names and prices
- `gallery.html` — Stacked travel gallery with image labels
- `contact.html` — Contact details, social handles, payment channels, inquiry form
- `booking.html` — Booking inquiry form and confirmation modal

## Edit in Visual Studio Code
Open this folder in VS Code. Each page is its own editable HTML file. Styling is in `styles.css`; interactions are in `script.js`; the logo and photographs are in `assets/`.

## Design and functionality
- Jet Set Go's blue, white, navy, and warm yellow palette
- Tailwind CSS CDN utilities plus custom responsive CSS
- Animated mobile navigation and scroll-reveal motion
- Accessible reduced-motion support
- Image labels and descriptive alternative text
- Booking/contact/review forms prepare an email draft and show a confirmation popup

## Forms and bookings
This is a static front-end website. Forms validate fields, show a confirmation popup, and prepare an email addressed to `jetsetgotravels@gmail.com`. The visitor must send the email draft to complete the inquiry. The website does not itself send emails, process payments, or issue booking confirmations; those require a connected form backend or booking system.

## Run locally
Use VS Code with Live Server, or run a local static server. Avoid opening HTML files with `file://` when testing external assets and browser behavior.

## Deploy to Vercel
1. Upload the project folder to a GitHub repository.
2. Import the repository in Vercel.
3. Choose **Other** as the framework preset if prompted.
4. Leave the build command and output directory empty/default for static files.
5. Deploy.


## Latest homepage additions
- Uses the latest supplied Jet, Set, Go! logo file (`assets/jet-set-go-logo.webp`) in the navigation on every page.
- The homepage has a larger animated logo feature with gentle floating motion and a decorative outline.
- Added a responsive Cebu tourism video section with the supplied YouTube video embedded using YouTube's privacy-enhanced domain and an "Open on YouTube" fallback link.
- Payment method chips have a subtle entrance animation.
- Motion is disabled for visitors who enable reduced-motion accessibility preferences.

The YouTube player requires an internet connection and may still be restricted by YouTube's embed settings or the visitor's browser. The fallback link opens the video directly on YouTube.
