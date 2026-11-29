const { proxyJsonRequest } = require("../lib/proxy");

exports.handler = (event) =>
  proxyJsonRequest(event, {
    envVar: "WEATHERAPI_KEY",
    buildUrl: (params, apiKey) => {
      const query = (params.q || "").trim();
      if (!query) {
        return { statusCode: 400, error: "Missing required query parameter: q" };
      }

      const rawDays = Number.parseInt(params.days || "5", 10);
      const days = Number.isInteger(rawDays) && rawDays >= 1 && rawDays <= 14 ? rawDays : 5;

      const url = new URL("https://api.weatherapi.com/v1/forecast.json");
      url.searchParams.set("key", apiKey);
      url.searchParams.set("q", query);
      url.searchParams.set("days", String(days));

      return { url: url.toString() };
    },
  });
