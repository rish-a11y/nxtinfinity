# NXT Infinity search release review

[Site changes](https://github.com/rish-a11y/nxtinfinity/commit/3fc45a372f15af5106a2e8aa1f634b6fbde44f45) · [Browser and HTTP results](https://github.com/rish-a11y/nxtinfinity/actions/runs/48899509534)

The release candidate contains only the 13 existing HTML pages, style.css, robots.txt and sitemap.xml. The test workflow, browser checks and this review live separately on the QA branch. For publication use only the site commit linked above. The production source is the static root of the company repository on main, with CNAME set to nxtinfinity.com. A separate Next.js development copy does not generate this deployment.

## Search intent and next steps

| Canonical path | Buyer question or search intent | Next step |
| --- | --- | --- |
| / | What does a Shopify technology partner do alongside our team? | Discuss a store or request a review |
| /assessment/ | What does a Shopify storefront audit cover, how long does it take and who implements it? | Email a store URL and priority |
| /partnerships/ | Do we need advice, development or ongoing operations? | Compare roles and choose a model |
| /partnerships/advisory/ | Who can review app choices and guide our developers? | Start with an assessment |
| /partnerships/partnership/ | How does ongoing Shopify development support handle a backlog, QA and releases? | Discuss delivery through an assessment |
| /partnerships/ownership/ | Who coordinates systems, incidents and vendors? | Discuss coverage and decision rights |
| /experience/ | What commerce work can we evaluate? | Read a case or explore the assessment |
| /experience/questyme/ | How does a B2B WooCommerce to Shopify migration preserve product discovery? | Review platform decisions |
| /experience/diamonds-by-johar/ | How should mobile shoppers find and select jewellery variants? | Explore ongoing development |
| /experience/seven-yards/ | How can fashion shoppers browse by occasion? | Plan storefront improvements |
| /experience/green-molecule/ | Which product details help a first-time buyer choose? | Discuss the storefront roadmap |
| /privacy/ and /terms/ | Policy and engagement information | Reachable and excluded from the sitemap |

US and UK research separated [ongoing delivery](https://brickspacelab.com/pages/shopify-development-retainer), [audit scope](https://www.charle.co.uk/services/shopify-audits/) and [migration planning](https://jlbusa.com/woocommerce-to-shopify-migration/). A secondary [Hong Kong support search](https://www.wavecommerce.hk/blog/shopify-support-hong-kong) reinforced the need to specify support boundaries. These are qualitative results, without search volume or location-specific ranking claims. Performance optimisation fits the existing assessment and delivery pages. No duplicate country pages were added.

## Baseline and acceptance

On 12 December 2026 IST all 13 HTTPS pages returned 200 and contained noindex. No X-Robots-Tag was observed. The source had 13 canonicals, seven unique descriptions, no JSON-LD and no sitemap or robots file. The assessment path without a trailing slash redirected to its canonical path. A missing path returned 404. The HTTP homepage returned 200 without redirecting. The www TLS certificate failed hostname validation. Check the [custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [HTTPS enforcement](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) in Pages. Confirm that variants redirect to the HTTPS apex with paths preserved.

The candidate passes the crawl of 244 internal links including fragments. All 13 pages are reachable and have a unique title, description, H1 and matching canonical. Eleven are eligible for discovery. Privacy and Terms retain noindex. The crawl checks image dimensions, resource paths, HTML nesting, IDs, headings, unchanged mail links, robots and exact sitemap membership. Each JSON-LD graph parses, with Organization, WebSite and a page entity, breadcrumbs on the 12 internal pages and Service on four offers. The 15 visible buyer questions use native disclosures. No FAQ rich result, ranking or AI inclusion is assumed.

The responsive run covers each page at 375, 768 and 1440 pixels in Chrome. It checks overflow, initial images, structured data, mobile menu controls, Escape and disclosure behaviour. The workflow's HTTP step records the live baseline independently of the candidate tests. An HTTP log step can finish successfully even if an individual URL fails. No field performance result, visual screenshot approval or third-party rich result validation is implied. Existing WebP assets and the deferred site script are reused. The homepage hero remains high priority. Images below the fold stay lazy and the first experience grid image loads eagerly.

The public site uses mail links. No personal data collection, analytics script or interactive form has been added. Keep commercial results separate from project scope. Catalogue counts were omitted pending reconciliation with final transfer records. No new client attribution, testimonial or sales lift was added. Check reuse permission before adding client material.

## After release

1. Confirm the Pages deployment SHA, then repeat all public response checks including HTTP redirects, canonical URLs, status, headers, HTML, sitemap, robots and the missing-page test. Verify the production files before submitting the sitemap. Keep previews out of search. The wildcard crawler rule preserves the previous default access. No training-specific rule changed. [OpenAI crawler controls](https://developers.openai.com/api/docs/bots) distinguish search from training.
2. Inspect the homepage, assessment, model pages and case studies in Google Search Console and Bing Webmaster Tools. Submit the canonical sitemap where authorised. Check structured data with the Schema.org validator and eligible features with Google's Rich Results Test. A successful deployment alone says nothing about actual indexing.
3. Record the prior 28 days and compare successive 28-day periods. Track the indexed count out of 11 separately from impressions and clicks. Split query and landing page performance by US, UK and Hong Kong. Group commercial clicks for assessment and partnership paths separately from case traffic. No verified analytics or webmaster baseline was available.
4. Count received business emails with an identifiable store, a relevant need and a possible engagement as qualified enquiries after review. Record CTA clicks, mail app opens, received emails and qualified conversations separately. Only record an AI referral when supported by a referrer, campaign tag or explicit attribution. Missing referral data stays unknown. Do not infer AI traffic from direct visits.
