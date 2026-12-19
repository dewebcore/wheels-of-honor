# Wheels of Honour 2027
Static site: HTML, CSS and vanilla JavaScript. No build step, no dependencies.

Pages: index.html, vote.html, conference.html, contact.html, 404.html
Edit the Google Form link, contact details and venue ONLY in assets/js/config.js
Images live in trpt-vehicles/. Stylesheet: assets/css/style.css (sectioned, one definition per component).

Form height: the embedded Google Form cannot size itself across domains. Adjust --embed-h at the top of style.css if your form gets longer or shorter.

Deploy: Cloudflare Pages, no build command, output directory "/". Also works on GitHub Pages from the main branch root.
