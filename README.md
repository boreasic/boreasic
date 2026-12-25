# boreasic

Static marketing site for GitHub Pages.

## Logo

The [Boreasic logo specification](docs/boreasic_logo.md) covers the vector assets reconstructed from the *PFM actualizado* reference, including the 18° tilt and its connection to Boreas.

## Preview

Run `python3 -m http.server 8765` from the site checkout and open [localhost:8765](http://localhost:8765/).

## Publish

In the GitHub repository, enable **Settings → Pages → Deploy from a branch**, selecting `main` and `/ (root)`.

## Contact form

Paste [`gas/Code.gs`](gas/Code.gs) into a new Apps Script project, then deploy it as a **Web app** that executes as you and has access for **Anyone**. Set `GAS_ENDPOINT` in [`script.js`](script.js) to the deployment URL.

The contact form sends a `POST` payload like:

```json
{
  "event": "contact_email",
  "source": "boreasic.com",
  "timestamp": "2026-08-21T09:23:56.712Z",
  "email": "you@company.com"
}
```

The browser sends the request in `no-cors` mode and receives an opaque response.

The script validates the email and sends at most one confirmation per email address per hour. Mock the endpoint when testing the form in a preview.
