# My Biz Suite Website TODO

## Setup & Foundation
- [x] Upload logo to CDN and get URL
- [x] Configure global CSS theme (orange/purple brand colors, fonts)
- [x] Build shared Navbar component (logo, nav links, CTA button)
- [x] Build shared Footer component
- [x] Wire up multi-page routing in App.tsx

## Homepage (/)
- [x] Hero section — headline, sub-headline, CTA buttons, animated background
- [x] My Biz Growth Stack offer section — 4 components with icons
- [x] How It Works section — 3-step process (Connect, Automate, Grow)
- [x] Social Proof section — testimonials + client logos
- [x] Features Overview section — key capabilities grid + link to /features
- [x] Final CTA section — bold call-to-action banner

## Features Page (/features)
- [x] Full features list organized by category (8 categories, 60+ features)

## Pricing Page (/pricing)
- [x] 3-tier pricing cards (Starter $97, Growth $397, Enterprise $1497)
- [x] Monthly/Annual billing toggle with 17% savings
- [x] Feature comparison highlights per tier
- [x] FAQ accordion

## About Page (/about)
- [x] Mission & vision section
- [x] Story/narrative section (4-milestone timeline)
- [x] Values section
- [x] Team commitments section

## Contact Page (/contact)
- [x] Contact form (name, email, phone, business, subject, message)
- [x] Contact info display (email, phone, live chat, book demo)
- [x] Business hours display
- [x] Support resources section

## Quality & Polish
- [x] Mobile responsiveness across all pages
- [x] Smooth scroll animations (framer-motion) on all sections
- [x] Vitest tests (7 tests passing)
- [x] Font-weight utilities (500-900) added to CSS
- [x] Scrollbar-hide utility added
- [ ] Save checkpoint

## Updates
- [x] Replace placeholder trusted businesses with real client names

## Full Growth Stack Page
- [x] Research CRMPros offer page structure
- [x] Build /growth-stack page with 3 steps
- [x] Link from homepage Growth Stack button

## CTA Button Updates
- [x] Change nav "Get Started Free" to "Log In" → app.mybizsuite.com
- [x] Replace all "Free"-mentioning CTAs with "Learn More" → booking URL

## Voice AI Page & AI Tools Navbar
- [x] Scrape content from mybizsuite.com/voice-ai
- [x] Build /ai-tools/voice-ai page with video embed placeholder
- [x] Add "AI Tools" dropdown to Navbar with Voice AI link
- [x] Wire up route in App.tsx

## Conversation AI Page
- [x] Scrape content from mybizsuite.com/conversation-ai
- [x] Build /ai-tools/conversation-ai page with video embed placeholder
- [x] Add Conversation AI to AI Tools dropdown in Navbar
- [x] Wire up route in App.tsx

## Blog Page
- [x] Build /blog page with hero, GHL embed zone, and footer
- [x] Add Blog link to main navbar
- [x] Wire up route in App.tsx

## Bug Fixes
- [x] Fix scroll-to-top on all page navigations

## Growth Stack Updates
- [x] Rename "Get the Full Growth Stack" button to "Learn About the Full Growth Stack"
- [x] Add Growth Stack link to main navbar

## AI Funnel Builder Page
- [x] Build /ai-tools/funnel-builder page (no pricing, no GHL mentions)
- [x] Add Funnel Builder to AI Tools dropdown in Navbar
- [x] Wire up route in App.tsx

## Rename AI Funnel Builder → Funnel AI
- [x] Replace all "AI Funnel Builder" text with "Funnel AI" across all pages and components

## Content AI Page
- [x] Build /ai-tools/content-ai page (no pricing, no GHL mentions)
- [x] Add Content AI to AI Tools dropdown in Navbar
- [x] Wire up route in App.tsx

## Workflow AI Page
- [x] Build /ai-tools/workflow-ai page (no pricing, no GHL mentions)
- [x] Add Workflow AI to AI Tools dropdown in Navbar
- [x] Wire up route in App.tsx

## Messaging Consistency
- [x] Update hero trust bar: replace "Free onboarding" with consistent no-free-program messaging

## Reviews AI Page
- [x] Build /ai-tools/reviews-ai page (no pricing, no GHL mentions)
- [x] Add Reviews AI to AI Tools dropdown in Navbar
- [x] Wire up route in App.tsx

## Video Testimonials Feature (Reviews AI)
- [x] Scrape GHL video testimonials article for feature details
- [x] Add Video Testimonials section to ReviewsAI.tsx
- [x] Update What's Included checklist with Video Testimonials

