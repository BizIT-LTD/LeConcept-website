# LeConcept website

The LeConcept website is a conventional static website built with HTML, CSS and a small amount of plain JavaScript. It has no framework, package dependencies or build step. The homepage is `index.html` in the repository root.

## Preview locally

You can open `index.html` directly, or preview the site through any basic static server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Publish with GitHub Pages

1. Create a GitHub repository and upload all files and folders from this project to the repository root.
2. Ensure `index.html`, `.nojekyll` and the `assets` folder are on the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the **main** branch and **/(root)** folder, then click **Save**.

No GitHub Actions workflow or build command is required. All links and assets use relative paths, so the site works when GitHub Pages publishes it below a repository URL.

## Publish with Hostinger

Upload `index.html`, the six other `.html` pages, `.nojekyll`, and the complete `assets` folder directly into Hostinger's `public_html` directory. No Node.js process, rewrite rule or build step is needed.

## Contact

The official contact email is `info@leconcept.com.au`.
