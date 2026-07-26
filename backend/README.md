# Hostinger PHP SEO API

This folder is a server-side integration for GA4 Data API and Google Search Console API. It never sends a Google private key to the browser.

## Deploy

1. Generate a **new** service-account JSON key after deleting the exposed one.
2. In Hostinger File Manager, create a directory outside `public_html`, for example `/home/ACCOUNT/private/`, and upload the JSON there as `ashray-google.json` (permissions `600` if available).
3. Copy `backend/config.example.php` to `backend/config.php`, update the Hostinger account path, and upload `config.php` outside `public_html` as well.
4. Upload `backend/public/api/seo.php` to `public_html/api/seo.php`.
5. Set `ga4_property_id` and `search_console_property` in the server-side config. Do not add the JSON to the web application settings.
6. Enable Google Analytics Data API and Search Console API. Give the service-account email Viewer access to the GA4 property and permission on the Search Console property.
7. Deploy the frontend build. It calls `https://ashraygroup.in/api/seo.php` and displays only aggregate metrics.

## Security

- `config.php` and the JSON file must never be inside `public_html`.
- The endpoint permits only the configured site origin when a browser Origin header is present; the key is never returned.
- The project’s present admin login is browser-only, so it cannot authenticate server requests. The endpoint is intentionally read-only and returns aggregate analytics only. Add real server-side admin authentication before exposing more detailed data or write actions.
