const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

/**
 * Proxies a GET request to an upstream JSON API using a server-side API key.
 */
async function proxyJsonRequest(event, { envVar, buildUrl }) {
  if (event.httpMethod && event.httpMethod !== "GET") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  const apiKey = process.env[envVar];
  if (!apiKey) {
    return jsonResponse(500, { error: `Missing ${envVar} environment variable` });
  }

  const urlResult = buildUrl(event.queryStringParameters || {}, apiKey, event.headers || {});
  if (urlResult.error) {
    return jsonResponse(urlResult.statusCode || 400, { error: urlResult.error });
  }

  try {
    const upstream = await fetch(urlResult.url);
    const body = await upstream.text();
    return {
      statusCode: upstream.status,
      headers: JSON_HEADERS,
      body,
    };
  } catch {
    return jsonResponse(502, { error: "Upstream weather service unavailable" });
  }
}

module.exports = { proxyJsonRequest };
