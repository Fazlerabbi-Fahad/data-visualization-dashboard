/// <reference types="react-scripts" />

// Allow JSON imports
declare module "*.json" {
  const value: any;
  export default value;
}
