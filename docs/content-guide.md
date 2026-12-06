# Content guide

How either partner changes the site's words without touching code. This guide grows as content collections are built in M1 and M2. Sections marked *(M1)* or *(M2)* are placeholders until then.

## The basic routine

1. On GitHub, open the file you want to change and select the pencil (Edit) icon. Or ask Claude Code to make the change.
2. Choose **Create a new branch and start a pull request**.
3. Wait for the checks to pass and the preview link to appear on the pull request.
4. Open the preview, check the page on a phone, and ask the other partner to review it.
5. Merge. The change goes live within a minute or two.

## Where content lives

| Content | File |
| --- | --- |
| Engagements (services) | `src/content/services/*.md` |
| Case studies | `src/content/work/*.md` |
| Sample summary | `src/content/summaries/*.md` (a real assessment, anonymized: see below) |
| Page copy | The page's `.astro` file in `src/pages/` |

Each content file starts with a block of labeled fields (title, summary and so on). If a required field is missing or misspelled, the checks fail and say which one, so mistakes can't reach the live site. Entries marked `draft: true` never appear on the live site. A client case study can't be published unless `permissionOnFile: true` is set, which confirms written permission is on file; concept work uses `concept: true`.

## Case study template *(M2)*

Every case study follows the same order: where they started, what we kept, what we changed, and what happened next. Before publishing:

- Have **written permission** from the client, stored outside the repository.
- Make sure every outcome is real and confirmed by the client.
- Use a quote only if the client actually said it.
- Mark concept or self-initiated work with `concept: true`.

## Sample summary

The sample on `/assessment/sample` is a real preliminary summary, anonymized and shared with the organization's written permission (D41).

- **Never use the real name** in the file, in the repository or on the site. Set `publicLabel` to a description instead, for example "A church in Pleasant Hill, CA".
- **Remove anything that identifies them:** screenshots with names or logos, addresses, staff names, unusual details.
- **Get written permission first.** Set `permissionOnFile: true` only once written permission is on file, stored outside the repository. Until then the build won't publish it.
- **Label it on the page** as "A real assessment, shared with permission."
- **Keep the findings as they were.** Anonymizing removes names; it never improves or invents findings.

## Writing checklist

- Follow the voice guide in [brand-and-voice.md](brand-and-voice.md).
- Keep running text short and plain, and lead with what's working.
- Don't use superlatives, urgency or AI headlines.
- Give images alt text that says what the image shows and why it's there.
- Give each page its own search title (under 60 characters) and description (under 155).