## Workflow AI Explainer Video
- [x] Upload Workflow AI explainer video to CDN
- [x] Add explainer video section to WorkflowAI.tsx (separate from demo video placeholder)

## Workflow AI Section Reorder
- [x] Move explainer video section above the "See Workflow AI in Action" demo video section

## Workflow AI Real-World Results
- [x] Replace "See Workflow AI in Action" demo video placeholder with a Real-World Results section

## Reviews AI Explainer Video
- [x] Upload Reviews AI explainer video to CDN
- [x] Add explainer video section to ReviewsAI.tsx (replacing demo video placeholder)

## Content AI Explainer Video
- [x] Replace Content AI demo video placeholder with explainer video section

## Content Cleanup
- [x] Remove all references to "500+ businesses" or number of businesses served site-wide

## Real Google Reviews
- [x] Replace fake testimonials in Home.tsx with all 6 real Google reviews
- [x] Replace fake testimonials in WorkflowAI.tsx with real Google reviews
- [x] Fix FunnelBuilder.tsx misplaced import error

## Video Testimonials Feature Block (Features Page)
- [x] Research GHL video testimonials feature details
- [x] Add Video Testimonials block to Features page under Reputation Management section

## Pricing Page Update
- [x] Rename center pricing block from "Growth" to "Growth Stack"

## Store Page
- [x] Scrape products and images from mybizsuite.com/store
- [x] Build /store page with product cards
- [x] Upload product images to CDN
- [x] Add Store link to main navbar
- [x] Wire up route in App.tsx

## Store & Pricing Product Links
- [x] Update Starter Plan ($97) buy link on Store page and Pricing page
- [x] Add annual Starter Plan ($970) payment link to Pricing page (annual toggle)
- [x] Add annual Starter Plan ($970) product card to Store page
- [x] Update Growth Stack monthly ($397) buy link on Pricing page and Store page
- [x] Add annual Growth Stack ($3,970) payment link to Pricing page annual toggle
- [x] Add annual Growth Stack ($3,970) product card to Store page with updated image showing $3,970
- [x] Update Business Consulting with Patrick buy link on Store page
- [x] Update Social Post Wizard Standard ($197) buy link on Store page
- [x] Update Social Post Wizard Pro ($297) buy link on Store page
- [x] Update A Guide to Relationship Marketing ($14.97) buy link on Store page
- [x] Temporarily hide Blog link from navbar (commented out, easy to restore)
- [x] Update Social Post Wizard DIY ($37) buy link on Store page
- [x] Update Privacy Policy, Cookie Policy, and Terms of Service footer links to real URLs

## Wallet & Communication Fees Page
- [x] Research GHL wallet system for accurate language
- [x] Build standalone Wallet & Fees page (no navbar link)
- [x] Upload fee image to CDN
- [x] Add /wallet-fees route to App.tsx

## Wallet Callout & FAQ
- [x] Add Business Wallet & Fees callout section to Pricing page below plan tables
- [x] Add FAQ entry about additional fees linking to /wallet-fees

## Wallet & Fees Page Cleanup
- [x] Remove fee schedule image block from WalletFees page
- [x] Add "current as of February 27, 2026" notice to WalletFees page

## Favicon
- [x] Replace favicon with My Biz Suite branded icon

## Pricing Page Feature Update
- [x] Change "AI Voice & Conversation Assistants" on Starter plan to included with green checkmark, text "A complete AI staff"

## Blog System (/blog)
- [x] Store GHL Private Integration Token (GHL_PIT) as secret
- [x] Build GHL blog API helper (ghlBlog.ts) — fetches all posts with pagination
- [x] Add blog tRPC procedures (blog.list, blog.bySlug)
- [x] Build /blog listing page with live GHL data, search, category filters
- [x] Featured post hero card + post grid layout
- [x] SEO meta tags + JSON-LD ItemList schema on /blog
- [x] Restore Blog link in navbar
- [x] Vitest tests for GHL API connectivity and data shape (5/5 passing)

## Blog Cache System
- [x] Add blog_posts table to drizzle/schema.ts and run migration
- [x] Build GHL sync script to fetch all posts and upsert into DB
- [x] Run initial seed to populate blog_posts table (30 posts)
- [x] Update tRPC blog.list and blog.bySlug to read from DB
- [x] Fix Blog link in Footer from # to /blog
- [x] Add hourly sync via setInterval in server startup
- [x] Update vitest tests for DB-backed blog procedures (7/7 passing)

