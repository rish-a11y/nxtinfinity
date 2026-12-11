# NXT Infinity search and enquiry review

## Page map

All paths use https://nxtinfinity.com and a trailing slash. Each title ends in “ | NXT Infinity”. Links below are the main editorial routes. Shared navigation also reaches the assessment, work, models and contact.

| Path | Intent | Buyer question | Title before brand | H1 | Supporting evidence or deliverable | Links | CTA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | Find a Shopify technology partner | Who can plan and deliver the work? | Shopify Technology Partner for Commerce Brands | Your Shopify technology partner, from roadmap to release. | Migration and storefront projects | Partnerships, Commerce Assessment, Experience, Questyme, Diamonds by Johar, Seven Yards, Green Molecule | Start a conversation |
| /partnerships/ | Compare delivery models | How much should we delegate? | Compare Shopify Engagement Models | Which Shopify engagement fits your team? | Scope and cadence of all three models | Advisory, Partnership, Ownership, Commerce Assessment, Experience | Explore a model |
| /partnerships/advisory/ | Technical consultancy | Can our developers keep delivery? | Shopify Technical Consultancy and Advisory | Shopify technical advisory | App decisions and 90-day roadmap | Partnerships, Partnership, Commerce Assessment, Questyme | Discuss Advisory |
| /partnerships/partnership/ | Ongoing development | Who builds, tests and approves changes? | Ongoing Shopify Development Support | Ongoing Shopify development support | Jewellery filters and variants | Partnerships, Ownership, Commerce Assessment, Diamonds by Johar | Discuss Partnership |
| /partnerships/ownership/ | Delegated operations | What can a named lead take over? | Shopify Platform Operations and Ownership | Shopify platform ownership | Responsibility map, runbook and escalation plan | Partnerships, Partnership, Questyme | Discuss ownership |
| /assessment/ | Storefront audit | What should we fix first? | Shopify Storefront Audit and Commerce Assessment | A Shopify storefront audit with a 90‑day roadmap | Six review areas, findings and readout | Partnerships, Advisory, Partnership, Diamonds by Johar, Green Molecule | Request an assessment |
| /experience/ | Evaluate experience | Which work is closest to ours? | Commerce Case Studies and Shopify Projects | Shopify and storefront case studies | Four projects with distinct roles | Partnerships, Commerce Assessment, Questyme, Diamonds by Johar, Seven Yards, Green Molecule | Compare engagements |
| /experience/questyme/ | B2B migration example | How do we preserve technical discovery? | Questyme’s WooCommerce to Shopify Migration | A B2B migration from WooCommerce to Shopify | SKU matching, filters and industry pages | Advisory, Commerce Assessment, Experience | Explore Advisory |
| /experience/diamonds-by-johar/ | Jewellery storefront rebuild | How do shoppers choose a variant on mobile? | Shopify Jewellery Rebuild for Diamonds by Johar | A Shopify rebuild for jewellery shoppers | Filters, swatches and galleries | Partnership, Commerce Assessment, Experience | Explore Partnership |
| /experience/seven-yards/ | Mobile collection design | How can campaign imagery lead to products? | Seven Yards Fashion Storefront Design | Shopping for sarees by occasion | Responsive occasion edits | Commerce Assessment, Experience | Explore the assessment |
| /experience/green-molecule/ | DTC product information | Which details belong near the buying decision? | Green Molecule DTC Storefront Design | Designing for a first home care order | Product information and checkout design | Commerce Assessment, Experience | Explore the assessment |

## What the site serves

