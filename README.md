# Thurston Somseb — Portfolio

Personal portfolio built with Next.js, React and Three.js.

## Local preview

From the `thurston-porfolio` directory, run these commands in PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Next.js. `npm.cmd run build` checks the production build.

## Deploy to Vercel

1. Push the contents of this directory to a GitHub repository. Include `package-lock.json`, `app`, `components`, `lib`, and `public`.
2. In [Vercel](https://vercel.com/new), import that repository and select the Next.js preset. Leave the root directory at the repo root if `package.json` is there. Select `thurston-porfolio` only if the repo contains the parent directory.
3. Deploy with the default Next.js build settings and open the assigned `vercel.app` URL.

## Connect thurston.is-a.dev

1. Check `thurston` using the availability checker on [is-a.dev](https://is-a.dev/).
2. In the Vercel project, add `thurston.is-a.dev` under Settings → Domains. Disable the suggested `www` redirect and copy the DNS values Vercel shows.
3. Follow the [is-a.dev Vercel guide](https://docs.is-a.dev/guides/vercel/) to submit the requested DNS records in a pull request to the is-a.dev registration repository. Include the working Vercel preview in the request.
4. After approval, check the domain status in Vercel and open `https://thurston.is-a.dev`.

The footer opens Gmail with `thurstonsmb@gmail.com` as the recipient. That address works independently of the portfolio domain.

The portfolio started from the Leo Hart template and uses interaction ideas from [DiMaac UI](https://ui.dimaac.com).
# thurston-dev
