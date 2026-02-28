import './input.css';
import gsap from 'gsap';
if (typeof window.gsap === 'undefined') {
  window.gsap = gsap;
}
import { HelloWorld, initHelloWorld } from './components/HelloWorld.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Replace Webflow divs with HelloWorld component
  // Add a div with class "webflow-hello-world" in Webflow
  document.querySelectorAll('.webflow-hello-world').forEach(el => {
    el.innerHTML = HelloWorld();
    initHelloWorld();
  });
});
