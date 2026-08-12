# HH GOA 2026 — Virtual Builder ID Card / Frame Generator

## ROLE

You are an expert product designer, creative developer, interaction designer, and frontend engineer.

Build a production-quality **HH GOA 2026 Virtual Builder ID Card / Photo Frame Generator** for `hhgoa.com`.

This is NOT a generic ID-card generator.

The experience must feel like an official part of the existing **Hacker House Goa 2026** ecosystem and must visually belong to `hhgoa.com`.

Reference the existing HH GOA website:
https://hhgoa.com/

The existing website should be treated as the primary visual and brand reference.

---

# 1. PRIMARY OBJECTIVE

Create a highly polished web experience where a user can create their own personalized **HH GOA Builder ID / HH GOA themed photo frame**.

The final experience should allow the user to:

1. Upload a profile/photo image.
2. Take a photo directly using the device camera.
3. Drag and drop an image.
4. Select an image from the gallery/file picker.
5. Preview the uploaded image.
6. Adjust/reposition/zoom the image inside the frame.
7. Apply the official HH GOA themed photo border/frame.
8. Automatically personalize the card using the logged-in user's information.
9. Display the user's:
   - Profile picture
   - Name
   - Builder ID
   - Stack / role if available
   - Builder class / relevant identity information if available
10. Preview the final Builder ID.
11. Flip the card interactively to reveal the reverse side.
12. Download the finished ID/frame.
13. Share the finished result.
14. Share directly to X (Twitter).
15. Work beautifully on both desktop and mobile.

The final output should feel like something users would be excited to post publicly with **#FrameInGoa**.

---

# 2. BRAND-FIRST REQUIREMENT

## CRITICAL

Do NOT invent a new visual identity.

The entire application must inherit the visual language of HH GOA.

Use the provided HH GOA assets as the source of truth.

When assets are supplied, inspect and use them directly.

Match:

- Colors
- Typography
- Font weights
- Letter spacing
- Background treatment
- Borders
- Graphic elements
- Illustrations
- Image treatment
- Logos
- Icons
- Shapes
- Patterns
- Text hierarchy
- Button styling
- Motion language
- Spacing
- Corner radius
- Visual density
- Composition
- Editorial feel

Do NOT replace official assets with generic alternatives.

Do NOT introduce random gradients, generic SaaS styling, glassmorphism, neon effects, or unrelated design trends.

The generator must look like it was designed by the same creative team that designed HH GOA.

The existing HH GOA website currently communicates the identity through strong typography, intentional visual composition, photography, graphic/vector elements, and the positioning around **“Less Noise. More Signal.”** Preserve that design philosophy rather than creating a conventional dashboard UI.

---

# 3. ASSET HANDLING

I will provide the official HH GOA assets.

Create an organized asset system and use the supplied files wherever applicable.

Possible assets may include:

- HH GOA logo
- HH GOA wordmark
- Frame/border graphics
- Background graphics
- Decorative vectors
- Icons
- Typography/font files
- Existing website images
- Builder ID graphics
- Photo borders
- UI graphics
- Patterns
- Illustrations

Do not redraw or approximate an existing supplied asset.

If an asset already contains a border/frame, preserve its proportions and visual treatment.

The photo border must be derived from the supplied HH GOA frame/graphic asset rather than being replaced by a generic CSS border.

---

# 4. CORE EXPERIENCE

The page should feel like a **creative identity studio**, not a form.

The user journey should be extremely simple:

### STEP 01 — Add Your Photo

Provide three primary methods:

### Take Photo
Open the device camera using the appropriate browser camera APIs.

### Upload Photo
Open the device gallery/file picker.

### Drag & Drop
Allow the user to drag an image directly onto the upload area.

The upload component should support common image formats such as:

- JPG
- JPEG
- PNG
- WEBP

After upload, immediately show a visual preview.

---

# 5. PHOTO EDITOR

After uploading the image, show a clean photo editing area.

The user should be able to:

- Zoom
- Reposition horizontally
- Reposition vertically
- Adjust the image inside the frame
- Reset the image
- Preview the final crop
- Confirm the image

DO NOT require manual cropping.

The photo should automatically fit into the HH GOA frame while preserving the user's ability to fine-tune positioning.

The experience should feel effortless:

**Upload → Adjust → Preview → Generate**

No complicated editing interface.

---

# 6. HH GOA PHOTO FRAME

The frame is one of the most important parts of the product.

The final photo must use the official HH GOA themed border/frame supplied through the assets.

The frame should:

