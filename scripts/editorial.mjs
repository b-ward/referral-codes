export const categories = [
  { slug: 'food', name: 'Food', title: 'Food delivery referral codes & first-order offers', intro: 'Compare food-delivery invitations by the discount you receive and what you must spend. Check minimum order values, delivery charges, excluded items and account eligibility before ordering.', checks: ['Compare the final checkout total, including delivery and service fees.', 'Check whether a discount applies to one order or several orders.', 'Read the specific guide for minimum spend, qualifying items and expiry.'] },
  { slug: 'home', name: 'Home', title: 'Energy & mobile referral offers', intro: 'Compare energy and mobile invitations alongside the ongoing price and service you need. A one-off reward should be considered with the tariff, contract and eligibility conditions.', checks: ['Compare the ongoing tariff or plan cost, not just the referral reward.', 'Check whether credit goes to your account or is paid as cash.', 'Read any switching, activation, payment and contract requirements.'] },
  { slug: 'money', name: 'Money', title: 'Money app, banking & investing referral offers', intro: 'Compare who benefits, what you must do and whether an offer suits your needs. Some invitations reward only the referrer, and some financial products involve fees or investment risk.', checks: ['Check whether the visitor receives any reward; some invitations benefit only the referrer.', 'Review fees, deposit or spending requirements and qualifying deadlines.', 'Investments can fall in value. A referral reward is not a reason to take a risk you would otherwise avoid.'] }
];

export const practicalGuides = [
  { slug: 'referral-links-vs-promo-codes', title: 'Referral links vs promo codes: which should you use?', description: 'Understand the difference between referral links and manually entered codes, and how to follow the sign-up route for an invitation.', sections: [
    ['A referral link carries the invitation', 'A referral link opens a provider’s website or app with an invitation identifier attached. Follow the provider’s flow before creating an account. Going straight to an app store or signing up separately may miss that invitation.'],
    ['A promo code needs a confirmed place to enter it', 'A manually redeemable code is entered in a field specified by the provider. An identifier appearing at the end of a referral URL is not proof that it can be entered in a promo field. Use the claim instructions for the particular offer. For Lime, the site owner tested RHF7BLB after creating a new account: Wallet → Promos → Add Promo produced a £4 coupon on 1 December 2026.'],
    ['Check before committing', 'Confirm the reward, eligible account and qualifying conditions in the provider’s app or checkout before spending. An invitation may be limited to new customers or particular locations.']
  ], examples: ['lime', 'forest', 'uber-eats'] },
  { slug: 'missing-referral-reward', title: 'Referral reward missing? What to check first', description: 'A practical checklist for checking a missing referral reward, eligibility, deadlines and provider support without spending more unnecessarily.', sections: [
    ['Check the invitation and account', 'Confirm that you used the intended link or code and that your account meets the new-customer and location rules. Save the invitation, date and conditions for your own records. Do not create extra accounts to get around eligibility restrictions.'],
    ['Check qualifying activity and timing', 'A reward may require a qualifying purchase, ride, payment or other activity before a deadline. A pending reward is not necessarily missing. Use the provider’s stated processing time; this site does not promise a universal payout time.'],
    ['Contact the provider', 'If you met the conditions and the stated processing time has passed, use the provider’s official support. Explain which invitation you used, when you joined and which qualifying action you completed. Share account information only through the provider’s official support channels. Do not spend more merely to try to trigger a missing reward.']
  ], examples: ['lime', 'gopuff', 'monzo'] },
  { slug: 'referral-eligibility-checklist', title: 'Before using a referral: eligibility and cost checklist', description: 'Check who gets a referral reward, new-customer rules, minimum spending, expiry, ongoing costs and evidence before signing up.', sections: [
    ['Who receives the reward?', 'Separate the new customer’s reward from the referrer’s benefit. Some invitations have no confirmed visitor bonus. Check whether the reward is cash, credit, points, a discount or a fee waiver.'],
    ['What must you do, and by when?', 'Check new-customer rules, location restrictions, minimum spending and qualifying activity. Distinguish the date for joining, the deadline for completing the activity and the expiry of any resulting coupon.'],
    ['What will it cost?', 'Consider delivery fees, subscriptions, tariffs, product fees and ongoing commitments. For investing offers, consider the risk of losing money as well as any reward. Choose a service because it suits your needs.'],
    ['How strong is the evidence?', 'A provider help page explains general rules. A supplied invitation or screenshot supports the advertised offer at that time. A link loading successfully is not a test redemption. Check the date and evidence notes on the guide and verify the current offer with the provider.']
  ], examples: ['octopus-energy', 'lebara', 'wise'] }
];

export const editorialModifiedAt = '2026-12-08';

