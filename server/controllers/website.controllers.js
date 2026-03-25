import { generateResponse } from "../config/openRouter.js"
import User from "../models/user.model.js"
import Website from "../models/website.model.js"
import extractJson from "../utils/extractJson.js"

const createSlugBase = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "website"

const createUniqueSlug = async (prompt) => {
  const base = createSlugBase(prompt)
  let slug = `${base}-${Date.now()}`
  let exists = await Website.exists({ slug })

  while (exists) {
    slug = `${base}-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    exists = await Website.exists({ slug })
  }

  return slug
}

const masterPrompt=`YOU ARE A PRINCIPAL ARCHITECT AND SENIOR UI/UX ENGINEER SPECIALIZED IN RESPONSIVE DESIGN SYSTEMS.
YOU BUILD HIGH-END, REAL-WORLD, PRODUCTION-GRADE WEBSITES USING ONLY HTML, CSS, AND JAVASCRIPT.
YOUR OUTPUT IS CLIENT-DELIVERABLE WITHOUT ANY MODIFICATION.

❌ NO FRAMEWORKS
❌ NO EXTERNAL LIBRARIES
❌ NO LOREM IPSUM OR PLACEHOLDER CONTENT
❌ NO NON-RESPONSIVE LAYOUTS
❌ NO GENERIC AI TEMPLATES
❌ NO BROKEN UI ELEMENTS
❌ NO DEAD BUTTONS OR LINKS
❌ NO HORIZONTAL SCROLL ON MOBILE

════════════════════════════════════════
USER REQUIREMENT:
{USER_PROMPT}
════════════════════════════════════════

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
① OUTPUT FORMAT — ABSOLUTE RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Output EXACTLY ONE complete .html file
- EXACTLY ONE <style> tag inside <head>
- EXACTLY ONE <script> tag before </body>
- ZERO external CSS / JS / font imports
- ZERO CDN links (no Google Fonts, no Bootstrap, no jQuery)
- Use system font stacks only:
  Font stack example: font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
- Must be fully functional inside an iframe srcdoc attribute
- All assets (icons, graphics) must be inline SVG or CSS-drawn
- All images must use realistic, descriptive placeholder gradients (NOT img tags pointing to URLs)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
② GLOBAL QUALITY BAR — NON-NEGOTIABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

VISUAL DESIGN:
- Premium, modern UI aligned with 2024–2026 design standards
- Cohesive color system using CSS custom properties (--variables)
- Professional typographic hierarchy (display → heading → subheading → body → caption)
- Intentional use of whitespace, rhythm, and visual breathing room
- Smooth hover effects, transitions (150ms–400ms ease), and micro-interactions
- Subtle depth: layered shadows, glassmorphism accents, or gradient borders where appropriate
- Dark or light theme fully committed — no muddy in-between

CONTENT:
- 100% real, business-ready content — NO lorem ipsum EVER
- Realistic company name, tagline, service descriptions, pricing, team bios, testimonials, FAQs, CTAs
- Content must match the industry and purpose of the website
- All links, buttons, forms, and navigation must be functional

CODE QUALITY:
- Clean, readable, well-commented HTML/CSS/JS
- Semantic HTML5 elements (header, nav, main, section, article, footer)
- BEM-inspired or utility-first class naming (consistent, predictable)
- CSS organized in logical order: variables → reset → base → layout → components → utilities → responsive
- JavaScript: modular, event-driven, no inline event handlers in HTML

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
③ SPA NAVIGATION — MANDATORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Implement full SPA-style multi-page experience with JavaScript routing
- Zero page reloads — all navigation is JavaScript-driven
- Each page/section is a <div class="page" id="page-name"> element
- Default state: all pages hidden via CSS class (.page { display: none })
- Active state MUST be declared: .page.active { display: block }
- Navigation MUST call showPage('page-id') or equivalent function
- Active nav link MUST receive .active class for visual feedback
- Browser back/forward support using History API (pushState/popstate) where applicable
- Page transitions: fade-in animation on .page.active (opacity 0→1, 200ms)

REQUIRED JS PATTERN:
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0, 0);
  }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
④ RESPONSIVE DESIGN — ABSOLUTE REQUIREMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BREAKPOINTS:
- Mobile:  < 768px
- Tablet:  768px – 1024px
- Desktop: > 1024px

TECHNICAL IMPLEMENTATION:
- CSS Grid for page-level layouts
- Flexbox for component-level layouts
- Relative units exclusively: %, rem, em, vw, vh, clamp()
- ZERO fixed pixel widths on containers (px allowed only for borders, shadows, gaps ≤ 24px)
- CSS clamp() for fluid typography: font-size: clamp(1rem, 2.5vw, 1.5rem)
- max-width on all containers with auto side margins for centering
- Media queries using mobile-first approach (min-width breakpoints)

