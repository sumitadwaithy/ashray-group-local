<?php
// Copy this file to backend/config.php on the server, then fill in the values.
// Put the actual service-account JSON outside public_html, e.g. /home/ACCOUNT/private/ashray-google.json.
return [
    // Temporary only: set true to return failure details from /api/seo.php.
    'debug' => false,
    'service_account_json_path' => '/home/ACCOUNT/private/ashray-google.json',
    'ga4_property_id' => '547124775',
    'search_console_property' => 'sc-domain:ashraygroup.in',
    // Only required if your frontend is served from a different origin.
    'allowed_origin' => 'https://ashraygroup.in',
];
