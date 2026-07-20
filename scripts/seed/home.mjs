import { upsertBySlug, uploadMedia, api, q } from "./lib.mjs";

export const HOME = {
  title: "Home",
  slug: "home",
  showHeader: true,
  showFooter: true,
  showNewsletter: true,
  seo: {
    metaTitle: "Open Jar — Home",
    metaDescription: "Welcome to Open Jar.",
  },
  blocks: [
    {
      __component: "blocks.hero",
      spacing: {
        top: { desktop: 4, tablet: 3, mobile: 2 },
        // bottom = 0: the hero→image gap is set entirely by the image's top
        // padding below, so it reads as a single controllable value (80px).
        bottom: { desktop: 0, tablet: 0, mobile: 0 },
      },
      badge: "Introducing Open Jar",
      badgeVersion: "1.0",
      badgeIcon: "sparkle",
      title: "Every post makes the next one smarter.",
      titleTag: "h1",
      description:
        "Open Jar plans, briefs, and creates your content — every word and pixel on brand. Then it reads the results from your socials, Google Ads, and Semrush, and builds your next brief on what actually worked. You review, tweak, ship. It learns.",
      finePrint:
        "Early access is limited — the first testers shape what we build. Free to test, no credit card.",
      buttons: [
        {
          label: "Get early access",
          href: "#early-access",
          variant: "primary",
          size: "lg",
          roundness: "round",
          iconName: "arrow-right",
          iconPosition: "right",
        },
      ],
    },
  ],
};

