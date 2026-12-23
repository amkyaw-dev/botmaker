
const PROJECT = {
  name: "AmkyawDev Botmaker",
  version: "1.0.0",
  platform: "Cloudflare Workers"
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
};

function jsonResponse(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS
    }
  });
}

function applyHeaders(response, pathname) {
  const headers = new Headers(response.headers);

  // Security headers
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }

  // Cache policy
  if (pathname === "/" || pathname.endsWith(".html")) {
    headers.set("Cache-Control", "no-cache, must-revalidate");
  } else if (
    /\.(css|js|mjs|svg|png|jpg|jpeg|webp|gif|ico|woff2)$/i.test(pathname)
  ) {
    headers.set("Cache-Control", "public, max-age=86400");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Health Check
    if (pathname === "/health") {
      return jsonResponse({
        status: "online",
        project: PROJECT.name,
        version: PROJECT.version,
        platform: PROJECT.platform,
        timestamp: new Date().toISOString()
      });
    }

    // Allow GET and HEAD only
    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResponse({
        status: "error",
        message: "Method Not Allowed"
      }, 405);
    }

    try {
      // Serve static assets
      const response = await env.ASSETS.fetch(request);

      return applyHeaders(response, pathname);

    } catch (error) {
      console.error("Worker Error:", error);

      return jsonResponse({
        status: "error",
        message: "Internal Server Error"
      }, 500);
    }
  }
};
