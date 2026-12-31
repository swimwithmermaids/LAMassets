# Lake Area Ministries – website redesign

This static website needs no Node.js, database, paid hosting plan or build command.

## Preview on your computer

Extract the ZIP and open `index.html` in a web browser. To serve it locally from the extracted folder:

```sh
python3 -m http.server 18743
```
Visit http://localhost:18743.

## Deploy on Cloudflare Pages (Direct Upload)

1. Sign in at https://dash.cloudflare.com/.
2. Open Workers & Pages and create an application, then select the Pages drag-and-drop/direct-upload option.
3. Name the project (e.g. lake-area-ministries).
4. Upload the ZIP file as provided or upload the extracted folder containing index.html and assets.
5. Deploy, then open the assigned pages.dev address.

See https://developers.cloudflare.com/pages/get-started/direct-upload/ for official instructions. Direct Upload projects cannot be switched to Git integration later; create a separate Git-integrated Pages project if you prefer automatic deployments.

If authorized to move lakeareaministries.org, add it under the project's custom domains and follow Cloudflare's DNS instructions. Do not change existing DNS until the ministry has approved the redesign and confirmed email and other services will remain working. Domain registration is separate from free hosting.

## Maintenance

- Edit `index.html` for content, hours, contact information and donation links.
- Edit `styles.css` for the visual design and `assets/pantry.webp` to replace the illustrative hero image with an authorized real photo.
- Upload the updated site as a new deployment.
- Online payments remain on the original supporting church's OSV Hub links; there is no payment processing on this site.
- Original individual page paths are redirected to corresponding sections of this one-page website on Cloudflare Pages.

Content is adapted from https://www.lakeareaministries.org/ (reviewed December 30, 2026). The statement of faith has been paraphrased. The hero photograph is AI-generated and does not depict actual Lake Area Ministries volunteers. Confirm details, donations, current event links and approved official faith wording with the organization before publishing.
