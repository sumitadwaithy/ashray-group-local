<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, max-age=300');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 500): void {
    error_log('SEO API: ' . $message);
    respond($status, ['ok' => false, 'error' => $status >= 500 ? 'Google reporting is temporarily unavailable.' : $message]);
}

$configPath = dirname(__DIR__, 2) . '/config.php';
if (!is_file($configPath)) fail('Missing server configuration.');
$config = require $configPath;

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !empty($config['allowed_origin']) && $origin !== $config['allowed_origin']) {
    fail('Origin is not allowed.', 403);
}
if ($origin !== '') header('Access-Control-Allow-Origin: ' . $config['allowed_origin']);

$keyPath = $config['service_account_json_path'] ?? '';
if (!is_readable($keyPath)) fail('Service-account key is not readable.');
$serviceAccount = json_decode((string) file_get_contents($keyPath), true);
if (!is_array($serviceAccount) || empty($serviceAccount['client_email']) || empty($serviceAccount['private_key'])) fail('Invalid service-account key.');

function b64url(string $value): string { return rtrim(strtr(base64_encode($value), '+/', '-_'), '='); }

function accessToken(array $account, array $scopes): string {
    $now = time();
    $header = b64url(json_encode(['alg' => 'RS256', 'typ' => 'JWT']));
    $claims = b64url(json_encode([
        'iss' => $account['client_email'],
        'scope' => implode(' ', $scopes),
        'aud' => 'https://oauth2.googleapis.com/token',
        'iat' => $now,
        'exp' => $now + 3600,
    ]));
    $unsigned = $header . '.' . $claims;
    if (!openssl_sign($unsigned, $signature, $account['private_key'], OPENSSL_ALGO_SHA256)) fail('Unable to sign Google credential.');
    $body = http_build_query([
        'grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'assertion' => $unsigned . '.' . b64url($signature),
    ]);
    $result = curl('https://oauth2.googleapis.com/token', 'POST', $body, ['Content-Type: application/x-www-form-urlencoded']);
    if ($result['status'] !== 200 || empty($result['json']['access_token'])) fail('Google token request failed.');
    return $result['json']['access_token'];
}

function curl(string $url, string $method, ?string $body, array $headers): array {
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_CONNECTTIMEOUT => 10,
    ]);
    if ($body !== null) curl_setopt($request, CURLOPT_POSTFIELDS, $body);
    $raw = curl_exec($request);
    $status = (int) curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($raw === false) fail('HTTP request failed: ' . curl_error($request));
    curl_close($request);
    return ['status' => $status, 'json' => json_decode($raw, true)];
}

$token = accessToken($serviceAccount, [
    'https://www.googleapis.com/auth/analytics.readonly',
    'https://www.googleapis.com/auth/webmasters.readonly',
]);
$auth = ['Authorization: Bearer ' . $token, 'Content-Type: application/json'];

$gaProperty = rawurlencode((string) ($config['ga4_property_id'] ?? ''));
$gaResponse = curl("https://analyticsdata.googleapis.com/v1beta/properties/{$gaProperty}:runReport", 'POST', json_encode([
    'dateRanges' => [['startDate' => '30daysAgo', 'endDate' => 'today']],
    'metrics' => [['name' => 'sessions'], ['name' => 'totalUsers'], ['name' => 'screenPageViews']],
]), $auth);
if ($gaResponse['status'] !== 200) fail('GA4 report request failed.');
$gaValues = $gaResponse['json']['rows'][0]['metricValues'] ?? [];

$endDate = gmdate('Y-m-d');
$startDate = gmdate('Y-m-d', strtotime('-30 days'));
$site = rawurlencode((string) ($config['search_console_property'] ?? ''));
$scEndpoint = "https://searchconsole.googleapis.com/webmasters/v3/sites/{$site}/searchAnalytics/query";
$scSummaryResponse = curl($scEndpoint, 'POST', json_encode([
    'startDate' => $startDate,
    'endDate' => $endDate,
]), $auth);
if ($scSummaryResponse['status'] !== 200) fail('Search Console summary request failed.');
$summary = $scSummaryResponse['json']['rows'][0] ?? [];

$scResponse = curl($scEndpoint, 'POST', json_encode([
    'startDate' => $startDate,
    'endDate' => $endDate,
    'dimensions' => ['query'],
    'rowLimit' => 10,
]), $auth);
if ($scResponse['status'] !== 200) fail('Search Console report request failed.');

$rows = $scResponse['json']['rows'] ?? [];
$queries = [];
foreach ($rows as $row) {
    $rowClicks = (float) ($row['clicks'] ?? 0); $rowImpressions = (float) ($row['impressions'] ?? 0);
    $queries[] = ['query' => $row['keys'][0] ?? '', 'clicks' => $rowClicks, 'impressions' => $rowImpressions, 'ctr' => (float) ($row['ctr'] ?? 0), 'position' => (float) ($row['position'] ?? 0)];
}

respond(200, ['ok' => true, 'data' => [
    'generatedAt' => gmdate(DATE_ATOM),
    'ga' => ['sessions' => (int) ($gaValues[0]['value'] ?? 0), 'users' => (int) ($gaValues[1]['value'] ?? 0), 'pageviews' => (int) ($gaValues[2]['value'] ?? 0)],
    'searchConsole' => ['clicks' => (float) ($summary['clicks'] ?? 0), 'impressions' => (float) ($summary['impressions'] ?? 0), 'ctr' => (float) ($summary['ctr'] ?? 0), 'position' => (float) ($summary['position'] ?? 0), 'queries' => $queries],
]]);