- Match HH GOA's official visual language.
- Preserve the supplied proportions.
- Sit precisely above the user's image.
- Never distort the user's photo.
- Never cover important parts of the face unnecessarily.
- Scale responsively.
- Maintain correct alignment on desktop and mobile.

The frame should feel like an official HH GOA identity artifact.

---

# 7. BUILDER ID CARD

The generated digital ID card is the HERO component of the entire experience.

It must look premium, distinctive, memorable, and instantly recognizable as HH GOA.

Do NOT make it resemble:

- A corporate employee badge
- A generic conference badge
- A school ID card
- A banking card
- A generic plastic card

Instead, make it feel like a **limited-edition Hacker House Goa Builder identity card**.

---

# 8. FRONT OF CARD

The front should contain the most important identity information.

Suggested hierarchy:

### HH GOA BRANDING
Official HH GOA logo/wordmark.

### PROFILE IMAGE
Large, visually dominant user photograph.

### USER NAME
Name must automatically populate according to the authenticated user's profile/login data.

Do not hardcode the user's name.

### BUILDER ID
Display a unique Builder ID.

Example structure:

`HHG-XXXX`

The actual value must come from the user's account/backend when available.

### STACK / ROLE
If the user profile contains a stack or role, display it elegantly.

Examples:

`FULL STACK`
`AI / ML`
`DESIGN`
`PRODUCT`
`CREATIVE`

Do not invent data if the backend does not provide it.

### BUILDER CLASS
If the HH GOA system provides a builder class/category, display it.

Otherwise create the UI structure so it can be connected later without redesigning the card.

---

# 9. PROFILE PICTURE FRAME

The profile picture should have a dedicated HH GOA-styled frame.

The frame must be derived from the supplied HH GOA visual assets.

Do not use a generic circular avatar unless the supplied design specifically requires it.

The image frame should feel integrated into the overall card composition.

The user's photo should be the visual focal point.

---

# 10. CARD FLIP INTERACTION

This is a major interaction requirement.

Implement a realistic **3D card flip**.

The user should be able to:

- Click/tap the card.
- Drag/swipe the card where appropriate.
- Use a visible interaction hint if needed.
- Flip smoothly from FRONT → BACK.
- Flip BACK → FRONT.

Use a physically convincing 3D transform.

Requirements:

- Smooth perspective
- Correct backface visibility
- No flickering
- No content distortion
- No sudden snapping
- Correct front/back orientation
- Smooth easing
- Responsive touch interaction
- Desktop mouse interaction
- Mobile touch interaction

The card should rotate around its vertical axis.

The flip should feel premium and tactile.

Target interaction quality similar to a high-end product microsite.

Do not make the animation excessively slow.

The interaction should feel:

**quick + smooth + intentional + satisfying**

---

# 11. TAP / CURSOR INTERACTION

When the user hovers over the card:

- Provide subtle visual feedback.
- Cursor should communicate that the card is interactive.
- Slight elevation/parallax may be used.
- Do not overdo the effect.

On click/tap:

**Card → smooth 3D flip**

Add subtle motion to the surrounding UI so the experience feels cohesive.

Avoid excessive animations.

Every animation must have a purpose.

---

# 12. BACK OF CARD

The reverse side should feel like the continuation of the same identity system.

Possible content structure:

### HH GOA
Logo / wordmark.

### BUILDER ID
User's Builder ID.

### BUILDER INFORMATION
Relevant user identity information.

### EVENT
`HH GOA 2026`

### LOCATION
`GOA, INDIA`

### DATE
`28 – 31 OCT 2026`

These event details correspond to the current HH GOA 2026 site and should remain editable/configurable rather than hardcoded throughout the application.

If appropriate, include:

- QR code
- Builder verification
- Website URL
- #FrameInGoa

But only use these if they fit naturally into the supplied HH GOA design system.

The back should NOT feel crowded.

---

# 13. GENERATION EXPERIENCE

After the user confirms their photo:

Show a short, polished generation transition.

Example:

`BUILDING YOUR ID...`

Then:

`BUILDER ID READY`

Keep this extremely short.

Do not create an unnecessary loading screen.

The transition should feel like the user's identity is being generated.

---

# 14. FINAL PREVIEW

The final generated ID should appear prominently in the center of the screen.

The preview should support:

- Front view
- Back view
- Flip interaction
- Zoom/visual inspection
- Mobile responsiveness

The surrounding interface should remain minimal so that the card itself is the focus.

---

# 15. ACTION BUTTONS

Provide clear final actions:

### DOWNLOAD