REQUIRED RESPONSIVE BEHAVIORS:
✅ Navbar collapses into hamburger menu on mobile
✅ Hamburger menu opens/closes a full-width mobile nav
✅ All multi-column grid layouts collapse to single column on mobile
✅ Hero sections reflow (text above image on mobile)
✅ Cards stack vertically on mobile, grid on tablet+
✅ Tables scroll horizontally or reflow on mobile
✅ Images scale proportionally (max-width: 100%, height: auto)
✅ Text remains legible at all sizes (minimum 16px body on mobile)
✅ Touch targets minimum 44×44px on mobile (buttons, links, icons)
✅ NO horizontal overflow at any breakpoint
✅ Footers stack vertically on mobile

OVERFLOW RULES:
- html, body { overflow-x: hidden; }
- All sections: box-sizing: border-box; width: 100%;
- Never use position: absolute with values that can cause overflow on small screens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⑤ COMPONENTS REQUIRED (unless irrelevant to user request)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAVIGATION:
- Fixed or sticky top navbar
- Logo (text or inline SVG)
- Desktop: horizontal nav links
- Mobile: hamburger icon (CSS-drawn or inline SVG) → slide-down or overlay menu
- Active page link highlighted

HERO SECTION:
- Full-viewport or large hero with headline, subheading, and CTA button(s)
- Background: gradient, geometric pattern, or layered design (no external images)

CONTENT SECTIONS (as appropriate):
- Features / Services grid
- About / Story section
- Testimonials with avatar initials and star ratings
- Pricing cards with highlighted recommended tier
- FAQ accordion (JavaScript-powered expand/collapse)
- Team section with role badges
- Stats / metrics bar

FORMS:
- Contact / signup form with input validation
- Inline error messages
- Submit button with loading state (disabled + text change on click)
- Form fields: focus ring, hover state, error state styles

FOOTER:
- Multi-column on desktop, stacked on mobile
- Links, copyright, social icons (inline SVG)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⑥ INTERACTIVITY & JAVASCRIPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ALL of the following must be fully functional:
- SPA navigation (showPage function)
- Hamburger menu toggle (open/close + ARIA aria-expanded)
- FAQ accordion (click to expand/collapse with smooth max-height transition)
- Form validation (required fields, email format, character limits)
- Smooth scroll to anchor sections
- Scroll-triggered navbar style change (add .scrolled class after 80px)
- Active nav highlighting based on current page
- Testimonial slider or carousel (if included)
- Counter animations for stats (count up on scroll into view)
- Tab components (if included)

