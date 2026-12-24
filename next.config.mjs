// Ekspor statis untuk GitHub Pages. BASE_PATH diisi otomatis oleh workflow (mis. "/nama-repo").
const basePath = process.env.BASE_PATH || "";
export default {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
};