Download the generated Builder ID/frame as a high-quality image.

The exported image must preserve:

- Frame
- Photo
- Logo
- Name
- Builder ID
- Typography
- Background
- All decorative graphics

Do not export the browser UI.

Use a sufficiently high resolution for social media sharing.

---

# 16. SHARE

Provide a general:

### SHARE

Use the Web Share API where supported.

If native sharing is unavailable, provide a graceful fallback.

Possible fallback:

- Download image
- Copy share link
- Share to supported platforms

---

# 17. SHARE DIRECTLY TO X

Provide a dedicated:

### SHARE ON X

button.

The generated sharing flow should prepare an X/Twitter post containing appropriate copy and the relevant HH GOA hashtag.

Suggested default:

`Just got my HH GOA Builder ID. #FrameInGoa #HHGoa`

Do not force the user to manually type the caption.

The user should be able to edit the caption before posting if the platform flow allows it.

Important:

If direct image attachment through the X web intent is not technically supported, implement the correct fallback:

1. Generate/download the image.
2. Prepare the X share intent with the caption.
3. Open X.
4. Clearly guide the user to attach the downloaded/generated image if required.

Do not pretend that browser-side X intents can upload an image when the platform does not permit it.

---

# 18. SOCIAL-FIRST DESIGN

This project is not just an ID card.

It is a social identity generator.

The final result should look excellent when:

- Posted on X
- Shared in DMs
- Used as a profile image
- Posted on Instagram
- Shared in Discord/WhatsApp
- Displayed on mobile

The generated artwork should be visually recognizable even when viewed quickly in a social feed.

The design should encourage users to share their identity.

The HH GOA website itself describes this task around creating a recognizable HH Goa identity, one-click download/share to X, personalization, and the `#FrameInGoa` campaign. Build the UX around those goals.

---

# 19. RESPONSIVE DESIGN

The experience must be designed mobile-first.

### MOBILE

The card should fit comfortably within the viewport.

Controls should be thumb-friendly.

Camera upload should work naturally on mobile devices.

Drag/drop should gracefully disappear or transform into upload controls on touch devices.

Flip gestures should work naturally with touch.

Download/share controls should remain easy to reach.

### DESKTOP

Use the larger screen to create a cinematic presentation.

The card should remain the dominant visual object.

Do not fill the screen with unnecessary UI panels.

---

# 20. VISUAL COMPOSITION

Use the HH GOA website as the design reference.

The visual language should communicate:

- Hacker culture
- Builder culture
- Goa
- Technology
- Creativity
- Experimental energy
- Premium event identity
- Editorial design

The existing HH GOA site uses phrases and concepts such as:

**“Less Noise. More Signal”**

and

**“4 days. one rhythm. everything intentional.”**

The generator should inherit that same attitude: intentional, confident, minimal where appropriate, but visually bold.

Do not turn the page into a conventional SaaS admin dashboard.

---

# 21. TYPOGRAPHY

Use the exact supplied HH GOA fonts if font files are provided.

If the website's typography is available through the existing code/assets, reuse it.

Typography hierarchy must be intentional.

Use:

- Strong display typography for major headings.
- Controlled uppercase labels where appropriate.
- Tight tracking for technical/event information.
- Clear hierarchy between name, Builder ID, role, and supporting metadata.

Do not use random default fonts if the official font assets are available.

---

# 22. COLORS

Extract the color palette from the supplied HH GOA assets and existing website.

Do not manually guess the brand colors.

Create centralized design tokens:

```text
--hh-primary
--hh-secondary
--hh-background
--hh-surface
--hh-text
--hh-muted
--hh-border
--hh-accent
```

Every major UI component must use the centralized HH GOA design tokens.

This makes the entire generator easy to maintain and guarantees consistency.

---

# 23. BORDER & GRAPHICS

The border system is extremely important.

Use the supplied HH GOA frame/border assets wherever possible.

Do not replace official borders with:

- Generic rounded borders
- Random gradients
- Generic neon strokes
- Bootstrap cards
- Generic conference badge borders

If the supplied frame includes unusual shapes, offsets, asymmetry, typography, or decorative elements, preserve them.

The identity should be recognizable from the frame alone.

---

# 24. UI STRUCTURE

Recommended page structure:

## HERO / INTRO

Small HH GOA branding.

Headline:

**BUILD YOUR HH GOA ID**

Supporting text:

Create your personalized Builder ID and bring your HH GOA identity to life.

Keep the copy consistent with HH GOA's actual tone.

---

## PHOTO INPUT

