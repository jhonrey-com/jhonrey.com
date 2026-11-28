# jhonrey.com

Landing page introducing open-source software maintained under `jhonrey-com`, featuring **Quillvibe** and **CXVRE**.

## Local Preview

Serve the folder from any static HTTP server:

```sh
npx --yes serve . -l 4173
```

## Deployment

- **GitHub Pages:** Push this directory to the `jhonrey.com` repository (`CNAME` is already configured).
- **Cloudflare Pages:** Connect the repository with build output set to `.` (`_headers` applies CSP, HSTS, and `X-Frame-Options: DENY`).
