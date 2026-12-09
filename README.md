# Smart Ayodele — Portfolio

Static portfolio for Smart Ayomide Ayodele: AI automation (n8n, AI agents, MCP,
lead pipelines) with an electrical and embedded engineering background.

No build step, no framework, no backend. Plain HTML, CSS (Tailwind via CDN) and
vanilla JavaScript.

---

## Run it locally

```bash
python -m http.server 8080
```

Then open <http://127.0.0.1:8080/>.

Do not test by double-clicking `index.html`. The `file://` protocol blocks the
relative script and font loads, so the page will look broken.

---

## Files

```
index.html              page structure, styles, section copy
assets/js/profile.js    contact, summary, experience, education, skills
assets/js/projects.js   every project (the only place project content lives)
assets/js/main.js       all behaviour: filters, modals, simulations, forms
templates/*.html        print documents: resume, cv, overview
templates/document.css  white-paper stylesheet shared by all documents
deploy.sh               builds dist/ and publishes to Cloudflare
```

---

## Print documents

The header's **Download / Print** menu renders one of three documents into a
hidden iframe and opens the browser print dialog for that iframe only, so the
dark portfolio UI is never printed.

- `templates/resume.html` mirrors `MASTER_Portfolio_Resume_Template`.
- `templates/cv.html` mirrors `MASTER_Portfolio_CV_Template`.
- `templates/overview.html` is the one-page portfolio companion.

Templates contain only structure and `{{TOKEN}}` placeholders; content is bound
at print time from `assets/js/profile.js` and `assets/js/projects.js`. Edit a
template to change layout, or the data files to change copy. No location,
timezone or address data may be added to either.

---

## Add a project

Open `assets/js/projects.js` and append an object to the array:

```js
{
  id: 'my-new-build',              // unique slug, used for #project=my-new-build
  title: 'My New Build',
  subtitle: 'Short qualifier',
  category: 'automation',          // automation | embedded | biomedical | hardware
  projectType: 'self-initiated',   // professional | self-initiated | academic |
                                   // prototype | engineering
  status: 'Demonstration build',
  shortDescription: 'One or two sentences for the card.',
  fullDescription: 'Longer framing shown in the modal.',
  technologies: ['n8n', 'Postgres'],
  responsibilities: ['What you personally owned'],
  architecture: ['Technical deep-dive bullet'],
  evidence: ['Link or note proving the work'],
  githubUrl: '',                   // '' if none
  demoUrl: '',                     // '' if none
  featured: true,                  // true = shows in the compact default view
  visible: true                    // false = keep the file, hide the project
}
```

That is the only edit needed. The card, the filter tab, the counts, the modal
and the featured toggle all regenerate from the data. A category with no
projects does not render a tab.

## Remove or hide a project

- **Hide:** set `visible: false`. The object stays in the file and disappears
  from the site.
- **Remove:** delete the object from the array.

## Update images and evidence

The design has no image slots yet. Evidence is a list of strings shown in the
project modal, so the fastest path is:

1. Drop screenshots into `assets/img/`.
2. Add a link in the project's `evidence` array, e.g.
   `'<a href="assets/img/ecomini-flow.png">Workflow screenshot</a>'`.

`evidence` is inserted as HTML, so plain links work. Keep external evidence on
GitHub or Drive if you do not want it in the repo.

## Update contact details

Contact data appears in three places:

| What | Where |
|---|---|
| Email and phone (links, copy buttons) | `index.html` — search `ayosmart129@gmail.com` and `+234 903 664 4559` |
| WhatsApp deep links | `index.html` — search `wa.me/2349036644559` |
| Inquiry composer (mailto + WhatsApp) | `assets/js/main.js`, section 9 |

Change all of them together, or the composer and the header will disagree.

---

## Publish

```bash
./deploy.sh
```

That copies `index.html` and `assets/` into `dist/` and pushes it to Cloudflare.

The public URL is <https://smartayodele.is-a.dev>. That name 301-redirects to the
Cloudflare Workers origin at
<https://smartayodele.smart-portfolio.workers.dev>.

Then commit the change itself:

```bash
git add -A
git commit -m "Add <project name>"
git push
```

Pushing to GitHub keeps the source safe. Deploying to Cloudflare publishes it.
They are separate steps on purpose, so a commit never goes live by accident.

### Custom domain

`smartayodele.is-a.dev` is registered on [is-a.dev](https://is-a.dev) as a URL
record (merged in [is-a-dev/register#64505](https://github.com/is-a-dev/register/pull/64505)).
It is an HTTP 301 to the Workers origin, not a CNAME on the Workers project.

Share `https://smartayodele.is-a.dev` in public profiles. The address bar will
show the `workers.dev` host after the redirect.

A paid domain such as `smartayodele.ng` can be added later in the Cloudflare
dashboard under Workers & Pages → smartayodele → Custom domains.
