# GPT-site
# FixWave Appliance Repair Landing

Landing page for a US appliance repair company.
Includes:
- Header with navigation
- Services section (4+)
- Booking form with client-side validation (name, phone, problem description)
- Footer

## Run locally
Just open `index.html` in your browser.

## Deploy (GitHub Pages)
1) Push to GitHub.
2) Repo → Settings → Pages → Deploy from branch → `main` / root.
3) Open the provided Pages link.

## AI usage (short)
I used ChatGPT to:
- Generate the initial page structure (Hero / Services / Form / Footer)
- Propose a clean UI layout and responsive CSS
- Implement a validated booking form (US phone normalization + error states)
- Refine accessibility: skip-link, aria-live for errors, mobile menu aria-expanded

Then I manually:
- Tweaked copy and spacing
- Improved validation messages and phone formatting
- Adjusted responsive breakpoints
