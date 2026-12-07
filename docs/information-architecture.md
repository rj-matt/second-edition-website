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

- **Desktop:** the mark with the wordmark "second *edition*" (D67), then Approach · Services · About, then an outlined **Request an assessment →** button (D54, D57). Approach and Services link to sections on the homepage, and Work stays hidden. The header sits at the top of the page on the porcelain ground and scrolls away with it. On the homepage the hero artwork fades in just below it rather than lying behind the links (D61).
- **Under 960px:** the lockup and a **Menu** button only (D74).
- **On Home** the header bar leaves out the lockup, because the hero sets it at display size just below (D74). The phone menu still shows it. The menu opens a full-screen list ending in **Request a free assessment**, and on the homepage the hero's button is just below.
- **Footer:** a dark Stillwater band containing the lockup, descriptor and service area, an Explore list (Approach, Services, About, Contact, Free assessment), and a Contact column (email once it exists, a link to the contact form, and the legal pages once they exist). It's also where the Menu link goes when JavaScript is off.
- **Every page:** a skip link comes first.

## Page structures

**Home**, in order (Stillwater Phase 4, D61–D63):
1. Hero: "Designing your Digital Presence." and the lede "We integrate strategy, design and technology to shape how you are discovered, understood and experienced online." (D66, final), one action (Request a free assessment), and the hero planes artwork.
2. Presence (`#presence`), a deep band with straight edges: "Your reputation deserves a presence to match." beside its copy ("Every digital encounter shapes how people perceive your organization…", "We bring those experiences together."), over the five audience outcomes, Discover → Act, as one glass ribbon with a label under each point (D78).
3. Capabilities (`#services`): "The complete picture." with the six areas in a compact list beside six glass objects, one per area, shown together. Selecting an area brings its object up to fill the frame (D72) and shows a short blurb on what it covers (D74).
4. Approach (`#approach`): the four steps, Understand → Sustain, each with a picture of one glass form resolving (D72).
5. Free assessment (`#assessment`): "See what's possible.", linking to the assessment page, over the transformation demo: an invented bakery before and after a refresh, in its listing, homepage and inquiry form (D71). Below the approach since D76.
6. Ways to work (`#engagements`): the five engagements as packages: the Assessment first, on the deep ground, with the assessment action; Refresh, Transformation and Launch as projects; Care as ongoing (D76).
7. Commitments (`#ownership`): "Built for you. Owned by you." with the hallmark and the four commitments, centred.
8. Closing (`#audiences`): "Good work deserves to be seen.", who we work with, and the assessment action, signed with the mark cast in glass, cropped by the right edge, and flowing into the footer.

Selected work is left out until written permission is on file (D53). The partners section waits for bios.

**Assessment**, in order (Stillwater Phase 5, D64):
1. Hero: "See your presence the way others do.", the lede, one action to the form, and the test window.
2. What we look at (`#areas`): the five areas as ripples, in a deep band (D76).
3. What you'll receive (`#receive`): the summary's four parts, and what it isn't.
4. Going deeper (`#deeper`): the comprehensive assessment, quoted after the summary (no price).
5. Questions (`#questions`).
6. The request form (`#request`).

The sample summary preview waits for written permission (D41).

**Services:**
- Intro.
- The five engagements, each with the same four parts (who it's for, what's included, what you end up with, typical duration).
- The capabilities index.
- A platform-neutral statement.
- A closing call to action.

**Work:**
- An index, with real projects first and concept work labeled.
- Case studies in a fixed order: where they started, what we kept, what we changed, what happened next. Use real outcomes only, with written permission.

**About**, in order (Stillwater Phase 5, D64):
1. Hero: "A presence that reflects who you are."
2. The idea behind our name, in a deep band.
3. Different disciplines. One direction.
4. How we approach our work: the four principles.
5. A collaborative partnership, signed with the hallmark.
6. Based in the Bay Area.
7. Closing: "Start with a conversation.", flowing into the footer.

The partners, how we use AI and what we don't do wait for the partners' copy. The four commitments live on Home (D55).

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
