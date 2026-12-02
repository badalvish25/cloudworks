export type ServiceCategory = 'All' | 'Paid Growth' | 'Content' | 'Retention';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  client: string;
  category: Exclude<ServiceCategory, 'All'>;
  year: string;
  channel: string;
  title: string;
  headlineMetric: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export const CREATOR_PROFILE = {
  name: 'Elena Vance',
  kicker: 'Digital Marketer · Brand Creator · Brooklyn, NY',
  heroHeadline: 'Clear growth strategy and original content for modern consumer brands.',
  heroLead:
    'I partner with founders and marketing teams to turn scattered channels into steady customer acquisition, high-retention email flows, and short-form creative that converts.',
  heroImage: '/src/assets/images/creator_hero_portrait_1796229436393.jpg',
  heroImageAlt: 'Elena Vance working at an oak desk in a sunlit Brooklyn studio with a laptop and camera.',
  email: 'hello@elenavance.co',
  location: 'Brooklyn, NY · Working Worldwide',
  availability: 'Booking Q1 2027 retainers and launch sprints',
};

export const KEY_METRICS: MetricItem[] = [
  {
    value: '8+ yrs',
    label: 'Hands-on experience',
    context: 'In-house growth lead & independent advisor',
  },
  {
    value: '42',
    label: 'Consumer brands scaled',
    context: 'Skincare, food & beverage, and hardware',
  },
  {
    value: '$18.4M',
    label: 'Attributed revenue',
    context: 'Tracked across paid social and lifecycle email',
  },
  {
    value: '3.4M',
    label: 'Monthly organic views',
    context: 'Produced across short-form video series',
  },
];