export async function seedHome() {
  // Upload (or reuse) the images, then reference them by id.
  const previewId = await uploadMedia("home-hero-preview.png");
  const boardId = await uploadMedia("home-problem-board.png");
  const featureId = await uploadMedia("home-bento-feature.png");
  // One distinct image per "how it works" grid card (1..6).
  const stepIds = [];
  for (let i = 1; i <= 6; i++) {
    stepIds.push(await uploadMedia(`home-step-${i}.png`));
  }
  // Icon-row image per compare panel.
  const compare1Id = await uploadMedia("home-compare-1.png");
  const compare2Id = await uploadMedia("home-compare-2.png");

  // Spacing (rem; desktop = the exact px requested, tablet/mobile scaled down).
  const data = {
    ...HOME,
    blocks: [
      ...HOME.blocks,
      {
        __component: "blocks.image",
        spacing: {
          // 80px gap below the hero (hero bottom is 0).
          top: { desktop: 5, tablet: 5, mobile: 5 },
          // 90px below this image (→ gap to the heading).
          bottom: { desktop: 5.625, tablet: 4.5, mobile: 3.5 },
        },
        image: {
          media: previewId,
          alt: "Open Jar product preview",
        },
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 112px above the heading, 64px below (→ gap to the board image).
          top: { desktop: 7, tablet: 5.5, mobile: 4 },
          bottom: { desktop: 4, tablet: 3, mobile: 2.5 },
        },
        anchorId: "the-problem",
        layout: "split",
        align: "left",
        eyebrow: "The problem",
        title: '"Marketing" has become tab-hopping until noon.',
        titleTag: "h2",
        titleSize: "xl",
        body:
          "Check social. Open Sprout to pull the numbers. Squint at what's working. Update the plan. Write a brief for the team. Check your keywords. Figure out which blog is due. Six tools, six logins, and 90 minutes gone before you've made a single thing.\n\nSo you do what everyone does now: you paste it all into ChatGPT and hope. It hands you something beige and off-brand, so you rewrite half of it — or post and guess. You never really find out what worked, the learning never makes it into the next brief, and your competitor somehow seems to know.",
      },
      {
        __component: "blocks.image",
        spacing: {
          // top 0 (gap above comes from the heading's 64px bottom).
          top: { desktop: 0, tablet: 0, mobile: 0 },
          // 112px below the board image (adds to the next heading's 112px top).
          bottom: { desktop: 7, tablet: 5.5, mobile: 4 },
        },
        image: {
          media: boardId,
          alt: "Open Jar workspace — threads and board",
        },
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 112px above, 64px below.
          top: { desktop: 7, tablet: 5.5, mobile: 4 },
          bottom: { desktop: 4, tablet: 3, mobile: 2.5 },
        },
        anchorId: "how-it-works",
        layout: "stacked",
        align: "center",
        eyebrow: "The loop",
        title:
          'From "I need something" to "it\'s working", and then it goes again.',
        titleTag: "h2",
        titleSize: "xl",
      },
      {
        __component: "blocks.grid",
        spacing: {
          // top 0 (gap above comes from the heading's 64px bottom); 24px below.
          top: { desktop: 0, tablet: 0, mobile: 0 },
          bottom: { desktop: 1.5, tablet: 1.5, mobile: 1.5 },
        },
        numbered: true,
        columns: "3",
        cards: [
          {
            image: { media: stepIds[0], alt: "" },
            title: "Say it",
            description:
              'Type it the way you\'d say it to a teammate: "I need three LinkedIn posts about our new feature." No forms. No fields.',
          },
          {
            image: { media: stepIds[1], alt: "" },
            title: "It briefs",
            description:
              "Open Jar asks sharp questions back, then turns your rough ask into a tight, brand-aware brief you can see and edit.",
          },
          {
            image: { media: stepIds[2], alt: "" },
            title: "It creates",
            description:
              "Previews first, then finished assets that look like you made them.",
          },
          {
            image: { media: stepIds[3], alt: "" },
            title: "Your team's in it",
            badge: "Coming next",
            description:
              "Assign any brief, or any step of it: check the copy, update the creative, approve and schedule. Handoffs live on the brief, not in Slack.",
          },
          {
            image: { media: stepIds[4], alt: "" },
            title: "It ships",
            description:
              "Approved work lands on the calendar and goes out on schedule.",
          },
          {
            image: { media: stepIds[5], alt: "" },
            title: "Then it learns",
            badge: "Coming next",
            description:
              "Open Jar reads what performed, what is trending, and what competitors did. The next brief starts smarter than the last.",
          },
        ],
      },
      {
        __component: "blocks.note",
        spacing: {
          top: { desktop: 0, tablet: 0, mobile: 0 },
          // 112px below the note.
          bottom: { desktop: 7, tablet: 5.5, mobile: 4 },
        },
        align: "center",
        icon: "shield-check",
        text: "You are always in control. Open Jar drafts, you decide. Nothing goes out without your say-so, and there is nothing to learn but how to type.",
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 112px above, 48px below.
          top: { desktop: 7, tablet: 5.5, mobile: 4 },
          bottom: { desktop: 3, tablet: 2.5, mobile: 2 },
        },
        anchorId: "the-engine",
        layout: "stacked",
        align: "left",
        eyebrow: "The engine",
        title: "This is the part other tools can't do.",
        titleTag: "h2",
        titleSize: "xl",
      },
      {
        __component: "blocks.bento",
        spacing: {
          top: { desktop: 0, tablet: 0, mobile: 0 },
          // 80px below the bento.
          bottom: { desktop: 5, tablet: 4, mobile: 3 },
        },
        items: [
          {
            status: "In early access",
            statusTone: "brand",
            title: "A brief that actually gets you.",
            description:
              "Open Jar interviews you like a senior strategist — one sharp question at a time, not a giant form. The brief is shaped by your Open Brand and what actually performed, and it's yours to read and edit, not hidden in the machine.",
            image: { media: featureId, alt: "Open Jar brief workspace" },
          },
          {
            status: "In early access",
            statusTone: "brand",
            title: "It already knows your brand.",
            description:
              "Open Brand holds your colors, voice, pillars, and rules in one living profile — enforced at creation, not just stored. It's why the brief gets you and the work looks like you.",
          },
          {
            status: "In early access",
            statusTone: "brand",
            title: "Work that looks like you made it.",
            description:
              "Everything runs through your brand, and you approve every word before it goes anywhere. On-brand is not a setting you toggle. It is the default.",
          },
          {
            status: "In early access",
            statusTone: "brand",
            title: "References that become direction.",
            description:
              "Drop in a reference and Open Jar folds the look, feel, and intent straight into the brief.",
          },
          {
            // Last cell (col 3, row 2, number 05) — the only "Coming next" item.
            status: "Coming next",
            statusTone: "outline",
            title: "It watches the scoreboard so you don't have to.",
            description:
              "One dashboard: what's performing, what's trending, and what competitors are doing — pulled live from your socials, Google Ads, and Semrush — folded straight into your next brief. The loop closes itself.",
          },
        ],
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 80px above, 0 below.
          top: { desktop: 5, tablet: 4, mobile: 3 },
          bottom: { desktop: 0, tablet: 0, mobile: 0 },
        },
        layout: "split",
        align: "left",
        eyebrow: "Your marketing, handled",
        title: "And then it runs your day around it.",
        titleTag: "h2",
        titleSize: "xl",
        badge: "Coming next, early testers shape it",
      },
      {
        __component: "blocks.def-list",
        spacing: {
          // 48px above; 80px below.
          top: { desktop: 3, tablet: 2.5, mobile: 2 },
          bottom: { desktop: 5, tablet: 4, mobile: 3 },
        },
        rows: [
          {
            term: "The Daily Brief",
            description:
              "Overnight, Open Jar checked your metrics, adjusted your mix, and drafted your day. Review, tweak, schedule in a click.",
          },
          {
            term: "Calendar & Scheduling",
            description:
              "Every approved brief flows into a full-month content calendar. Publish straight from it: no export, no copy-paste.",
          },
          {
            term: "Quality Check",
            description:
              "Reopen any brief and run work from anywhere against it. Your brief becomes the quality bar.",
          },
          {
            term: "Bring Your Team In",
            description:
              "Invite your team and assign any brief, or any step of it: check the copy, update the creative, approve and schedule. Everyone sees the same plan, knows what is theirs, and knows what is next.",
          },
          {
            term: "Every Client, One Place",
            description:
              "Every brand gets its own Open Brand, plan, calendar, and dashboard. One workspace, no crossed wires.",
          },
        ],
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 112px above, 0 below.
          top: { desktop: 7, tablet: 5.5, mobile: 4 },
          bottom: { desktop: 0, tablet: 0, mobile: 0 },
        },
        anchorId: "why-one-place",
        layout: "stacked",
        align: "center",
        eyebrow: "Why one place",
        title: "You could build this yourself. With six tools and a lot of duct tape.",
        titleTag: "h2",
        titleSize: "xl",
        body: "Open Jar replaces the tools you do the work in: ChatGPT-for-drafts, scheduler, spreadsheet calendar, brand PDF, scattered docs. It plugs into the ones that hold your data: socials, Google Ads, Semrush. One place. One price. And it gets smarter every week — because none of those separate tools remembers what the others learned.",
      },
      {
        __component: "blocks.compare",
        spacing: {
          // 48px above, 112px below.
          top: { desktop: 3, tablet: 2.5, mobile: 2 },
          bottom: { desktop: 7, tablet: 5.5, mobile: 4 },
        },
        panels: [
          {
            title: "6 tools, 6 prices, manual everything",
            image: { media: compare1Id, alt: "AI draft chat, scheduler, calendar, brand PDF, scattered docs" },
            items:
              "Rebrief in every tool\nLearning lives in screenshots\nBrand drifts between hands",
          },
          {
            title: "1 place, 1 price, brand and learning",
            image: { media: compare2Id, alt: "Integrations, socials, Google Ads, Semrush, GA" },
            items:
              "Open Brand profile, loaded into every brief\nBrief to draft to approve to ship, one thread\nSignals fold into the next brief",
          },
        ],
      },
      {
        __component: "blocks.section-heading",
        spacing: {
          // 112px above, 0 below.
          top: { desktop: 7, tablet: 5.5, mobile: 4 },
          bottom: { desktop: 0, tablet: 0, mobile: 0 },
        },
        layout: "split",
        align: "left",
        eyebrow: "Who it's for",
        title: "Built for the marketer doing the work of five.",
        titleTag: "h2",
        titleSize: "xl",
        body: "- Solo marketing managers\n- Small marketing teams\n- Agencies juggling a dozen brands\n- Multi-property teams that can't afford crossed wires",
      },
      {
        __component: "blocks.quotes",
        spacing: {
          // 48px above, 60px below.
          top: { desktop: 3, tablet: 2.5, mobile: 2 },
          bottom: { desktop: 3.75, tablet: 3, mobile: 2.5 },
        },
        items: [
          {
            quote:
              '"AI moved the bottleneck. It did not close it. It used to be headcount. Now it is keeping all that output on-brand."',
            author: "Marketing leader, B2B cybersecurity",
          },
          {
            quote:
              '"My CEO makes great social posts with AI in three prompts. That is the problem. Nobody can keep them on-brand."',
            author: "Head of Marketing, SaaS",
          },
          {
            quote: '"We need creative in two days. We get it in two weeks."',
            author: "Marketing ops lead, 35-property portfolio",
          },
        ],
      },
      {
        __component: "blocks.cta",
        spacing: {
          // 96px above and below.
          top: { desktop: 6, tablet: 5, mobile: 4 },
          bottom: { desktop: 6, tablet: 5, mobile: 4 },
        },
        anchorId: "early-access",
        heading: "Be first in Open Jar.",
        // Manual line break after "tools" to match the Figma layout (714:266).
        subhead:
          "Free to test. No credit card. Connects to the tools\nyou already use. Your brand, your data, your call.",
        placeholder: "you@yourbrand.com",
        buttonLabel: "Get early access",
        buttonHref: "/signup",
        // The legal consent line below the form is rendered by the HubSpot embed
        // itself (its consent field) — don't duplicate it here.
        finePrint: "",
        ssoLabel: "Or continue with SSO",
        // SSO link is hidden until a real login/SSO destination exists. Flip
        // showSso on and set ssoHref (in Strapi admin) when it's ready.
        ssoHref: "",
        showSso: false,
        // HubSpot embedded form config (frontend has the same values as a
        // built-in fallback, so mock/no-Strapi still renders the form).
        hubspotPortalId: "8103720",
        hubspotFormId: "4557956a-0f67-49b6-921a-593e9be4a18d",
        hubspotRegion: "na1",
      },
    ],
  };

  console.log("-", await upsertBySlug("pages", data));
  const check = await api("GET", `/pages?${q({ "filters[slug][$eq]": "home" })}`);
  console.log(
    `  verify: home count=${check.data?.length}, publishedAt=${check.data?.[0]?.publishedAt}`,
  );
}