Large interactive upload area.

Options:

**TAKE PHOTO**

**UPLOAD PHOTO**

**DRAG & DROP**

---

## PHOTO ADJUSTMENT

Show:

- Image
- HH GOA frame overlay
- Zoom control
- Position controls
- Reset
- Continue

---

## BUILDER ID PREVIEW

Large 3D card.

Front + back.

Interactive flip.

---

## FINAL ACTIONS

**DOWNLOAD**

**SHARE**

**SHARE ON X**

---

# 25. MICROINTERACTIONS

Use subtle microinteractions throughout:

- Button hover
- Button press
- Upload hover
- Drag-over state
- Image loading
- Card hover
- Card flip
- Download confirmation
- Share confirmation
- Error states
- Success state

Do not animate everything.

HH GOA should feel intentional, not noisy.

---

# 26. CURSOR EXPERIENCE

On desktop, consider a custom cursor treatment only if it matches the existing HH GOA website.

Do not introduce a flashy custom cursor simply for decoration.

Interactive elements should have obvious hover states.

The Builder ID card should clearly communicate:

**“CLICK / TAP TO FLIP”**

without requiring a large instructional overlay.

---

# 27. ACCESSIBILITY

The website must remain usable and accessible.

Implement:

- Keyboard navigation
- Focus states
- Accessible buttons
- Proper labels
- Alt text where applicable
- Reduced-motion support
- Sufficient contrast
- Screen-reader-friendly controls

If the user enables `prefers-reduced-motion`, reduce or disable the heavy 3D animations while preserving functionality.

---

# 28. ERROR STATES

Handle:

- Invalid image format
- Image too large
- Camera permission denied
- Camera unavailable
- Upload failure
- Share unsupported
- Download failure
- Missing user information
- Missing Builder ID
- Browser incompatibility

Errors should be written in the same tone as the HH GOA experience.

Do not expose raw technical errors to users.

---

# 29. TECHNICAL REQUIREMENTS

Build this as a clean modern web application.

Use:

- React
- TypeScript
- Tailwind CSS or an equivalent maintainable styling system
- Modern browser APIs
- HTML Canvas where necessary for final image generation
- Web Share API where supported
- Camera API / `getUserMedia` where appropriate

Use reusable components.

Suggested component architecture:

```text
App
├── BrandShell
├── IntroSection
├── PhotoUploader
│   ├── CameraCapture
│   ├── FileUpload
│   └── DragDropZone
├── PhotoEditor
├── BuilderCard
│   ├── CardFront
│   └── CardBack
├── CardFlipController
├── BuilderDetails
├── ExportEngine
├── ShareActions
└── Toast / Feedback System
```

Keep the code modular.

Do not create one giant component.

---

# 30. EXPORT ENGINE

The downloaded image must represent the actual final card/frame.

Do not simply screenshot the DOM if it causes:

- Blurry output
- Missing fonts
- Missing images
- Broken SVGs
- Incorrect scaling
- Animation artifacts

Prefer a reliable rendering/export pipeline using Canvas or another appropriate client-side rendering method.

The exported image should have a defined high-resolution output suitable for social sharing.

Make the output resolution configurable.

---

# 31. DATA MODEL

Design the application so user information can later come from an authentication/backend system.

Example:

```typescript
interface BuilderProfile {
  name: string;
  builderId: string;
  photoUrl?: string;
  stack?: string;
  role?: string;
  builderClass?: string;
}
```

Do not hardcode personal user data.

For development, use mock data.

Keep the data layer replaceable.

---

# 32. AUTHENTICATION INTEGRATION

Assume that the user may already be logged in to HH GOA.

If authentication data is available, automatically populate:

- Name
- Builder ID
- Profile information
- Stack
- Builder class

The user should NOT have to manually type information that already exists in their profile.

If authentication is not available during initial development, create a mock profile layer so it can later be replaced with the actual HH GOA authentication API.

---

# 33. PERFORMANCE

The experience must feel fast.

Optimize:

- Image loading
- Image compression
- Frame assets
- Fonts
- Canvas rendering
- Animations

Do not block the UI while processing large images.

Show meaningful progress feedback where necessary.

Avoid unnecessary JavaScript libraries.

---

# 34. MOBILE CAMERA

On mobile devices:

When the user selects **Take Photo**, request camera access properly.

Provide:

- Camera preview
- Capture button
- Retake
- Use photo

If camera access is unavailable, gracefully fall back to the gallery/file picker.

---

# 35. SECURITY & PRIVACY

Treat uploaded photographs as user-owned personal content.