export const ABOUT_DETAILS = {
  heading: 'Practical marketing built on real creative production.',
  paragraphs: [
    'Most small marketing teams run into the same bottleneck: media buyers lack fresh creative, and content creators lack conversion data. I bridge both sides in a single workflow.',
    'After leading growth for two direct-to-consumer brands in New York, I opened my independent practice in 2022. Today I work directly with a tight roster of three to four clients per quarter—writing scripts, directing shoots, auditing ad accounts, and structuring email retention.',
  ],
  quickFacts: [
    {
      label: 'Who I work with',
      value: 'Seed to Series B consumer brands, independent studios, and boutique product founders.',
    },
    {
      label: 'How we work',
      value: 'Direct weekly collaboration via Slack and shared Notion briefs—no agency layers or junior handoffs.',
    },
    {
      label: 'Creator channels',
      value: 'Weekly newsletter on creative testing (14,200 readers) plus regular breakdowns on LinkedIn and YouTube.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Paid Social & Growth Campaigns',
    summary:
      'Full-funnel Meta and TikTok account architecture paired with weekly creative testing matrices and landing page iteration.',
    deliverable: 'Weekly ad testing · CAC & ROAS reporting · Landing page copy',
    featured: true,
  },
  {
    number: '02.',
    title: 'Short-Form Video & Creator Content',
    summary:
      'Scripted product demos, founder talking-head series, and tactile studio photography engineered to hold attention in the first three seconds.',
    deliverable: '12–16 edited assets monthly · Shot lists · Creator direction',
  },
  {
    number: '03.',
    title: 'Email Retention & Lifecycle Funnels',
    summary:
      'Automated welcome, post-purchase, and win-back sequences alongside plain-text and editorial weekly campaigns that protect deliverability.',
    deliverable: 'Klaviyo flow rebuilds · Segmentation · Monthly campaign calendar',
  },
  {
    number: '04.',
    title: 'Brand Positioning & Launch Strategy',
    summary:
      'Ninety-day go-to-market roadmaps for new SKUs or rebrands—covering messaging hierarchy, waitlist capture, and launch week sequencing.',
    deliverable: 'Messaging guide · 90-day rollout plan · Waitlist funnel',
    featured: true,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'solis-botanicals',
    client: 'Solis Botanicals',
    category: 'Paid Growth',
    year: '2026',
    channel: 'Meta Ads · Landing Pages',
    title: 'Rebuilding acquisition creative for a clean skincare launch',
    headlineMetric: '+142% Qualified Orders in 6 Months',
    summary:
      'Replaced static studio discount ads with ingredient-led video hooks and an educational bundle landing page, lowering cost per acquisition by 31%.',
    image: '/src/assets/images/work_skincare_campaign_1796229436559.jpg',
    imageAlt: 'Frosted glass botanical skincare bottles arranged on pale travertine stone in natural studio sunlight.',
    challenge:
      'Solis Botanicals relied heavily on seasonal promo codes, causing acquisition costs to climb 40% quarter-over-quarter while attracting one-time bargain shoppers.',
    approach:
      'Audited six months of ad comments to isolate top customer objections, then produced 18 short-form studio demos showing texture and morning routines paired with a dedicated starter-kit landing page.',
    outcome:
      'Qualified first-time orders rose 142% over six months at a steady 3.8x blended return on ad spend, without running site-wide discounts.',
    deliverables: [
      'Creative Testing Matrix (18 video & still variants)',
      'Starter-Kit Landing Page Copy & Wireframe',
      'Meta Campaign Consolidation & Weekly Reporting',
    ],
  },
  {
    id: 'kinship-roasters',
    client: 'Kinship Roasters',
    category: 'Content',
    year: '2026',
    channel: 'Short-Form Video · Organic Social',
    title: 'Turning daily brewing rituals into an organic subscription engine',
    headlineMetric: '2.1M Organic Views · +64% Subscriptions',
    summary:
      'Produced a 12-episode vertical video series documenting single-origin pour-over recipes and packaging craft from the Brooklyn roastery.',
    image: '/src/assets/images/work_coffee_studio_1796229436778.jpg',
    imageAlt: 'Matte white specialty coffee bags and ceramic pour-over dripper on a stainless steel cafe counter.',
    challenge:
      'Kinship had strong retail foot traffic in Brooklyn but struggled to explain what made their small-batch roast schedule worth a recurring online subscription.',
    approach:
      'Built an approachable, unscripted three-minute production cadence filmed every Tuesday morning—pairing tactile brewing visuals with plain-spoken tasting notes and clear subscription links.',
    outcome:
      'Generated 2.1 million organic views in four months and lifted monthly recurring coffee subscriptions by 64% with zero paid media spend on the series.',
    deliverables: [
      '12-Part Short-Form Documentary Video Series',
      'Editorial Packaging & Lifestyle Still Library',
      'Bio-Link & Subscription Quiz Funnel Copy',
    ],
  },
  {
    id: 'monolith-audio',
    client: 'Monolith Audio',
    category: 'Retention',
    year: '2025',
    channel: 'Email Lifecycle · Launch Waitlist',
    title: 'Pre-launch waitlist and lifecycle email architecture for wireless hardware',
    headlineMetric: '$640K Launch Week · 48% Email Open Rate',
    summary:
      'Designed an eight-week engineering journal waitlist and automated post-purchase onboarding flow for a flagship headphone release.',
    image: '/src/assets/images/work_audio_hardware_1796229437169.jpg',
    imageAlt: 'Matte aluminum wireless over-ear headphones resting on dark slate stone under crisp rim lighting.',
    challenge:
      'Hardware launches live or die in the first 72 hours, yet Monolith’s existing 28,000-person list had gone quiet for nine months with declining open rates.',
    approach:
      'Segmented dormant subscribers out of primary sends, warmed the domain with concise behind-the-scenes acoustic notes from the lead engineer, and built a three-tier early-access checkout flow.',
    outcome:
      'Drove $640,000 in launch-week revenue—41% directly attributed to email—while sustaining a 48% average open rate across the 18,500 active waitlist subscribers.',
    deliverables: [
      'List Hygiene & Deliverability Recovery Plan',
      '8-Week Pre-Launch Editorial Email Sequence',
      'Post-Purchase Onboarding & Review Collection Flows',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before working with Elena, our ad account burned budget on generic discount graphics. Within eight weeks she rebuilt our creative testing pipeline and helped us lift qualified orders by 142% while cutting CPA.',
    name: 'Hannah Lindqvist',
    role: 'Co-Founder',
    organization: 'Solis Botanicals',
  },
  {
    quote:
      'Elena has a rare combination of camera instincts and spreadsheet discipline. Her Tuesday roastery series brought in 64% more recurring subscribers without adding a dollar to our ad budget.',
    name: 'Marcus Chen',
    role: 'Head of Brand',
    organization: 'Kinship Roasters',
  },
];
