/**
 * HelloWorld Component
 * Simple test component for Webflow integration
 */
export const HelloWorld = () => {
  return /* html */ `
    <div class="p-8 text-center">
      <h1 class="text-4xl font-bold text-gray-900">Hello World FTP Deployed</h1>
    </div>
  `;
};

/**
 * Initialize the HelloWorld component
 */
export const initHelloWorld = () => {
  // Component is ready to use
  console.log("HelloWorld component initialized");
};
