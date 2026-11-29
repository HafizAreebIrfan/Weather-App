# WeatherWay

A weather web application with a responsive glassmorphic UI, dynamic day/night weather backgrounds, air-quality readings, and a 3-day forecast—backed by Netlify Functions so third-party API keys stay off the client.

Live site: [weatherwayapp.netlify.app](https://weatherwayapp.netlify.app/)

## Features

- **Automatic location lookup on load:** Estimates the visitor's city and coordinates from their IP address (via Geoapify) and loads local conditions automatically.
- **City search:** Look up current weather, 3-day forecast (`HI` / `LO` temperatures and icons), and air quality for any city.
- **Detailed metrics:** Displays current temperature, weather condition, high/low range, UV index, wind speed & direction, feels-like temperature, humidity, sunrise & sunset times, air quality rating (`Good` through `Very Poor`), and live local date/time in the selected city's timezone.
- **Dynamic backgrounds:** Updates the page background image based on the current weather condition and whether it is day or night using assets in `assets/`.
- **Server-side API proxy:** Calls Netlify Functions (`/.netlify/functions/*`) instead of exposing API keys in browser JavaScript or network request URLs.
- **Support & policy pages:** Dedicated static pages for [Support](support.html), [Privacy Policy](privacy.html), and [Terms of Use](terms.html) linked from the footer of `index.html`.

## Architecture & API Proxy

Browser code in `script.js` calls relative Netlify Function endpoints, which read API keys from server-side environment variables via the shared helper in `netlify/lib/proxy.js`:

| Frontend Endpoint | Netlify Function | Upstream Service | Required Env Variable |
| --- | --- | --- | --- |
| `/.netlify/functions/ipinfo` | `netlify/functions/ipinfo.js` | Geoapify IP Info | `GEOAPIFY_API_KEY` |
| `/.netlify/functions/weather` | `netlify/functions/weather.js` | WeatherAPI Forecast | `WEATHERAPI_KEY` |
| `/.netlify/functions/airquality` | `netlify/functions/airquality.js` | OpenWeather Air Pollution | `OPENWEATHER_API_KEY` |

## Local Development & Deployment

Because `script.js` requests `/.netlify/functions/*`, use Netlify CLI locally rather than opening `index.html` directly from the filesystem.

1. **Create your local environment file:**
   Copy `.env.example` to `.env` and add your keys:
   ```env
   GEOAPIFY_API_KEY=your_geoapify_api_key
   WEATHERAPI_KEY=your_weatherapi_key
   OPENWEATHER_API_KEY=your_openweather_api_key
   ```

2. **Run locally with Netlify Functions:**
   ```bash
   npx netlify-cli dev
   ```

3. **Deploy to Netlify:**
   Add `GEOAPIFY_API_KEY`, `WEATHERAPI_KEY`, and `OPENWEATHER_API_KEY` under **Site configuration → Environment variables** in Netlify, then deploy the repository (`netlify.toml` configures `netlify/functions`).

## Support, Privacy & Terms

The site includes standalone informational pages accessible from the main app footer and cross-linked in their shared header navigation:

- **Support (`support.html`):** Help guide and troubleshooting tips (wrong location, missing/delayed readings, AI integration card issues) and support contact (`hafizareebirfan@gmail.com`).
- **Privacy Policy (`privacy.html`):** Explains how IP-based location lookups, city searches, AI assistant requests, technical/host logs, browser-cached results, and support emails are handled across WeatherWay, Geoapify, WeatherAPI.com, OpenWeather, Netlify, and SoftTech AI.
- **Terms of Use (`terms.html`):** Outlines informational-use disclaimers (not an official or emergency weather service), acceptable use, third-party data rights, and service availability.

## Project Structure

```text
.
├── index.html                  # Main weather dashboard
├── style.css                   # Responsive styling and layout
├── script.js                   # Frontend logic and Netlify Function calls
├── support.html                # Support and troubleshooting page
├── privacy.html                # Privacy Policy page
├── terms.html                  # Terms of Use page
├── netlify.toml                # Netlify Functions directory config
├── .env.example                # Environment variable template
├── assets/                     # Weather icons, condition CSV, and day/night backgrounds
└── netlify/
    ├── lib/proxy.js            # Shared GET proxy & error-handling helper
    └── functions/
        ├── ipinfo.js           # Geoapify IP geolocation proxy
        ├── weather.js          # WeatherAPI forecast proxy
        └── airquality.js       # OpenWeather air-pollution proxy
```
