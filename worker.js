const PROJECT_INFO = {
  name: "AmkyawDev Botmaker",
  version: "1.0.1",
  platform: "Cloudflare Workers",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === "/health") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "GET, HEAD" },
        });
      }

      const body = JSON.stringify({
        status: "online",
        project: PROJECT_INFO.name,
        version: PROJECT_INFO.version,
        platform: PROJECT_INFO.platform,
        timestamp: new Date().toISOString(),
      });

      return new Response(request.method === "HEAD" ? null : body, {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    // ကျန်တဲ့ static ဖိုင်တွေကို ASSETS binding ကနေ ပြန်ပို့ပေးပါ
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=UTF-8" },
    });
  },
};