## About Us Page
- [x] Upload Patrick K Smith photo to CDN
- [x] Rebuild About page with Patrick's full profile, bio, philosophy, values, and CTA
- [x] Verify /about route, Navbar "About" link, and Footer "About Us" link all correct

## Logo Update
- [x] Compose new logo: MBS icon + "MY BIZ SUITE" + tagline "The All-In-One Platform for Automated Revenue"
- [x] Upload to CDN
- [x] Replace all 4 logo URL references site-wide (Navbar, Footer, About, Home)
- [x] Remove brightness-0 invert filter from Footer and About page logo instances

## Logo Revert
- [x] Revert all 4 logo URL references back to original logo
- [x] Restore brightness-0 invert filter on Footer and About page logo instances

## Voice AI Page — Demo CTA Redesign
- [x] Redesign demo section as dominant hero-style CTA with two-phase explanation and prominent phone number

## Voice AI Demo Number Fix
- [x] Update demo number to (916) 957-0997 and personalize copy around Jenny

## Voice AI Page Restructure
- [x] Replace hero chat widget with explainer video + brief Why Voice AI teaser
- [x] Wire hero CTA button to scroll to demo section
- [x] Remove standalone Why Voice AI video section

## Voice AI Hero Spacing
- [x] Remove "Talk to Our Team" button from hero
- [x] Open up hero section spacing on desktop

## Voice AI Page — Pricing CTA Section
- [x] Add two-path conversion section below demo: DIY ($97/mo → Pricing) and Done-For-You (Growth Stack)

## Voice AI Page — Bottom CTA
- [x] Replace Learn More / Talk to Our Team buttons with lighter two-path inline CTA

## Voice AI Page — Why Voice AI Section
- [x] Remove three-icon stats bar and simplify intro to focus on the video

## Voice AI Page — Pricing CTA Reframe
- [x] Reframe two-path section from "build vs. built" to "optimize yourself vs. Growth Stack optimizes it"

## Growth Stack — What's Included Section
- [x] Update Voice AI feature line to say we build/optimize first AI assistant using website and business data
- [x] Add Growth Stack Only badge to that feature line

## Navbar — AI Tools Position & Mobile Scroll
- [x] Make mobile menu panel scrollable (max-height + overflow-y-auto)
- [x] Move AI Tools dropdown between Features and Growth Stack in desktop and mobile nav

