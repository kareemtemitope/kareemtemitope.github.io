# Temitope Kareem — Portfolio

A responsive static portfolio built with HTML, CSS and JavaScript. No paid hosting, build commands, backend, API keys or third-party dependencies. Additional projects are fetched from the public GitHub API at page load.

## Preview locally

Open `index.html` in Safari, Chrome or Firefox. Keep the files and the assets directory together. The downloadable CV is a public copy of the finalized CV with the telephone number removed.

## Publish on GitHub Pages

1. Sign in to GitHub and select **New repository**.
2. Name the repository precisely `kareemtemitope.github.io`. Select **Public** and create it.
3. Upload the contents of this folder at the root of the repository (not the enclosing portfolio folder). Include the `assets` folder.
4. Commit to the `main` branch.
5. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Once GitHub Pages reports a successful deployment, visit https://kareemtemitope.github.io/.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

Review all content before publishing. The repository and site are public; the CV and email address will be publicly visible. Do not upload secrets or private datasets.

## Adding a new project automatically

1. Finish your project and upload it to a public repository owned by `kareemtemitope`. Review it for credentials, private information, and sensitive datasets before making it public.
2. On its GitHub repository page, click the gear next to **About**.
3. Provide a clear repository description and enter the topic `portfolio` under **Topics**. Save changes.
4. Refresh the portfolio website. The project is retrieved using GitHub's public API and appears in **More projects** when the topic is available.
5. Remove the topic to hide automatically listed projects on the next successful refresh. This does not delete the repository.

The four curated cards remain visible regardless of topics. Their known repository names and the portfolio repository itself are excluded from automatic display to avoid duplicates. The shopping project is intentionally curated without a source link. Do not tag a repository containing secrets.

The website uses public repository names, descriptions, primary languages, relevant topics and links. It does not generate performance metrics or publish private repositories. Add a strong description and relevant topics to make the automatic card useful.

No new commit to this website is necessary after tagging a project. A successful internet connection to the GitHub API is required, and API caching/rate limits can cause a short delay or prevent temporary loading. The four curated projects remain available offline and in case of API failure.

## Updating

- Use the topic `portfolio` for new projects (see above). Edit index.html only to change curated content, skills, experience or contact links.
- Edit styles.css to adjust design.
- Replace assets/Temitope_Kareem_Public_CV.pdf when your CV changes, preserving its name or updating the download href.
- Commit updated files to main to trigger a new Pages deployment.

Customer Shopping Behaviour Analysis is intentionally described without a repository link pending repository secret cleanup. Live Streamlit links are omitted until deployment is confirmed working. No unconfirmed performance scores are claimed.
