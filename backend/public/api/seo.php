<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, max-age=300');

$requestId = bin2hex(random_bytes(6));
$diagnosticStage = 'bootstrap';
// Temporary development diagnostics. Use /api/seo.php?debug=1 only while
// troubleshooting, then remove this switch or keep using the normal endpoint.
$developmentDiagnostics = ($_GET['debug'] ?? '') === '1';

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function exceptionResponse(Throwable $exception): void {
    global $requestId, $diagnosticStage, $developmentDiagnostics;
    error_log('SEO API ' . json_encode([
        'requestId' => $requestId,
        'stage' => $diagnosticStage,
        'exceptionClass' => get_class($exception),
        'exceptionMessage' => $exception->getMessage(),
        'file' => $exception->getFile(),
        'line' => $exception->getLine(),
    ], JSON_UNESCAPED_SLASHES));

    $body = ['ok' => false, 'error' => 'Google reporting is temporarily unavailable.', 'requestId' => $requestId];
    if ($developmentDiagnostics) {
        $body['diagnostics'] = [
            'stage' => $diagnosticStage,
            'exceptionClass' => get_class($exception),
            'exceptionMessage' => $exception->getMessage(),
            'file' => $exception->getFile(),
            'line' => $exception->getLine(),
            'requestId' => $requestId,
        ];
    }
    respond(500, $body);
}

set_error_handler(static function (int $severity, string $message, string $file, int $line) {
    throw new ErrorException($message, 0, $severity, $file, $line);
});
set_exception_handler('exceptionResponse');

function fail(string $message, int $status = 500, array $context = []): void {
    global $requestId, $diagnosticStage, $developmentDiagnostics;
    error_log('SEO API ' . json_encode([
        'requestId' => $requestId,
        'stage' => $diagnosticStage,
        'message' => $message,
        'context' => $context,
    ], JSON_UNESCAPED_SLASHES));
    $body = ['ok' => false, 'error' => $status >= 500 ? 'Google reporting is temporarily unavailable.' : $message];
    if ($status >= 500) $body['requestId'] = $requestId;
    if ($developmentDiagnostics) {
        $caller = debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 2)[1] ?? [];
        $body['diagnostics'] = [
            'stage' => $diagnosticStage,
            'exceptionClass' => $context['exceptionClass'] ?? 'RuntimeException',
            'exceptionMessage' => $context['exceptionMessage'] ?? $message,
            'file' => $context['file'] ?? ($caller['file'] ?? __FILE__),
            'line' => $context['line'] ?? ($caller['line'] ?? 0),
            'requestId' => $requestId,
            'context' => $context,
        ];
    }
    respond($status, $body);
}

function googleFailure(string $stage, array $result): void {
    global $diagnosticStage;
    $diagnosticStage = $stage;
    $error = $result['json']['error'] ?? [];
    fail('Google API request failed.', 500, [
        'exceptionClass' => 'GoogleApiException',
        'exceptionMessage' => $error['message'] ?? 'Google API request failed.',
        'httpStatus' => $result['status'],
        'googleCode' => $error['code'] ?? null,
        'googleStatus' => $error['status'] ?? null,
        'googleMessage' => $error['message'] ?? null,
    ]);
}

$diagnosticStage = 'config';
$configPath = getenv('ASHRAY_SEO_CONFIG') ?: dirname(__DIR__, 2) . '/private/config.php';
if (!is_file($configPath)) fail('Missing server configuration.', 500, ['expectedConfigPath' => $configPath]);
$config = require $configPath;
if (!is_array($config)) fail('Invalid server configuration.');
$developmentDiagnostics = $developmentDiagnostics || (($config['debug'] ?? false) === true);

if (($_GET['diagnostic'] ?? '') === '1') {
    respond(200, [
        'configPath' => $configPath,
        'configExists' => is_file($configPath),
        'configReadable' => is_readable($configPath),
        'configLoaded' => true,
        'serviceAccountPath' => $config['service_account_json_path'] ?? '',
        'serviceAccountExists' => is_file($config['service_account_json_path'] ?? ''),
        'serviceAccountReadable' => is_readable($config['service_account_json_path'] ?? ''),
        'ga4PropertyId' => $config['ga4_property_id'] ?? '',
        'searchConsoleProperty' => $config['search_console_property'] ?? '',
        'stage' => $diagnosticStage,
    ]);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$diagnosticStage = 'origin';
if ($origin !== '' && !empty($config['allowed_origin']) && $origin !== $config['allowed_origin']) {
    fail('Origin is not allowed.', 403);
}
if ($origin !== '') header('Access-Control-Allow-Origin: ' . $config['allowed_origin']);

$keyPath = $config['service_account_json_path'] ?? '';
$diagnosticStage = 'service_account_file';
if (!is_readable($keyPath)) fail('Service-account key is not readable.', 500, ['configuredKeyPath' => $keyPath]);
$serviceAccount = json_decode((string) file_get_contents($keyPath), true);
if (!is_array($serviceAccount) || empty($serviceAccount['client_email']) || empty($serviceAccount['private_key'])) fail('Invalid service-account key.');

function b64url(string $value): string { return rtrim(strtr(base64_encode($value), '+/', '-_'), '='); }

function accessToken(array $account, array $scopes): string {
    global $diagnosticStage;
    $diagnosticStage = 'google_token';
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
    if ($result['status'] !== 200 || empty($result['json']['access_token'])) googleFailure('google_token', $result);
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
$diagnosticStage = 'ga4_configuration';
if ($gaProperty === '') fail('GA4 property ID is missing.');
$diagnosticStage = 'ga4_report';
$gaResponse = curl("https://analyticsdata.googleapis.com/v1beta/properties/{$gaProperty}:runReport", 'POST', json_encode([
    'dateRanges' => [['startDate' => '30daysAgo', 'endDate' => 'today']],
    'metrics' => [['name' => 'sessions'], ['name' => 'totalUsers'], ['name' => 'screenPageViews']],
]), $auth);
if ($gaResponse['status'] !== 200) googleFailure('ga4_report', $gaResponse);
$gaValues = $gaResponse['json']['rows'][0]['metricValues'] ?? [];

$endDate = gmdate('Y-m-d');
$startDate = gmdate('Y-m-d', strtotime('-30 days'));
$site = rawurlencode((string) ($config['search_console_property'] ?? ''));
$diagnosticStage = 'search_console_configuration';
if ($site === '') fail('Search Console property is missing.');
$scEndpoint = "https://searchconsole.googleapis.com/webmasters/v3/sites/{$site}/searchAnalytics/query";
$diagnosticStage = 'search_console_summary';
$scSummaryResponse = curl($scEndpoint, 'POST', json_encode([
    'startDate' => $startDate,
    'endDate' => $endDate,
]), $auth);
if ($scSummaryResponse['status'] !== 200) googleFailure('search_console_summary', $scSummaryResponse);
$summary = $scSummaryResponse['json']['rows'][0] ?? [];

$diagnosticStage = 'search_console_queries';
$scResponse = curl($scEndpoint, 'POST', json_encode([
    'startDate' => $startDate,
    'endDate' => $endDate,
    'dimensions' => ['query'],
    'rowLimit' => 10,
]), $auth);
if ($scResponse['status'] !== 200) googleFailure('search_console_queries', $scResponse);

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
