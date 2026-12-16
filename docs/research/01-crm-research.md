# CRM Research, Phase 1

Client: Leonel Raphael, independent residential and commercial broker, Montréal.
Goal of this phase: find out what to build, what to copy, and what to skip. No design or code yet.
Research date: 2026-12-16.

Sources are marked with links. Where a fact is from a vendor page or a primary government/platform page, that is noted. Where it is from a review site or blog, it is marked **(secondary)**.

---

## 1. Short answer

1. **Build a small, solo-agent CRM.** The big CRMs (Follow Up Boss, Lofty, Wise Agent) are built for teams and carry features Leonel does not need. Price and complexity are the main reasons agents drop them.
2. **The core screen should be a "Today" list**, not a dashboard. Each item says who, why, what happened last, and the one next step. This matches the main complaint across all tools: too much admin, too little "what do I do now."
3. **Automate the follow-up and the admin**, not the relationship. Automated emails must follow Canadian anti-spam rules (CASL) and Quebec privacy rules (Law 25).
4. **Write French-first emails and pages.** Quebec's language law (Bill 96) applies to commercial content.
5. **The website currently captures no leads.** The only contact path is a phone link. This is the biggest gap to fix first.
6. **Migrating from Wise Agent needs care with consent.** One user reports contacts had to opt in again after a move. Losing consent records would stop future emails.

---

## 2. Competitor and product analysis

### 2.1 Real estate CRMs

