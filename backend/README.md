# Hostinger PHP SEO API

This folder is a server-side integration for GA4 Data API and Google Search Console API. It never sends a Google private key to the browser.

## Deploy

1. Generate a **new** service-account JSON key after deleting the exposed one.
2. In Hostinger File Manager, create a directory outside `public_html`, for example `/home/ACCOUNT/private/`, and upload the JSON there as `ashray-google.json` (permissions `600` if available).
3. Copy `backend/config.example.php` to `/home/ACCOUNT/private/seo-config.php` and update the paths. `seo.php` looks there by default. Alternatively, set the `ASHRAY_SEO_CONFIG` server environment variable to the config's absolute path.
4. Run `npm run build`. It creates `deploy/` containing the frontend, `.htaccess`, and `api/seo.php`. Upload the **contents** of `deploy/` to `public_html`; it does not include any server credentials.
5. Set `ga4_property_id` and `search_console_property` in the server-side config. Do not add the JSON to the web application settings.
6. Enable Google Analytics Data API and Search Console API. Give the service-account email Viewer access to the GA4 property and permission on the Search Console property.
7. The frontend calls `https://ashraygroup.in/api/seo.php` and displays only aggregate metrics.

## Security

- `config.php` and the JSON file must never be inside `public_html`.
- The endpoint permits only the configured site origin when a browser Origin header is present; the key is never returned.
- The project’s present admin login is browser-only, so it cannot authenticate server requests. The endpoint is intentionally read-only and returns aggregate analytics only. Add real server-side admin authentication before exposing more detailed data or write actions.

## Diagnosing a failed report

The endpoint returns a generic error so that Google details never reach visitors. Its PHP error log contains a JSON line starting with `SEO API` and a `requestId`, `stage`, HTTP status, and Google error message. In Hostinger, open **Websites → Manage → Advanced → PHP configuration / Error logs**, reproduce the request, then find the matching `requestId`.

- `config` or `service_account_file`: correct the absolute private-file paths and permissions.
- `google_token`: the JSON key was deleted, invalid, or its private key cannot be read/sign with OpenSSL.
- `ga4_report` with `403`: enable **Google Analytics Data API** and add the service-account email as a GA4 Property Viewer. Check the numeric GA4 property ID.
- `search_console_summary` or `search_console_queries` with `403`: enable **Google Search Console API** and add the service-account email to the exact Search Console property. For a Domain property use `sc-domain:ashraygroup.in`; URL-prefix properties need their complete canonical URL.

If Hostinger error logs are unavailable, temporarily call `/api/seo.php?debug=1`, or set `'debug' => true` in `/home/ACCOUNT/private/seo-config.php`. The JSON response includes `stage`, `exceptionClass`, `exceptionMessage`, `file`, `line`, and `requestId`, plus the Google HTTP details. Do not share a diagnostic response publicly; set `debug` back to `false` after fixing the issue.