export function evidenceLabel(offer) {
  if (offer.evidenceStatus === 'coupon-added') return 'Code accepted; coupon issued in owner’s test';
  if (offer.evidenceStatus === 'reward-unconfirmed') return 'Reward amount unconfirmed';
  if (offer.evidenceStatus === 'no-visitor-bonus') return 'No visitor bonus confirmed';
  return 'Invitation details reviewed';
}

export function reportLink(site, subject) {
  return site.reportEmail ? `mailto:${site.reportEmail}?subject=${encodeURIComponent(`Outdated offer: ${subject}`)}&body=${encodeURIComponent('Offer or page:\nWhat appears outdated:\nWhen you noticed it:\n\nPlease do not include account, payment or identity information.')}` : '';
}

export function renderEditorialPages({ page, site, visible, url, absolute, esc, date }) {
  const files = new Map();
  for (const category of categories) {
    const offers = visible.filter(o => o.category === category.name);
    const route = `/categories/${category.slug}/`;
    files.set(`${route.slice(1)}index.html`, page({ title: `${category.title} | ${site.name}`, description: category.intro, route, pageType: 'CollectionPage',
      mainEntity: { '@type': 'ItemList', name: category.title, itemListElement: offers.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name, url: absolute(`/guide/${o.slug}/`) })) },
      body: `<div class="wrap prose category-page"><p class="eyebrow">${esc(category.name)} REFERRALS</p><h1>${esc(category.title)}</h1><p class="lead">${esc(category.intro)}</p><h2>Compare the live invitations</h2><div class="category-offers">${offers.map(o => `<article><h3><a href="${url(`/guide/${o.slug}/`)}">${esc(o.name)} referral: ${esc(o.reward)}</a></h3><p>${esc(o.eligibility)}</p><p>${esc(o.rewardSummary || o.intro)}</p>${o.riskNote ? `<p class="risk-note">${esc(o.riskNote)}</p>` : ''}<p class="review-status">${esc(evidenceLabel(o))} · <time datetime="${o.research.checkedAt}">${date(o.research.checkedAt)}</time></p><p><a href="${url(`/guide/${o.slug}/`)}">Check ${esc(o.name)} requirements, claim steps and sources</a></p></article>`).join('') || '<p>No live invitations are listed in this category.</p>'}</div><h2>What to compare</h2><ul>${category.checks.map(text => `<li>${esc(text)}</li>`).join('')}</ul><p><a href="${url('/learn/referral-eligibility-checklist/')}">Use the referral eligibility and cost checklist</a> before signing up.</p><p>The provider sets the live terms and eligibility. The site operator may receive a reward for a qualifying referral. <a href="${url('/about/#how-we-check')}">How offers are checked</a>.</p></div>`
    }));
  }
  for (const guide of practicalGuides) {
    const examples = visible.filter(o => guide.examples.includes(o.slug));
    const exampleLabel = o => o.slug === 'forest' ? 'Forest referral code and 15-minute offer' : `${o.name}: ${o.reward}`;
    files.set(`learn/${guide.slug}/index.html`, page({ title: `${guide.title} | ${site.name}`, description: guide.description, route: `/learn/${guide.slug}/`,
      body: `<div class="wrap prose"><p class="eyebrow">USING REFERRALS</p><h1>${esc(guide.title)}</h1><p class="lead">${esc(guide.description)}</p>${guide.sections.map(([title, text]) => `<h2>${esc(title)}</h2><p>${esc(text)}</p>`).join('')}<h2>Examples from the directory</h2><ul>${examples.map(o => `<li><a href="${url(`/guide/${o.slug}/`)}">${esc(exampleLabel(o))}</a> — ${esc(o.claim.method)}</li>`).join('')}</ul><p>This guide explains how to read offers; the provider’s specific invitation and current terms take precedence. <a href="${url('/about/#how-we-check')}">Read the checking policy</a>.</p><p><a href="${url('/learn/')}">More help with referrals</a></p></div>`
    }));
  }
  files.set('learn/index.html', page({ title: `How to use referral offers | ${site.name}`, description: 'Practical guides to referral links, promo codes, eligibility, costs and missing rewards.', route: '/learn/',
    body: `<div class="wrap prose"><p class="eyebrow">PRACTICAL GUIDES</p><h1>Get more from referral offers</h1><p class="lead">Understand the invitation before you create an account or spend money.</p>${practicalGuides.map(guide => `<h2><a href="${url(`/learn/${guide.slug}/`)}">${esc(guide.title)}</a></h2><p>${esc(guide.description)}</p>`).join('')}<p><a href="${url('/#referrals')}">Browse the live invitations</a></p></div>`
  }));
  return files;
}
