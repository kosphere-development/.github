# .github

Public profile and website of the **koSphere** organization.

| Path | What it is |
|---|---|
| [`profile/README.md`](profile/README.md) | The organization profile shown on [github.com/kosphere-development](https://github.com/kosphere-development) |
| [`index.html`](index.html) | The official koSphere website, served by GitHub Pages |
| [`assets/`](assets/) | Logo, favicon and social preview image |

## Deploying the website

The site is a single static `index.html` with no build step.

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Save. The site will appear at `https://kosphere-development.github.io/.github/` within a minute or two.

To serve it at the root address `https://kosphere-development.github.io/` instead, move `index.html` and `assets/` to a repository named `kosphere-development.github.io`. To use your own domain, add it under **Settings → Pages → Custom domain**.

Brand source material (logo prompt, colours, name story) lives in the internal docs repository `kosphere-development-docs`.