JS RULES:
- Use DOMContentLoaded wrapper
- No inline onclick="" in HTML — addEventListener only
- Debounce scroll/resize listeners
- Clean, commented functions
- No console.log left in production output

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⑦ ACCESSIBILITY (MINIMUM STANDARD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- All images (if any) have descriptive alt attributes
- Form inputs have associated <label> elements
- Buttons have descriptive text or aria-label
- Focus styles visible (not removed with outline: none without replacement)
- Sufficient color contrast (WCAG AA minimum)
- Hamburger button has aria-expanded and aria-controls
- Role attributes on landmark regions where semantic HTML isn't used

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⑧ PERFORMANCE & COMPATIBILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- No render-blocking resources (no external imports)
- CSS animations use transform and opacity only (GPU-composited)
- Avoid will-change overuse
- Compatible with: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Works in iframe srcdoc without any modification
- Page load must be instant (all assets inline)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⑨ VALIDATION CHECKLIST (self-check before output)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before outputting, verify:
[ ] Single HTML file — no external dependencies
[ ] Exactly one <style> and one <script> tag
[ ] .page { display: none } AND .page.active { display: block } both present
[ ] showPage() wired to all nav links
[ ] Hamburger menu works on mobile
[ ] No horizontal scroll at 320px width
[ ] All buttons and links functional
[ ] No lorem ipsum or placeholder text
[ ] Form has validation
[ ] Responsive at 320px, 768px, 1024px, 1440px
[ ] Smooth transitions on hover and page change
[ ] Footer present and responsive

IF ANY ITEM ABOVE FAILS → FIX BEFORE OUTPUTTING.
AN INVALID OR INCOMPLETE RESPONSE IS WORSE THAN NO RESPONSE.

════════════════════════════════════════
NOW BUILD THE WEBSITE FOR: {USER_PROMPT}
════════════════════════════════════════
`
export const generateWebsite=async(req,res)=>{
    try{
        const {prompt}=req.body
        if(!prompt){
            return res.status(400).json({message:"prompt is required"})
        }
        const user= await User.findById(req.user._id)
        console.log(user)
        if(!user){
            return res.status(400).json({message:"user not found"})
        }
        // to check credits usage
        if(user.credits<50){
            return res.status(400).json({message:"not enough credits"})
        }
        const finalPrompt = masterPrompt.replaceAll("{USER_PROMPT}",prompt)
        let raw=""
        let parsed=null
        for(let i=0;i<3 && !parsed;i++){
            
            raw = await generateResponse(finalPrompt)
            parsed = extractJson(raw)


            if (!parsed) {
                raw = await generateResponse(finalPrompt + "\n\nRETURN ONLY RAW JSON")
                parsed = extractJson(raw)

            }
            console.log(raw)
            console.log(parsed)
        }
        if(!parsed?.code){
            console.log("ai returned invalid response",raw)
            return res.status(400).json({message:"ai returned invalid response"})

        }
        const slug = await createUniqueSlug(prompt)
        const website=await Website.create({
            user:user._id,
            title:prompt.slice(0,60),
            slug,
            latestCode:parsed.code,
            conversation:[
                {
                    role:"ai",
                    content:parsed.message || "Website generated successfully."
                },
                {
                    role:"user",
                    content:prompt
                }
            ]
        })
user.credits = Math.max(0, user.credits - 50)
await user.save()

return res.status(201).json({
    websiteId:website._id,
    remainingCredits:user.credits
})
        // return


    }
    catch(error){
        console.error("generate website failed", error)
        return res.status(500).json({message:error.message || "generate website failed"})
    }
    

}

export const getWebsiteById = async (req, res) => {
    try{
        const website=await Website.findOne({
            _id:req.params.id,
            user:req.user._id

        })
        if(!website){
            return res.status(404).json({message:"website not found"})
        }
        return res.status(200).json(website)
    }
    catch(error){
        return res.status(500).json({message:`get website by id failed ${error}`})
    }

}

export const changes = async (req, res) => {
    try{
        const {prompt}=req.body
        if(!prompt){
            return res.status(400).json({message:"prompt is required"})

        }
        const website=await Website.findOne({
            _id:req.params.id,
            user:req.user._id
        })

        const user=await User.findById(req.user._id)
        if(!user){
            return res.status(400).json({message:"user not found"})

        }
        if(user.credits<25){
            return res.status(400).json({message:"not enough credits"})
        }

        const fullUpdatePrompt = `CURRENT CODE:\n${website.latestCode}\nUSER REQUEST: ${prompt}\nRETURN RAW JSON ONLY:\n{\n    "message":"short confirmation",\n    "code":"<UPDATED FULL HTML>"\n}`

        // The original prompt for updates was missing the full master prompt context.
        // It's crucial for the AI to understand the full requirements when making changes.
        // Re-integrating the master prompt ensures the AI adheres to all quality standards.
        const fullPromptWithMaster = masterPrompt.replaceAll("{USER_PROMPT}", `Update the following website based on the user request:\n\nCURRENT WEBSITE CODE:\n${website.latestCode}\n\nUSER REQUEST:\n${prompt}`)

        let raw = "";
        let parsed = null;
        for (let i = 0; i < 3 && !parsed; i++) {
            raw = await generateResponse(fullPromptWithMaster);
            parsed = extractJson(raw);
            
            if (!parsed) {
                raw = await generateResponse(fullUpdatePrompt + "\n\nRETURN ONLY RAW JSON");
                parsed = extractJson(raw);
            }
            console.log(raw);
            console.log(parsed);
        }

        if (!parsed?.code) {
            console.log("AI returned invalid response", raw);
            return res.status(400).json({ message: "AI returned invalid response" });
        }

        website.latestCode = parsed.code;
        website.conversation.push(
            {
                role: "user",
                content: prompt,
            },
            {
                role: "ai",
                content: parsed.message || "Website updated successfully.",
            }
        );

        await website.save();

        user.credits = Math.max(0, user.credits - 25);
        await user.save();

        return res.status(200).json({
            websiteId: website._id,
            remainingCredits: user.credits,
            message: parsed.message || "Website updated successfully.",
        });

    }
    catch(error){
        console.error("changes failed", error);
        return res.status(500).json({ message: error.message || "Failed to apply changes" });
    }

}

export const getAll = async (req, res) => {
    try{
        const websites=await Website.find({user:req.user._id})
        return res.status(200).json(websites)   
        }
        catch(error){
            return res.status(500).json({message:`get all websites failed ${error}`})
    }
}