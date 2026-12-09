/// <reference types="vite/client" />

declare module "virtual:public-images" {
  /** Files present in public/projects and public/certificates, e.g. "/projects/smartcv-1.png". */
  const files: string[];
  export default files;
}