The [Pages deployment](https://github.com/rish-a11y/nxtinfinity/actions/runs/47547746840) publishes this repository’s **main branch at / (root)** with a CNAME of nxtinfinity.com. The starting commit is af21d55. The local pages-dist folder contains the corresponding static files. GitHub Pages does not run the separate Next.js app, its SITE_INDEXABLE flag, or its API. Avoid copying the older local export over this root. Keep SITE_INDEXABLE=false on Next.js previews. No package manifest or TypeScript application is deployed from this repository. The separate local application could not install dependencies because registry.npmjs.org failed DNS resolution. Its npm tests, typecheck, lint and Next build remain unverified.

The [live baseline](https://github.com/rish-a11y/nxtinfinity/actions/runs/48899670093) on 12 December 2026 IST used GET requests with certificate verification. All 13 HTTPS canonical paths returned 200, an HTML noindex directive, a self-canonical and no JSON-LD. The response server was GitHub.com with text/html and UTF-8, max-age=600, no X-Robots-Tag and no Link header. Headings, links and content were available directly in the HTML. The work and partnerships footer links previously went to home fragments. The work archive lacked an obvious inbound path. The static files had no Open Graph metadata.

| Path | Original title before brand, or full home title | Description | HTML anchors |
| --- | --- | --- | ---: |
| / | NXT Infinity · Shopify technology leadership and delivery | Shared company summary | 27 |
| /assessment/ | Know what to fix first. | Shared company summary | 15 |
| /partnerships/partnership/ | Partnership | Shared company summary | 15 |
| /experience/questyme/ | From model number to purchase decision. | Catalogue scope with a count | 16 |

The robots file and sitemap both returned 404. The path /assessment redirected permanently to /assessment/. Plain HTTP at the apex returned 200. The www HTTPS certificate failed hostname verification. The Pages settings screen showed certificate provisioning and disabled HTTPS enforcement. Only the hosting and DNS configuration can finish these redirects.

## Search findings

These were English-language searches with market modifiers. They sample result types and buyer questions, without measuring local rank, search volume or country-specific personalisation.

- **US**. “Shopify technology partner” overlaps [Shopify’s partner programme](https://www.shopify.com/partners/blog/shopify-plus-apps) and agencies. Explain the role immediately and avoid implying certification. [Ongoing support comparisons](https://netalico.com/blogs/netalico-digest/what-ongoing-ecommerce-dev-support-fixes-apps-and-bugs-fast-in-the-us) make capacity and continuity relevant. Keep implementation on Partnership. [Performance guidance](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance) and [careers](https://www.shopify.com/careers) show the limits of broad help and job-oriented queries. Emphasise decisions and ownership.
- **UK**. [Technical advice](https://dave-shaw.co.uk/), [support retainers](https://www.verdantspark.co.uk/pages/shopify-support) and [store audits](https://ecomexpert.uk/services/store-audit/) address distinct buying stages. Explain the assessment readout, access and delivery boundary. [Migration services](https://glidemarketing.co.uk/shopify-migration/woocommerce-to-shopify/) compete with [self-service migration instructions](https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce). Use Questyme to show how SKU matching affects product discovery. Major migrations require separate scoping.
- **Hong Kong**. [Partner listings](https://www.shopify.com/uk/partners/directory/partner/wavecommerce) and [English speed guidance](https://www.shopify.com/hk-en/enterprise/blog/shopify-site-speed) mix local providers and platform education. No evidence supports distinct regional scope. Keep one en-GB site, no regional claims, no duplicate location pages or hreflang.
- [FiftyFWD](https://fiftyfwd.com/) leads with technology leadership and named commercial results. [Charle](https://www.charle.co.uk/services/support-and-maintenance/) separates support tasks and answers coverage questions alongside [specific builds](https://www.charle.co.uk/work/candy-kittens/). NXT Infinity shows the buyer who decides, implements, tests and approves. Project examples illustrate the work without attributing a particular engagement model or financial return to a client.

## Discovery and evidence

- [Google’s AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Bing’s guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a) and [Google’s sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) inform the visible answers, links and canonical URL set. The sitemap lists only the 11 priority pages. Privacy and terms remain accessible with noindex, follow. The [noindex directive](https://developers.google.com/search/docs/crawling-indexing/block-indexing) must be readable by crawlers.
- No training-specific restriction existed in robots.txt. Keep the default access unchanged. Search discovery includes Googlebot, Bingbot, OAI-SearchBot and Claude-SearchBot. GPTBot, ClaudeBot and Google-Extended are separate controls, with Google-Extended also covering specified grounding uses. Review [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) and [Google](https://developers.google.com/crawling/docs/google-extended) before changing policy.
- Organisation, website, page and visible breadcrumb data share stable identifiers. [Service](https://schema.org/Service) describes four offers. [Google’s search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) defines supported features. Valid vocabulary alone promises no search display. Questions are in ordinary HTML. No FAQ rich result, AI citation or search position is promised.
- Keep named project copy within the existing scope. Reconfirm clearance for names, links and artwork before release. Require source records and publication approval for counts, client quotes and measured outcomes. No revenue, conversion improvement, performance gain or third-party endorsement has been added. Seven Yards and Green Molecule describe design. No named operations engagement is implied.

## Release and verification

1. Review the HTML at the root and below assessment, partnerships, experience, privacy and terms. Also review style.css, site.js, robots.txt, sitemap.xml, .checks/ and .github/workflows/static-checks.yml. Leave CNAME and .nojekyll in place. The repository root is production-ready static content. Only the main branch publishes. Never connect a preview hostname to the raw production root.
2. For a private preview use the default build command below. Only share the preview directory behind access control. It omits CNAME and the sitemap and adds noindex, nofollow to every page. The browser audit uses a loopback server. Its email tests prevent the email client opening and verify only click actions. No email is sent.
3. Confirm certificate coverage for the apex and www. In DNS, check the www CNAME points to rish-a11y.github.io and verify the apex against [GitHub’s custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Keep the custom domain set to nxtinfinity.com. Enable **Enforce HTTPS** in Settings → Pages once available. Verify the HTTP and www paths redirect permanently to the HTTPS apex and preserve paths. Do not use HTML or JavaScript redirects.
4. Once release approval and evidence checks are complete, merge into main. Wait for the Pages deployment and the previous cache lifetime, then run the live check. Confirm 200 responses, one self-canonical per URL, indexable directives on 11 paths, no conflicting response header, two excluded legal pages and a readable XML sitemap. Verify the rendered mobile links and email recipients. Use Google URL Inspection, Bing URL Inspection and Rich Results Test on representative URLs. Submit the sitemap only in verified properties after deployment. If necessary revert the merge and check the prior deployment.

Run from the checkout with Python 3.11+, Chrome, Node, html5lib and Playwright installed as in the workflow.

```sh
output=$(mktemp -d)
node --check site.js
python3 .checks/build.py "$output/site" --production
python3 .checks/build.py "$output/preview"
python3 .checks/audit.py "$output/site" "$output/preview"
python3 .checks/vocabulary.py
python3 .checks/live.py
```

[The browser checks](https://github.com/rish-a11y/nxtinfinity/actions/runs/48900164028) passed for all 13 paths and both click paths. The audit checks the production and preview outputs, initial HTML, structured data relationships, assets, navigable links, all fragment targets, email destinations and layouts at 320, 390, 768 and 1440 pixels. The vocabulary check reads the published Schema.org vocabulary. Neither check replaces a rich-result eligibility test. Initial layout observations in a headless browser are lab checks. Use field data for LCP, INP and CLS when available.

## Measure qualified enquiries

No verified Search Console, Bing Webmaster Tools or analytics property was available for this review. No tracking vendor, new cookie, sitemap submission or indexing request was introduced. Missing observations are unknown, never zero. Preserve a pre-release export if a property is connected later.

| Review window | Metric | Source and interpretation |
| --- | --- | --- |
| Weekly | Indexed priority URLs out of 11, excluded reasons and selected canonical | Inspect each URL in Google and Bing separately. Keep legal pages out of the denominator. |
| Rolling 28 days vs previous 28 | Impressions, clicks, CTR and average position by US, UK and Hong Kong | Filter by country, landing page and non-brand query group in webmaster reports. Separate brand queries, case studies and commercial landing pages. |
| Rolling 28 days | Organic entry visits, CTA clicks and email clicks by commercial page | The document emits nxt:enquiry with action, intent and path. Connect a consent-aware listener to an approved analytics system before collecting. Use cta_click for contact navigation and mailto_click for opening an email draft. A click is never a lead. |
| Monthly | Received enquiries, qualified enquiries, fit calls and engagements | Deduplicate actual incoming conversations in the mailbox or CRM. Qualify an existing store or serious migration with a specific business problem, team capacity or ownership need, and a feasible next step. Record buyer country and self-reported source only when known. |
| Monthly | Identifiable AI referrals and resulting qualified enquiries | With consent, group known referrer hosts such as chatgpt.com, perplexity.ai, claude.ai and gemini.google.com separately. Exclude crawlers. Referrers can be stripped and AI answers can generate no click. Do not assign direct visits to AI or infer citations from referral counts. |
