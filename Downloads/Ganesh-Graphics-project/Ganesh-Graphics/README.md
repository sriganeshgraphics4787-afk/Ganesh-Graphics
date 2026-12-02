# Ganesh Graphics

Complete website source with all service photos, the company logo and shop photos.

## Run locally

Install Bun, then run these commands in this folder:

```sh
bun install
bun run dev
```

Open the local address printed by the development server.

## Production build

```sh
bun run build
```

The project uses React, TanStack Start, TypeScript and Tailwind CSS. The default production target is Cloudflare.

All images are included. In this export, the logo and shop-photo pointers reference the local copies in public/assets, so these images do not depend on Lovable asset hosting.

Repository metadata, installed dependencies, generated build output and private environment settings are excluded.
