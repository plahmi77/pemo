// CommonJS (module.exports) is intentional: Liara's build hook may inject a
// require() statement while enabling standalone output. package.json has no
// "type" field, so this .js file stays CommonJS while .ts/.tsx files are ESM.
const headers = Object.entries({
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000",
}).map(([key, value]) => ({ key, value }));

/** @type {import("next").NextConfig} */
const config = {
  output: "standalone",
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
};

module.exports = config;