| Product | What it is | Price (primary source unless noted) | Notes |
|---|---|---|---|
| **Follow Up Boss (FUB)** | Lead-focused CRM for agents and teams. Strong on speed-to-lead and automated "Action Plans." | Grow: **$69/user/month** (or $58/user/month billed yearly). Calling is a $39/user add-on. Pro: $499/month for 10 users. Source: [followupboss.com/pricing](https://www.followupboss.com/pricing) (vendor page, fetched 2026-12-16). | Third-party sites disagree on tier names and prices ([G2](https://www.g2.com/products/follow-up-boss/pricing), [CostBench](https://www.costbench.com/software/real-estate-crm/follow-up-boss/)). Use the vendor page. Features Leonel would use: Smart Lists, Action Plans, call/text/email from one place, calendar and email sync, lead source reports. Free trial, no free plan. |
| **Lofty** | Real estate platform: CRM, IDX websites, ad management. | Not public. Quote-only, one-time implementation fee. Ad management fee is 20% of ad spend (15% for branding). Source: [Capterra](https://capterra.com/p/157457/Lofty/) **(secondary)**. | Recurring complaints: opaque pricing, add-on fees that inflate the total, and slow support ([TechRadar UK review](https://www.techradar.com/uk/reviews/chime-crm-review) **(secondary)**; [Capterra reviews](https://www.capterra.com/p/157457/Lofty/reviews?page=2) **(secondary)**). Overall sentiment on Capterra is mostly positive (about 71% positive across 125 reviews). |
| **Wise Agent** (Leonel's current CRM) | Long-running agent CRM with email marketing and transaction templates. | Not checked. | Complaints cluster on: slow support after updates, dated look, learning curve, and email limits (daily send caps, deliverability). Capterra ratings are high (~90% positive), but many reviews are from 2018–2019. G2 is lower (3.6/5 from 15 reviews). Sources: [Capterra](https://www.capterra.com/p/20680/The-Wise-Agent/reviews/) **(secondary)**; [Software Advice](https://www.softwareadvice.com/crm/wise-agent-profile/reviews/) **(secondary)**; [G2](https://www.g2.com/products/wise-agent/reviews) **(secondary)**. |

**What to take from these:**
- **Take from FUB:** Smart Lists (saved filters) and Action Plans (a set of timed steps that run after a lead comes in). Speed to first contact matters most for new leads.
- **Avoid from Lofty:** quote-only pricing and add-on creep. Leonel should know the monthly cost up front.
- **Avoid from Wise Agent:** a cluttered interface and email tools that are harder to use than they should be.

### 2.2 Modern general-purpose CRMs

| Product | Price (vendor page) | Relevance |
|---|---|---|
| **Attio** ([source](https://www.attio.com/pricing)) | Free: $0 (up to 3 seats). Plus: $40/mo per workspace billed yearly ($50 monthly). Pro: $100/mo billed yearly. | Flexible data model and automatic capture from email and calendar. Good design reference. Too flexible for Leonel: he needs fixed fields and a fixed daily flow. |
| **Folk** ([source](https://www.folk.app/pricing)) | Standard: $24/user/mo billed yearly. Premium: $48. | Simple contact-first CRM with email and calendar sync. Good reference for clean contact pages. |
| **Pipedrive** | Not checked. The vendor page blocked our fetch. | Deal-pipeline model is strong for buyer and seller pipelines. Reference only. |

**Lesson:** Modern general CRMs show that a clean contact page with auto-captured email and calendar history works well. They also show that a flexible system needs setup. Leonel should not have to set one up.

### 2.3 Lateral references (outside real estate)

| Product | What to borrow | Source |
|---|---|---|
| **Superhuman** (email) | **Split inbox:** sort mail into groups (for example, "Important," "Calendar"). **Batch triage:** clear the inbox in a few set sessions a day instead of all day. | [Superhuman split inbox](https://help.superhuman.com/article/441-splits); [Superhuman triage guide](https://blog.superhuman.com/email-triage/) **(secondary search summary)** |
| **Linear** (task tracking) | Fast, keyboard-first lists with a triage step where new items are reviewed before they enter the work queue. | **Not verified in this phase.** Search returned no usable Linear material. Verify before design. |
| **Calendly** (scheduling) | Share an availability link so clients book their own viewing or call. | **Not verified in this phase.** Search returned only a heading. Verify before design. |
| **Apple Mail/Contacts** (simplicity) | One clear default view. Hide what is not needed. | Design principle; not researched in depth here. |

**Lateral takeaway:** Leonel does not need a full inbox. He needs a **"Today" queue** (triage, batched), a **booking link** (removes back-and-forth), and **one-tap next actions**.

---

## 3. What agents struggle with (adoption)

Sources: [Form Simplicity on agent CRM resistance](https://www.formsimplicity.com/blog/overcome-agent-resistance-to-crms/) **(secondary)**; [Inman 2015 tech survey](https://webassets.inman.com/wp-content/uploads/2015/01/Special-Report-TechSurvey.pdf) **(old, 2015)**; [Radius on low CRM adoption](https://www.radiusagent.com/blog/the-cost-of-low-crm-adoption) **(vendor blog)**.

- **Time.** The top reason agents give for not using a CRM is lack of time. Logging each call feels like a second job.
- **Poor fit with the day.** If the CRM is a separate step, agents skip it.
- **Low perceived value.** "I didn't see the value" is a common answer.
- **Learning curve and training.** Agents won't learn a tool they don't have time to learn.
- **Adoption numbers conflict.** Sources range from about 21% to about 40% of agents rarely or never using a CRM, depending on how the question is asked. Treat these as rough. The consistent message is that owning a CRM is different from using it.

**Implication for Leonel:** The CRM must save time from day one, or he will go back to his phone and notes.

---

## 4. Leonel's market and channels

- **Quebec listings run through Centris**, not only Realtor.ca. Centris is Quebec's MLS. Some Montréal listings do not appear on Realtor.ca ([Centris](https://www.centris.ca/en/realestatebrokersqc); [Inman](https://inman.com/wire/montreal-sellers-anxious-listings-wont-appear-on-realtor-ca) **(news, date unclear)**). **Implication:** do not promise listing sync. Centris data access is limited (see [Repliers](https://help.repliers.com/en/article/accessing-real-estate-listing-data-in-quebec-5xl37f/) **(secondary)**).
- **Market context.** The Centris stats in the site's planner tool (Plateau, Sud-Ouest, Rosemont, Ville-Marie) show mean days on market between 33 and 90 depending on area and price band (Centris stats, four quarters to Sept 2026, as loaded in the website's `planner.js`). This is useful for follow-up timing, not a CRM feature by itself.
- **Quebec transfer-tax calculator** on the site. It collects no data yet.

---

## 5. Leonel's journey and where leads are lost

Based on the website and standard brokerage practice (no interview yet with Leonel; to confirm).

```
Ad or search → website / phone / Facebook lead → first contact → meeting or visit
→ offer/mandate → conditions → closing → review request → referral → past-client nurture
```

**Likely leak points (to confirm with Leonel):**
1. **Website visitors leave with no capture.** The site has only phone links. The planner (`planner.js` in the website zip the client shared) asks "What would you like from Leonel?" but sends nothing anywhere (no fetch, form, or email code found).
2. **Facebook leads sit in Meta's Lead Ads inbox** until someone checks it. Meta's webhook can push new leads in near real time (see Section 6).
3. **Slow first response.** Speed matters most for new leads.
4. **Missed follow-up dates** after a "not now" answer.
5. **No review request** after closing.
6. **No referral follow-up** with past clients.

**Admin that piles up:** logging calls, updating status, sending the same email, booking visits, tracking which source a lead came from, and keeping records (OACIQ requires records; see Section 7).

**Decisions that need Leonel:** pricing, how to phrase a sensitive conversation, whether to take a lead, when to stop following up.

**Can be automated:** first reply (within minutes), reminders, review request, nurture emails, lead source tags, duplicate checks.

---

## 6. Technical findings

### 6.1 Facebook Lead Ads → CRM (Meta, primary)
Source: [Meta Webhooks for Lead Ads for CRM](https://developers.facebook.com/docs/marketing-api/guides/lead-ads/quickstart/webhooks-integration) (fetched 2026-12-16).

- The app subscribes to the **leadgen** webhook for the Facebook Page.
- Meta sends a `leadgen_id`. The app then calls the Graph API to get the lead's details.
- Permissions needed include `pages_read_engagement`, `pages_manage_metadata`, `pages_show_list`, `ads_management`, `lead_retrieval`. A Page access token from Leonel (or whoever has the ADVERTISE task) is required.
- **Leonel's existing campaigns are not changed.** This integration only reads new leads. Keep Ads Manager settings as they are.
- Meta recommends storing the Meta Lead ID to avoid duplicates.

**Practical note:** Meta's app review and token setup are the slowest part. Plan a few days for that.

### 6.2 Website lead capture
Nothing to research further: a form posting to our own backend is enough. Needs a privacy notice, French/English labels, and consent checkbox for marketing emails (see CASL below).

### 6.3 Email and consent
- **CASL (Canada's anti-spam law)** requires consent before sending commercial emails. Consent can be express or implied. Implied consent expires. Every marketing email needs sender ID and a working unsubscribe link. The sender must be able to prove consent. Source: [ISED, "Getting consent to send email"](https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/node/7) (government, fetched 2026-12-16). Details on exemptions (for example, transactional messages) came only from secondary sources. **Verify with a lawyer or CREA's full guidance before sending automated nurture emails.**
- **Consent records must travel with contacts.** This is why the Wise Agent migration matters (Section 2.1).

### 6.4 Records and privacy (Quebec)
- **OACIQ** (Quebec's real estate regulator) requires brokers to keep records, generally for **6 years after final closing**, and can audit them. A CRM may be part of what is audited. Sources: [OACIQ records guideline](https://www.oaciq.com/en/broker/guidelines/guideline-keeping-using-and-conserving-records-books-accounts-and-registers/); [OACIQ Law 25 guidance](https://oaciq.com/en/broker/guidelines/guideline-privacy-protection/actions-to-be-taken-to-comply-with-bill-25-personal-information).
- **Law 25** (Quebec privacy law) asks for **collect only what is needed** (OACIQ's example: a seller's gender is not needed), a clear notice when collecting, and the right to get your data in a usable format. Hosting and vendor contracts are not covered by these sources; check them.

### 6.5 Google reviews
Source: [Google Business Profile: tips to get more reviews](https://support.google.com/business/answer/3474122?hl=en) (fetched 2026-12-16).
- **Allowed:** send customers a Google review link or QR code.
- **Not allowed:** offering any incentive (gift, discount) for a review. Google calls this fake and misleading content, and it can lead to profile restrictions.
- **Risky:** asking only happy clients (review gating). Secondary source: [BrightLocal](https://brightlocal.com/learn/review-platform-guidelines/).
- **Design rule:** send the review request to every closed client, the same way, with no incentive.

### 6.6 Language (Quebec)
Bill 96 changed rules for commercial content. Search summary: commercial advertising and public signs must be in French, with other languages only if French is "markedly predominant." Consumer-facing websites and contracts must be translated for businesses with a Quebec establishment. Sources: [McCarthy Tétrault, language in business 2026](https://www.mccarthy.ca/en/insights/publications/language-doing-business-in-canada-2026) **(law-firm summary)**; [CFIB on Bill 96](https://cfib-fcei.ca/en/site/qc-law-14-bill-96) **(secondary)**. **No source confirmed how this applies to real estate listings or brokerage contracts.** Check with the OQLF or a lawyer.

**Design rule:** emails and templates are French first, with English available. Leonel's site already has both languages and a Kreyòl link, which we should keep in mind.

---

## 7. Feature priorities (proposed, for your approval)

Scoring for time saved, conversion, and risk. Only the top items are in the first build.

### Must have (week 1)
1. **Today queue:** who to call, why, last note, one-tap next action.
2. **Lead capture:** Facebook Lead Ads webhook and website form. Source tag on every lead. Duplicate check.
3. **Click-to-call and one-tap outcome:** log the call result and next date in under 10 seconds.
4. **Follow-up reminders** and a simple task list.
5. **Contact page:** timeline of calls, emails, notes, visits.
6. **Buyer and seller pipelines** (simple stages).
7. **Consent and unsubscribe** on every contact.
8. **Import** from Wise Agent (CSV), including consent fields.

### Should have (week 2)
9. Appointment and visit booking (shared availability link).
10. Automated follow-up emails in French and English, with review (not auto-send) for the first month.
11. Google review request link, sent to all closed clients.
12. Simple conversion report: leads by source, lead-to-client rate.

### Cut or defer
- Dialers, call recording, power dialing (not needed for Leonel's volume).
- Full email marketing suite.
- Custom objects and deep reporting.
- Listing sync with Centris (no reliable access).
- Team features and permissions (solo broker).

### AI (only where it saves time)
| Idea | Time saved | Reliability | Cost | Verdict |
|---|---|---|---|---|
| Extract follow-up date from a note ("call back Thursday") | High | High | Low | **Do first** |
| Voice note to structured note | High | Medium (needs review) | Medium | **Phase 2** |
| Pre-call summary of client history | Medium | High | Low | **Phase 2** |
| Draft personalized email | Medium | Medium | Low | **Phase 2, always reviewed by Leonel** |
| Spot neglected leads | Medium | High (rules first) | Low | **Start with simple rules, not AI** |

---

## 8. Build vs. buy (cost view)

- **Buy FUB Grow:** about $69 per month for Leonel alone, plus $39 per month if he wants calling. About **$1,300/year** before any taxes. Less control over the design and workflow than a custom build.
- **Buy Folk Standard:** $24/user/month billed yearly, about **$290/year**. Not built for real estate, so the day view would need setup.
- **Build a small CRM:** hosting, database, and an email sending service. These are my rough estimates, not sourced prices: likely a few dollars to about $25 a month at Leonel's volume. Main cost is build time, not licenses.
- **Recommendation:** build, since you asked for it. Keep the scope to the "must have" list. Re-check cost once the build is done.

Exact hosting and email costs will be in the build phase.

---

## 9. Conflicts, gaps, and what could change the plan

| Topic | Conflict or gap | What would settle it |
|---|---|---|
| FUB price tiers | Vendor page vs. third-party sites differ | Vendor page (used here) |
| Agent CRM adoption rate | Sources range 21%–40% | NAR's own survey |
| CASL exemptions | Only secondary summaries found | CRTC guidance or lawyer |
| Bill 96 for real estate | No source on brokerage docs | OQLF or Quebec lawyer |
| Centris access | Terms not fully read | Centris / Competition Bureau documents |
| Linear and Calendly | Not verified | Follow-up search if we use their ideas |
| Pipedrive pricing | Page blocked | Retry later |

**Things only Leonel can tell us:**
1. How Facebook leads come in today (Instant Forms or other).
2. Whether Wise Agent can export contacts, notes, and consent fields.
3. What he does first when a lead calls (his real routine).
4. His phone system (for click-to-call).
5. Whether he wants his own Google Workspace email for sending.

---

## 10. Recommended next step

Approve or change three things:
1. Build a solo-agent CRM centered on the **Today queue**.
2. Start with the **must-have list** (Section 7).
3. Use **French-first** templates, with consent and unsubscribe on every marketing email.

After approval I will design the screens (phase 4), set the architecture (phase 5), and build (phase 6).

---

## Method and access log

- Web searches: 12 queries (standard mode).
- Primary pages fetched (text extracted with curl): FUB pricing, Folk pricing, Attio pricing, Google Business Profile help, Meta leadgen webhook docs, ISED consent page.
- Local files read: the website zip shared by the client (`index.html`, `en/index.html`, `planner.js`, `site.js`).
- Not fetched: Pipedrive (blocked), CRTC FAQ (blocked), Linear, Calendly, Wise Agent vendor pricing.
- No code was written in this phase.
