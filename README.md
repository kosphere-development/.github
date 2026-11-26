# .github

Public profile and website of the **koSphere** organization.

| Path | What it is |
|---|---|
| [`profile/README.md`](profile/README.md) | The organization profile shown on [github.com/kosphere-development](https://github.com/kosphere-development) |
| [`index.html`](index.html) | The official koSphere website, served by GitHub Pages |
| [`assets/`](assets/) | Logo, favicon and social preview image |

## Website

The site is a single static `index.html` with no build step, published by GitHub Pages from `main`, folder `/ (root)`, at **https://kosphere.com**.

The [`CNAME`](CNAME) file holds the custom domain. DNS for `kosphere.com` (GoDaddy) must have:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `kosphere-development.github.io.` |

Brand source material (logo prompt, colours, name story) lives in the internal docs repository `kosphere-development-docs`.
