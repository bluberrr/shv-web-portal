# SHV Catalyst 2027 page: setup

The page lives at **shvgroups.com/catalyst**.

## 1. Copy these files into the repo

All of them are new, so nothing of yours is overwritten.

```
src/app/catalyst/page.tsx
src/app/api/catalyst/subscribe/route.ts
src/app/api/catalyst/unsubscribe/route.ts
src/components/catalyst/CatalystPage.tsx
src/components/catalyst/CatalystClient.tsx
src/components/catalyst/catalyst.css
src/content/catalyst.ts          ← all the page's text, dates and lists
src/content/catalyst-photos.ts   ← the photographs and their credits
src/lib/catalyst-mail.ts         ← Resend signup and the confirmation email
public/catalyst/                 ← hero photo, share image (your banner), email figure
```

The photographs come from Unsplash and load from Unsplash's own image CDN at
the size each screen needs, so there is nothing to download or configure. All
are free to use under the Unsplash licence, and the page credits the
photographers at the bottom. The hero's hands photo is kept in
`public/catalyst/hands-source.webp`, because the hero redraws it as cells on a
canvas.

## 2. Add a few lines to existing files

**src/content/media.ts**: this gives the page its share image. Add it inside `MEDIA`, next to the other entries:

```ts
catalyst: { alt: "SHV Catalyst 2027, an online research hackathon", src: "/catalyst/og.jpg", seed: 3 },
```

**src/app/sitemap.ts**: add it next to the other pages:

```ts
{ path: "/catalyst", priority: 0.8, freq: "weekly" },
```

**src/components/navigation/navData.ts**: add a menu link wherever you want it. For example, in Resources or Research:

```ts
{ label: "Catalyst 2027", href: "/catalyst", note: "Online research hackathon, 6 to 21 Feb", tag: "New" },
```

## 3. Turn on "Stay updated" (Resend)

1. In Resend, go to **Audience → Segments** and create a segment called **Catalyst 2027**. Copy its ID.
2. In Vercel, open the project's **Settings → Environment Variables** and add:
   - `RESEND_API_KEY`: the same key the developer site uses
   - `RESEND_CATALYST_SEGMENT_ID`: the segment ID from step 1
   - `CATALYST_MAIL_FROM` (optional): `SHV Catalyst <updates@email.shvgroups.com>`
3. Redeploy.

Each person who signs up gets one confirmation email. When registration opens, send a single broadcast to the **Catalyst 2027** segment from Resend. The unsubscribe link removes the person from Catalyst emails only; other SHV lists are not affected.

Until the key is set, the form tells visitors to email contact@shvgroups.com instead.

## 4. Later, in src/content/catalyst.ts

- **When registration has a link:** set `REGISTER_URL`. From 11 January, the hero button changes from "Stay updated" to "Register" on its own.
- **When partners, judges, mentors or prizes are confirmed in writing:** edit `TBA` and `AWARDS`.
- **If a date moves:** edit `DATES` and `TIMELINE`. The countdown follows `DATES`.


## Partners page (/catalyst/partners)

The enquiry form posts to `/api/catalyst/partner`. It emails the enquiry to the Catalyst team, with reply-to set to the person who wrote in, and sends them a short acknowledgement. Nobody is added to a mailing list.

Optional environment variable on the shvgroups.com Vercel project:

| Name | Value |
|---|---|
| `CATALYST_PARTNER_TO` | where enquiries go. Defaults to `contact@shvgroups.com` |

It uses the same `RESEND_API_KEY` as the signup. Copy for the page lives in `src/content/catalyst-partners.ts`.
