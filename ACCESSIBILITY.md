## 1. Audit Overview
* **Tool Used:** Google PageSpeed Insights (Lighthouse), W3C Nu HTML Checker, W3C CSS Validator
* **Desktop Scores:** Performance 100, Accessibility 100, Best Practices 100, SEO 100
* **Mobile Scores:** Performance 100, Accessibility 100, Best Practices 100, SEO 100
* **W3C HTML:** No errors or warnings

## 2. Identified Findings & Completed Fixes
* **Broken CSS variable:** A line break split the mauve color value, which caused a validation error and made the hero button's hover text nearly invisible (1.12:1 contrast). Fixed; hover contrast is now 9.9:1.
* **Button contrast:** Checked all button and link states in both themes against WCAG AA (4.5:1 minimum).
* **Border style:** Removed single-side borders from rounded boxes based on instructor feedback.
* **Keyboard focus:** Added visible focus outlines to all links and the theme toggle button.
* **Reduced motion:** Scroll animations and hover effects turn off when a visitor has "reduce motion" enabled.