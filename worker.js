
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check
    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        project: "AmkyawDev Botmaker",
        version: "1.0.0",
        platform: "Cloudflare Workers"
      });
    }

    try {
      // Serve website assets
      const response = await env.ASSETS.fetch(request);

      // Add security headers
      const headers = new Headers(response.headers);

      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("X-Frame-Options", "SAMEORIGIN");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

      // Cache policy
      if (url.pathname.endsWith(".html") || url.pathname === "/") {
        headers.set("Cache-Control", "no-cache, must-revalidate");
      } else if (/\.(css|js|svg|png|jpg|webp|woff2)$/i.test(url.pathname)) {
        headers.set("Cache-Control", "public, max-age=86400");
      }

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });

    } catch (error) {
      return new Response("Internal Server Error", {
        status: 500,
        headers: {
          "Content-Type": "text/plain; charset=UTF-8"
        }
      });
    }
  }
};