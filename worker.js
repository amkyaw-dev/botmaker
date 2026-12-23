
const PROJECT = {
  name: "AmkyawDev Botmaker",
  version: "1.0.1",
  platform: "Cloudflare Workers"
};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: {
            "Allow": "GET, HEAD",
            "Cache-Control": "no-store"
          }
        });
      }

      return Response.json({
        status: "online",
        project: PROJECT.name,
        version: PROJECT.version,
        platform: PROJECT.platform,
        timestamp: new Date().toISOString()
      }, {
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=UTF-8"
      }
    });
  }
};
