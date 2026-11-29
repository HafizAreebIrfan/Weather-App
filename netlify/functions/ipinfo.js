const { proxyJsonRequest } = require("../lib/proxy");

const LOOPBACK_IPS = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

function extractClientIp(headers) {
  const normalized = {};
  for (const [key, value] of Object.entries(headers)) {
    normalized[key.toLowerCase()] = value;
  }

  const raw =
    normalized["x-nf-client-connection-ip"] ||
    (normalized["x-forwarded-for"] || "").split(",")[0];
  const ip = (raw || "").trim();

  if (!ip || LOOPBACK_IPS.has(ip)) {
    return "";
  }
  return ip;
}

exports.handler = (event) =>
  proxyJsonRequest(event, {
    envVar: "GEOAPIFY_API_KEY",
    buildUrl: (_params, apiKey, headers) => {
      const url = new URL("https://api.geoapify.com/v1/ipinfo");
      url.searchParams.set("apiKey", apiKey);

      const clientIp = extractClientIp(headers);
      if (clientIp) {
        url.searchParams.set("ip", clientIp);
      }

      return { url: url.toString() };
    },
  });
