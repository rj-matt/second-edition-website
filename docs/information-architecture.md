# Information architecture

A multipage site with a narrative homepage. Full wireframes are in the planning blueprint. This document is the reference for building.

## Sitemap

| Route | Page | Stage |
| --- | --- | --- |
| `/` | Home | 1 |
| `/assessment` | Free assessment (with the request form) | 1 |
| `/assessment/sample` | Sample summary (a real assessment, anonymized, shared with permission) | 1 |
| `/request-received` | Request received (D48) | 1 |
| `/services` | Five engagements plus "What we work on" | 1 |
| `/work` | Work index | 1 |
| `/work/[client]` | Case studies (2–3) | 1 |
| `/about` | Partners, the name, commitments, AI stance, boundaries | 1 |
| `/contact` | General contact form | 1 |
| `/privacy`, `/accessibility`, 404 | Utility pages | 1 |
| `/services/[name]` | Individual service pages | 2 |
| `/for/[audience]` | Audience pages | 2 |
| `/notes` | Notes or guides, if publishing regularly | 2 |
| `/assessment/check` | Interactive self-check | 2 |

## Navigation

- **Desktop:** the monogram with the lowercase wordmark "second edition", then Approach · Services · About, then an outlined **Request an assessment ↗** button (D54, D57). Approach and Services link to sections on the homepage, and Work stays hidden. The header sits at the top of the page and scrolls away with it; on the homepage it will lie over the hero artwork (Phase 4).
- **Under 960px:** the lockup, the assessment button (shortened to "assessment ↗" under 520px, keeping "Request an assessment" as its accessible name) and a **Menu** button. The menu opens a full-screen list. The assessment button is never hidden inside the menu.
- **Footer:** a dark Stillwater band containing the lockup, descriptor and service area, an Explore list (Approach, Services, About, Contact, Free assessment), and a Contact column (email once it exists, a link to the contact form, and the legal pages once they exist). It's also where the Menu link goes when JavaScript is off.
- **Every page:** a skip link comes first.

## Page structures

**Home**, in order:
1. Hero: "Bring the quality of your work into view.", a lede, the primary and secondary actions, and the test-window figure.
2. Recognition: three common situations.
3. How it works: three numbered steps.
4. What we look at: the five stages as a report list.
5. Ways to work with us: the five engagements.
6. Selected work: real projects, or the sample summary until they're approved.
7. Commitments.
8. Who we work with.
9. The two partners.
10. A closing call to action: "Start with a test window."

**Assessment**, in order:
1. Hero.
2. What you'll receive.
3. What we look at.
4. What it doesn't include (no scores, no full technical audit, no design work, no sales pressure).
5. A preview of the sample summary.
6. The paid comprehensive assessment (quoted, no price).
7. FAQ.
8. The request form.

**Services:**
- Intro.
- The five engagements, each with the same four parts (who it's for, what's included, what you end up with, typical duration).
- The capabilities index.
- A platform-neutral statement.
- A closing call to action.

**Work:**
- An index, with real projects first and concept work labeled.
- Case studies in a fixed order: where they started, what we kept, what we changed, what happened next. Use real outcomes only, with written permission.

**About:**
- The name and tagline.
- The partners.
- The four commitments.
- How we use AI.
- What we don't do.

## Assessment request form

| Field | Required | Notes |
| --- | --- | --- |
| Your name | Yes | |
| Email | Yes | |
| Organization name | Yes | |
| Type of organization | Yes | Local service · Shop or restaurant · Church or faith community · Nonprofit · Professional practice · Other |
| Website | No | "If you have one" |
| City or area | Yes | |
| Other places people find you | No | Google listing, social, directories |
| What do you most want people to do after finding you? | Yes | |
| What's most frustrating right now? | No | |
| Timing | Yes | Just exploring · In the next 3 months · Sooner |
| Consent checkbox | Yes | Links to the privacy policy |

The form doesn't ask for a budget, phone number or text-message consent. There's also a hidden honeypot field and a Turnstile check.

## Request flow

1. **Submit:** the request is saved to D1, then two emails go out (the notification to the studio and a copy to the visitor). The visitor is redirected to `/request-received`.
2. **Triage within 1 business day:** check fit, then send a personal note, a referral or a decline.
3. **Review and summary within 5 business days (proposed):** a 60–90 minute review using the sample template. The second partner checks it before it's sent.
4. **Optional call:** offered through a booking link.
5. **One follow-up** after 7 days if there's no reply.