Do not permanently upload/store photographs unless the backend explicitly requires it.

Where possible, perform image processing client-side.

Do not expose private user information in URLs.

Do not log raw photographs or sensitive profile data.

---

# 36. UX FLOW

The complete flow should be:

```text
LANDING
   ↓
ADD YOUR PHOTO
   ↓
TAKE PHOTO / UPLOAD / DRAG & DROP
   ↓
PHOTO PREVIEW
   ↓
ADJUST PHOTO
   ↓
GENERATE BUILDER ID
   ↓
3D BUILDER CARD
   ↓
FRONT ↔ BACK FLIP
   ↓
DOWNLOAD / SHARE / SHARE ON X
```

The user should be able to complete the entire process without confusion.

---

# 37. IMPORTANT VISUAL RULE

The Builder ID card must be the hero.

When the final card appears, everything else should become secondary.

Do not create excessive:

- Sidebars
- Forms
- Cards
- Tooltips
- Dashboard widgets
- Unnecessary text
- Decorative UI

The visual hierarchy should immediately communicate:

**THIS IS YOUR HH GOA BUILDER ID.**

---

# 38. QUALITY BAR

The final product should feel comparable to a premium event microsite created by a professional design studio.

It must NOT feel like:

- A college project
- A template
- A generic AI-generated website
- A Bootstrap page
- A basic CRUD application
- A generic ID generator

It should feel:

**Official.**
**Premium.**
**Interactive.**
**Experimental.**
**HH GOA.**

---

# 39. ASSET PRIORITY RULE

When there is a conflict between generic design assumptions and supplied HH GOA assets:

**THE SUPPLIED HH GOA ASSETS ALWAYS WIN.**

When there is a conflict between generic UI conventions and the actual HH GOA website:

**THE HH GOA WEBSITE VISUAL LANGUAGE WINS.**

Do not redesign the HH GOA identity.

Extend it.

---

# 40. FINAL ACCEPTANCE CRITERIA

Before considering the implementation complete, verify:

### BRAND
- [ ] Exact HH GOA visual language
- [ ] Supplied logo used
- [ ] Supplied colors used
- [ ] Supplied typography used
- [ ] Supplied graphics used
- [ ] Supplied photo frame/border used

### PHOTO
- [ ] Camera capture works
- [ ] Gallery upload works
- [ ] Drag & drop works
- [ ] Preview works
- [ ] Zoom works
- [ ] Reposition works
- [ ] No forced manual cropping

### BUILDER ID
- [ ] User name comes from profile/login
- [ ] Builder ID is dynamic
- [ ] Profile photo appears correctly
- [ ] HH GOA photo frame is applied
- [ ] Stack/role can be populated
- [ ] Builder class can be populated

### INTERACTION
- [ ] Card flips front ↔ back
- [ ] Flip is smooth
- [ ] 3D perspective is correct
- [ ] Mouse interaction works
- [ ] Touch interaction works
- [ ] Reduced-motion mode works

### OUTPUT
- [ ] High-quality download
- [ ] Share works
- [ ] Web Share API supported
- [ ] X sharing flow works
- [ ] `#FrameInGoa` included
- [ ] Final artwork is social-media-ready

### RESPONSIVENESS
- [ ] Mobile layout works
- [ ] Desktop layout works
- [ ] Tablet layout works
- [ ] Camera works on mobile
- [ ] Touch controls work

### QUALITY
- [ ] No generic template styling
- [ ] No placeholder assets in final build
- [ ] No broken animations
- [ ] No layout shifts
- [ ] No unnecessary UI
- [ ] Fast image processing
- [ ] Clean component architecture
- [ ] Production-quality polish

---

# 41. FINAL INSTRUCTION TO ANTIGRAVITY

First inspect the existing HH GOA website and every asset I provide.

Understand the existing visual system before writing the UI.

Do not immediately start coding a generic solution.

First establish:

1. Brand palette
2. Typography
3. Logo usage
4. Frame/border system
5. Graphic language
6. Image treatment
7. UI spacing
8. Interaction language
9. Card composition
10. Export composition

Then implement the Builder ID Generator around that system.

The final result must feel like an **official HH GOA 2026 digital identity experience**, not an external tool.

The Builder ID is the user's first visual impression of the platform.

Make it memorable.

Make it desirable to share.

Make the card itself feel collectible.

The core product principle is:

**UPLOAD → BUILD → FLIP → SHARE**

And the final identity should communicate the HH GOA philosophy:

**LESS NOISE. MORE SIGNAL.**