## Voice AI Hero CTA — Direct Call Link
- [x] Change hero CTA button to tel:+19169570997 (Jenny's demo line)
- [x] Update button text to "Try a Demo of an AI Assistant"
- [x] Add subline under button: "Call Jenny — your AI demo receptionist"

## Support Page (/support)
- [x] Build /support page with all support tiers (pre-join, all members, community, Growth Stack)
- [x] Include Launch Pad section with 4 categories
- [x] Include Ask AI section (Coming Soon badge — GHL new tool, ~10 days)
- [x] Include AI Studios section
- [x] Include Help Widget section (knowledge base + AI chat; Growth Stack gets Patrick's direct line post-onboarding)
- [x] Include Community section (free + VIP) linking to https://community.mybizsuite.com
- [x] Include pre-join section (live chat AI assistants)
- [x] Add /support route to App.tsx
- [x] Add Support link to Footer

## Member Support Stack Messaging
- [x] Homepage: add Member Support Stack section/callout (bold selling point)
- [x] Growth Stack page: add Member Support Stack as a key benefit (bold selling point)
- [x] Pricing page: add Member Support Stack mention in plan benefits or below pricing table
- [x] Features page: add Member Support Stack reassurance mention
- [x] AI Tools pages (VoiceAI, ConversationAI, FunnelBuilder, ContentAI, WorkflowAI, ReviewsAI): add brief reassurance mention
- [x] About page: add Member Support Stack mention in context of Patrick's commitment

## Features Page — Category Filter Buttons
- [x] Restyle category nav buttons to look clearly clickable (active/hover states, pill shape, color contrast)

## Growth Stack Page — Purchase Button
- [x] Update hero "Get Started Today" button to link to Growth Stack purchase URL

## Growth Stack Page — Additional Purchase Buttons
- [x] Update "Get the Full Growth Stack" button to purchase URL
- [x] Update remaining "Get Started Today" button near bottom to purchase URL (already updated in previous checkpoint)

## Pricing Page — FAQ Support Answer
- [x] Rewrite FAQ support answer to reflect the full Member Support Stack

## Pricing Page — Billing Toggle Fix
- [x] Fix monthly/annual toggle: active label clearly highlighted, indicator never overlaps text

## About Page — Let's Connect Button
- [x] Update "Let's Connect" button to link to https://meetpatricksmith.com/

## Blog Page — Category Filter
- [x] Make category filter buttons dynamic (auto-built from actual post categories in DB)

## Contact Page — Book a Demo & AI Chat Updates
- [x] Update "Book a Demo" link to https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW
- [x] Rewrite AI Chat Support section to direct users to the chat widget in the lower right corner

## Blog Page — Category Dropdown
- [x] Replace category pill row with "All" button + "Filter by Category" dropdown

## Blog Page — Category Dropdown Debug
- [x] Fix empty category dropdown (categories use 'label' field not 'name' — fixed parser)

## Voice AI Page — ROI Calculator
- [x] Build ROI calculator section (2 inputs: missed calls/month, lifetime client value)
- [x] Hardcode 25% conversion rate with "conservative estimate" note
- [x] Bold "you're leaving $X on the table" headline with breakdown
- [x] Embed calculator between What's Included and final CTA sections
- [x] Add "Calculate Your ROI" scroll-to button after "Included in Every Plan" section

## Voice AI ROI Calculator — Rename Jenny
- [x] Replace "Jenny" with "Your Voice AI" in all calculator text

## Voice AI ROI Calculator — Break-Even Label
- [x] Update "Calls to break even" label to "Pays for itself after X answered calls"

## GHL Header & Footer HTML Export
- [x] Build standalone HTML header file with inline styles for GHL
- [x] Build standalone HTML footer file with inline styles for GHL
- [x] Upload both files and provide public URLs

## Site Optimization Brief — Priority 1
- [ ] Fix hero badge text: "Your 24/7 AI Voice Receptionist — Plus Every Tool to Capture, Convert, and Scale."
- [ ] Fix hero subheadline
- [ ] Change primary CTA from "Learn More" to "Book a Free Demo"
- [ ] Add trust microcopy line below hero CTAs
- [ ] Reorder features grid (Voice AI first)
- [ ] Fix footer legal links to mybizsuite.com/privacy, /terms, /cookies

## Site Optimization Brief — Priority 2
- [ ] Add Bradley Meyer testimonial below trust line in hero
- [ ] Update Pillar 01 heading, subheading, and body copy
- [ ] Add FAQ section to homepage with JSON-LD schema
- [ ] Add annual savings badges to pricing cards

## Site Optimization Brief — Priority 3
- [ ] Add "From the Blog" 3-post grid section to homepage
- [ ] Add Google Reviews badge near testimonials section
- [ ] Add "Wallet Fees" link to footer legal section

## Privacy Policy Page (/privacy-policy)
- [x] Create /privacy-policy page with FTC doc script as main content
- [x] Add route to App.tsx
- [x] Update all privacy policy links across the site to /privacy-policy

## Terms of Use Page (/terms)
- [x] Create /terms page with FTC doc-21485 script as main content
- [x] Add route to App.tsx
- [x] Update all Terms of Service/Use links across the site to /terms

## Cookie Policy Page (/cookies)
- [x] Create standard Cookie Policy page (CookiePolicy.tsx)
- [x] Add /cookies route to App.tsx
- [x] Update Footer cookie policy link to internal /cookies route

## Homepage SEO Fixes (/)
- [x] Shorten H1 to 80 characters or fewer
- [x] Set document.title to 30-60 characters via useEffect
- [x] Add meta description (50-160 characters) via useEffect
- [x] Ensure keyword-rich copy visible on page

## SEO Audit & Fixes — Features, Pricing, Growth Stack
- [x] Audit and fix SEO on /features (title, H1, description, keywords)
- [x] Audit and fix SEO on /pricing (title, H1, description, keywords)
- [x] Audit and fix SEO on /growth-stack (title, H1, description, keywords)

## ROI Calculator Direct Link
- [x] Add /ai-tools/voice-ai/roi-calculator route to App.tsx
- [x] Update VoiceAI page to auto-scroll to #roi-calculator when hash is present on mount

## GitHub Sync
- [x] Inspect GitHub repository connection and current sync status
- [ ] Sync the current My Biz Suite website code to the confirmed GitHub repository
