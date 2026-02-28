import './input.css';
import gsap from 'gsap';
if (typeof window.gsap === 'undefined') {
  window.gsap = gsap;
}
import { RealEstateBrochure, initRealEstateBrochure } from './components/RealEstateBrochure.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Replace Webflow placeholder divs with the brochure component.
  // Supports both old and new class names for compatibility.
  document.querySelectorAll('.webflow-real-estate-brochure, .webflow-hello-world').forEach((el) => {
    el.innerHTML = RealEstateBrochure();
    initRealEstateBrochure(el);
  });
});
