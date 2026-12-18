# Alexander Jr Construction — Website

A plain HTML/CSS/JavaScript website. No paid hosting, plugins or APIs are needed.

## What's inside

| File / folder | What it is |
|---|---|
| `index.html` | Home page |
| `services.html` | All 11 services with descriptions |
| `portfolio.html` | Project gallery (photos open full screen) |
| `about.html` | About Us / Meet the Owner |
| `contact.html` | Free estimate form + contact info + map |
| `404.html` | "Page not found" page |
| `css/style.css` | All colors, fonts and layout |
| `js/main.js` | Menu, animations, gallery, language switch, form |
| `js/translations.js` | Every English and Spanish sentence on the site |
| `js/projects.js` | **Your portfolio list.** Edit this to add real jobs |
| `images/` | Logo, banner, icons and project photos |
| `sitemap.xml`, `robots.txt` | Help Google find your pages |

---

## Publish for free on GitHub Pages (browser only, no software needed)

1. **Unzip** the file you downloaded. You'll get a folder named `alexanderjr-construction`.
2. Go to **github.com** and sign in (or create a free account).
3. Click the **+** at the top right, then **New repository**.
   - Repository name: `alexanderjr-construction`
   - Select **Public**
   - Click **Create repository**
4. On the next page, click the link **"uploading an existing file"**.
5. Open the unzipped folder on your computer, **select everything inside it** (all files and the `css`, `js` and `images` folders), and **drag it into the GitHub page**.
   - Drag the *contents* of the folder, not the folder itself. `index.html` must be at the top level.
   - On a phone you can't upload folders easily. Use a computer for this step.
6. Scroll down and click **Commit changes**. Wait for the upload to finish.
7. Click **Settings** (top of the repository) → **Pages** (left menu).
8. Under **Build and deployment → Source**, choose **Deploy from a branch**. Set Branch to **main** and folder to **/ (root)**, then click **Save**.
9. Wait 1–3 minutes and refresh. Your site's address appears at the top of the Pages screen:
   `https://YOUR-USERNAME.github.io/alexanderjr-construction/`

### Update the website address for Google
After you know your real address, open these files on GitHub (click the file → pencil icon ✏️ → edit → **Commit changes**) and replace
`YOUR-GITHUB-USERNAME` with your GitHub username:
- `sitemap.xml`
- `robots.txt`
- the top of each `.html` file (search for `YOUR-GITHUB-USERNAME`)

---

## Make the estimate form email you (free)

Right now the form **opens a text message to 910-670-1816** with the customer's details filled in. It works immediately, but the customer has to press Send.

To get requests **by email** instead:
1. On GitHub, open `js/main.js` → pencil icon ✏️.
2. Near the top, change
   `formEmail: "",`
   to your email, for example
   `formEmail: "yourname@gmail.com",`
3. Commit changes. Then go to your live site and submit one test request.
4. **FormSubmit** (a free service) sends you a one-time **activation email**. Click the link in it. After that, every request arrives in your inbox.

Also replace `info@alexanderjrconstruction.com` with your real email in the `.html` files (search for it).

---

## Add your real project photos

1. Take landscape (sideways) photos if you can. Before-and-after shots work great.
2. On GitHub, open the `images/projects` folder → **Add file → Upload files** → drag in your photos → Commit.
   Use simple names without spaces, like `bath-hope-mills-1.jpg`.
3. Open `js/projects.js` → pencil ✏️. For each job, set the title, category, town and photo names. Example:
   ```js
   {
     title_en: "Master Bath Remodel", title_es: "Remodelación de Baño Principal",
     category: "bathrooms", location: "Hope Mills, NC",
     photos: ["images/projects/bath-hope-mills-1.jpg", "images/projects/bath-hope-mills-2.jpg"]
   },
   ```
   Categories: `remodel`, `bathrooms`, `exterior`, `repairs`.
4. Delete the sample entries that use `placeholder-...svg` images. **Only show jobs you actually did.**

---

## Get found on Google (free)

1. **Google Business Profile** matters most for local searches like "contractor near me." Create one free at **business.google.com**. Add your phone, service area (Fayetteville + Cumberland County towns), services, hours, photos and your website link.
2. **Google Search Console** (search.google.com/search-console): add your site, verify it, and submit `sitemap.xml`.
3. Ask happy customers to leave Google reviews. Keep your name, phone and service area exactly the same everywhere online (Facebook, Nextdoor, Yelp, Angi).

The site already includes page titles and descriptions for Fayetteville / Cumberland County, plus local-business data that Google reads (your services, phone, service towns, English and Spanish).

---

## Change text or Spanish translations
Open `js/translations.js`. Every sentence has an `"en"` (English) and an `"es"` (Spanish) version. Edit the words between the quotes and keep the quotes and commas. The English text is also written in each `.html` file (it's what Google reads), so change it there too if you edit English wording.

## Change your phone number
Search all files for `910-670-1816` and `+19106701816` and replace both.

## Optional: your own domain (like alexanderjrconstruction.com)
Buy a domain (about $10–20/year from any registrar). Then in GitHub → Settings → Pages → **Custom domain**, follow GitHub's steps. Hosting stays free.

## Photo credits
The hero and background construction photos load from **Unsplash** (free to use, no attribution required). You can swap them for your own job-site photos in `css/style.css` (search for `images.unsplash.com`).
