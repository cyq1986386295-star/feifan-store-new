# Deployment: Vercel hosting + Alibaba Cloud (Aliyun) DNS

Two independent pieces:

1. **Hosting** — Vercel builds and serves the Next.js app.
2. **DNS** — the domain's nameservers point to Alibaba Cloud DNS (云解析 DNS),
   which resolves the domain to Vercel.

You can swap either half; the app itself has no vendor lock-in beyond standard
Next.js.

---

## 1. Deploy to Vercel

### 1.1 Push the repository

```bash
git init
git add .
git commit -m "FEIFAN2020 storefront V1"
git remote add origin <your-git-remote>
git push -u origin main
```

### 1.2 Import into Vercel

1. Sign in at <https://vercel.com> → **Add New… → Project**.
2. Select the repository. Framework preset is detected as **Next.js**.
3. Build settings — leave defaults:
   - Build command: `npm run build`
   - Output directory: `.next`
   - Install command: `npm install`
    - Node.js version: **20.x** (matches `engines.node >= 18.18`)
    - Root directory: the repository root containing `package.json`
4. **Environment variables** (Production + Preview):

   | Key | Value |
   | --- | --- |
    | `NEXT_PUBLIC_SITE_URL` | `https://myeternalpets.site` (replace with your final domain) |
    | `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Your Web3Forms access key |
    | `NEXT_PUBLIC_ENQUIRY_SOURCE` | `feifan2020-storefront-v1` |
    | `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | Leave empty when using Web3Forms |
    | `NEXT_PUBLIC_PAYMENTS_ENABLED` | Leave unset |

    Web3Forms access keys are intended for the client-side Web3Forms integration;
    keep the key out of Git and set it in Vercel Environment Variables. Never commit
    `.env.local` or any other local secret file.
5. **Deploy**. The first build produces a `*.vercel.app` URL you can test before
   DNS is touched.

### 1.3 CLI alternative

```bash
npm i -g vercel
vercel login
vercel            # preview deployment
vercel --prod     # production deployment
```

### 1.4 Attach the custom domain in Vercel

1. Project → **Settings → Domains → Add**.
2. Add both `your-domain.co.uk` and `www.your-domain.co.uk`.
3. Choose **www** as the primary and let Vercel redirect the apex to it
   (recommended: one canonical host, matching `NEXT_PUBLIC_SITE_URL`).
4. Vercel shows the exact DNS records to create — they are normally:

   | Type | Name | Value |
   | --- | --- | --- |
   | `A` | `@` | `76.76.21.21` |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

   **Always use the values Vercel displays** — their edge IPs can change.

---

## 2. Point Alibaba Cloud DNS at Vercel

Assumes the domain is registered with Alibaba Cloud (万网) or has been added to
**云解析 DNS (Alibaba Cloud DNS)**.

### 2.1 Confirm the DNS provider

Console → **Domain** (域名) → your domain → **DNS Modification / 解析设置**.
The nameservers must be Alibaba Cloud's, e.g.:

```
ns1.alidns.com
ns2.alidns.com
```

If the nameservers still point at the registrar's defaults, switch them to the
two Alibaba Cloud nameservers shown in the console. Propagation can take up to
24–48 hours (`nslookup -type=ns your-domain.co.uk` to check).

### 2.2 Add the records

Console → **Domain → 解析设置 (DNS Settings) → Add Record (添加记录)**:

| Record type | Host / 主机记录 | Value / 记录值 | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `76.76.21.21` | 600 |
| `CNAME` | `www` | `cname.vercel-dns.com` | 600 |

Notes:

- Delete any pre-existing `A`/`CNAME` on `@` or `www` (often a parking page),
  otherwise you get conflicting answers.
- Do **not** proxy through Alibaba Cloud CDN/anti-DDoS while Vercel issues the
  TLS certificate — the certificate challenge needs to reach Vercel directly.
  Turn proxying on only after the certificate shows **Valid** in Vercel.
- Keep `MX`/`TXT` records intact (mail and SPF/DKIM live there).
- If you use an Alibaba Cloud mail domain, add the SPF record they provide; do not
  create a second SPF record.

### 2.3 Verify

```bash
nslookup your-domain.co.uk
nslookup www.your-domain.co.uk
curl -I https://www.your-domain.co.uk
```

- Vercel → **Settings → Domains** must show **Valid Configuration**.
- `https://www.your-domain.co.uk/sitemap.xml` and `/robots.txt` must load.
- Canonical URLs in the page source must match `NEXT_PUBLIC_SITE_URL` exactly
  (including or excluding `www`, consistently).

### 2.4 Mainland China access (read before promising anything)

Vercel's edge network is not licensed to serve mainland China traffic and can be
slow or blocked there. If mainland visitors matter:

- Host the app on an Alibaba Cloud ECS/ACK instance or Alibaba Cloud
  Function Compute in a mainland region, **and**
- complete **ICP 备案** for the domain (mandatory for any site served from
  mainland infrastructure), **and**
- put Alibaba Cloud CDN in front, with the origin restricted to the Alibaba
  instance.

For a worldwide B2C shop, Vercel + Alibaba Cloud DNS (without mainland hosting)
is the simplest setup: DNS management in Alibaba Cloud, delivery from Vercel. If
mainland-China access is a launch requirement, use mainland hosting plus ICP filing
instead of relying on Vercel edge delivery.

---

## 3. Post-deploy checklist

- [ ] `NEXT_PUBLIC_SITE_URL` matches the live canonical host exactly
- [ ] `https://<domain>/robots.txt` shows the sitemap URL
- [ ] `https://<domain>/sitemap.xml` lists 10 product URLs
- [ ] Submit the sitemap in Google Search Console (and Bing Webmaster Tools)
- [ ] Test a product page's JSON-LD in the Rich Results Test
- [ ] Check the OG card in a social preview debugger (LinkedIn Post Inspector,
      X Card Validator) — replace `public/og-image.png` if branding changes
- [ ] Confirm the enquiry form uses Web3Forms when
      `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is set
- [ ] Lighthouse mobile pass: performance, accessibility, SEO
- [ ] Confirm `/cart` is `noindex` and `robots.txt` disallows it
- [ ] Enable Vercel **Deployment Protection** off for production, on for previews

## 4. Rollback

Vercel → **Deployments** → pick the last good build → **Promote to Production**.
Environment variable changes require a redeploy to take effect.
