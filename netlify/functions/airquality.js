const { proxyJsonRequest } = require("../lib/proxy");

exports.handler = (event) =>
  proxyJsonRequest(event, {
    envVar: "OPENWEATHER_API_KEY",
    buildUrl: (params, apiKey) => {
      const lat = Number(params.lat);
      const lon = Number(params.lon);
      if (
        params.lat === undefined ||
        params.lon === undefined ||
        !Number.isFinite(lat) ||
        !Number.isFinite(lon)
      ) {
        return {
          statusCode: 400,
          error: "Missing or invalid query parameters: lat and lon",
        };
      }

      const url = new URL("https://api.openweathermap.org/data/2.5/air_pollution");
      url.searchParams.set("lat", String(lat));
      url.searchParams.set("lon", String(lon));
      url.searchParams.set("appid", apiKey);
      url.searchParams.set("units", "metric");

      return { url: url.toString() };
    },
  });
