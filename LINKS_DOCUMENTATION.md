# Portfolio Links - Production-Ready Implementation

## Overview
All navigation links and action buttons in the portfolio have been refactored to use a centralized constants file for maintainability and to follow production-ready best practices.

## Files Updated

### 1. `/lib/constants.ts` (NEW)
Centralized constants file containing all URLs and links. This is the single source of truth for all navigation.

```typescript
export const EMAIL = "wolfeyyes504@gmail.com";
export const GITHUB_PROFILE = "https://github.com/Bilalktk79";
export const LINKEDIN_PROFILE = "https://www.linkedin.com/in/bilal-ai-ml/";
export const RESUME_URL = "/resume/Bilal_Khan_AI_Engineer_Resume.pdf";
export const BOOKING_URL = "https://cal.com/bilal-ai-ml";

export const LINKS = {
  email: `mailto:${EMAIL}`,
  github: GITHUB_PROFILE,
  linkedin: LINKEDIN_PROFILE,
  resume: RESUME_URL,
  booking: BOOKING_URL,
};
```

### 2. `/components/navbar.tsx`
Updated to import and use constants from `@/lib/constants`.

**Changes:**
- Social links now use `LINKS.github`, `LINKS.linkedin`, `LINKS.email`
- All links have proper `target="_blank"` and `rel="noopener noreferrer"` attributes
- Mobile navigation also updated with same constants

### 3. `/components/cta-footer.tsx`
Updated to use constants and fixed resume download.

**Changes:**
- Changed from button onClick handler to proper `<a>` tag
- Resume link: `href={LINKS.resume}` with `download="Bilal_Khan_AI_Engineer_Resume.pdf"`
- Added `target="_blank"` and `rel="noopener noreferrer"` attributes

### 4. `/components/contact.tsx`
Updated to import and use constants.

**Changes:**
- Social links use `LINKS.email`, `LINKS.github`, `LINKS.linkedin`
- Email button uses `LINKS.email`
- All hardcoded URLs replaced with constants

### 5. `/components/featured-projects.tsx`
Enhanced project button handling.

**Changes:**
- Added `PROJECT_LINKS` constant import
- Enhanced `ProjectActionButton` component to check for empty URLs
- Buttons show "Coming Soon" for projects without live demos
- All working projects have proper `target="_blank"` and `rel="noopener noreferrer"`

### 6. `/components/booking-modal.tsx`
Updated to use centralized booking URL.

**Changes:**
- Imports `BOOKING_URL` and `EMAIL` from constants
- Calendly link now uses `BOOKING_URL` constant
- Email placeholder uses `EMAIL` constant

### 7. `/public/resume/Bilal_Khan_AI_Engineer_Resume.pdf` (NEW)
Updated resume file copied to production location.

**Location:** `/public/resume/Bilal_Khan_AI_Engineer_Resume.pdf`

## Link Specifications

### Email
- **URL Pattern:** `mailto:wolfeyyes504@gmail.com`
- **Behavior:** Opens user's default email client
- **Locations:** Navbar, Footer, Contact Section, CTA Section

### GitHub
- **URL:** `https://github.com/Bilalktk79`
- **Target:** `_blank` with `rel="noopener noreferrer"`
- **Locations:** Navbar, Footer, Contact Section, Project Cards

### LinkedIn
- **URL:** `https://www.linkedin.com/in/bilal-ai-ml/`
- **Target:** `_blank` with `rel="noopener noreferrer"`
- **Locations:** Navbar, Footer, Contact Section

### Resume
- **URL:** `/resume/Bilal_Khan_AI_Engineer_Resume.pdf`
- **Behavior:** Downloads with filename `Bilal_Khan_AI_Engineer_Resume.pdf`
- **Target:** `_blank` with `rel="noopener noreferrer"`
- **Locations:** CTA Section, Footer

### Booking/Calendar
- **URL:** `https://cal.com/bilal-ai-ml`
- **Behavior:** Opens Calendly in new tab with pre-filled information
- **Target:** `_blank` with `rel="noopener noreferrer"`
- **Locations:** Navbar, CTA Section, Booking Modal

## Project Links Strategy

All project links are stored in `PROJECT_LINKS` object with the following structure:

```typescript
export const PROJECT_LINKS = {
  projectSlug: {
    github: "https://github.com/...",
    demo: "https://deployed-url.com" or ""
  }
}
```

**Button Behavior:**
- If `demo` URL is empty or "#": Button shows "Coming Soon" and is disabled
- If `demo` URL exists: Button links to the live demo
- If `github` URL is empty: Button shows "Coming Soon" and is disabled
- If `github` URL exists: Button links to the GitHub repository

## Best Practices Implemented

1. **Single Source of Truth:** All URLs managed in one file
2. **Security:** All external links use `target="_blank"` and `rel="noopener noreferrer"`
3. **Maintainability:** Easy to update links by changing constants
4. **Error Handling:** Empty URLs show "Coming Soon" instead of broken links
5. **Email Handling:** Uses `mailto:` protocol for proper email client integration
6. **File Downloads:** Proper download attribute with filename for resume
7. **No Dead Links:** No `#` or placeholder URLs anywhere in the portfolio

## How to Update Links

To update any link, simply modify the corresponding constant in `/lib/constants.ts`:

```typescript
// Update email
export const EMAIL = "newemail@example.com";

// Update booking URL
export const BOOKING_URL = "https://calendly.com/yourusername";

// Update project demo URL
export const PROJECT_LINKS = {
  coderipple: {
    github: "https://github.com/Bilalktk79",
    demo: "https://new-demo-url.com", // Update here
  },
  // ... other projects
};
```

All components will automatically use the updated values.
