<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 400): void {
    respond($status, ['ok' => false, 'error' => $message]);
}

$resource = $_GET['resource'] ?? '';
$files = [
    'settings' => dirname(__DIR__) . '/cms/settings.json',
    'blogs' => dirname(__DIR__) . '/cms/blogs.json',
];

if (!isset($files[$resource])) {
    fail('Unknown CMS resource.', 404);
}

$file = $files[$resource];
$dir = dirname($file);

if (!is_dir($dir) && !mkdir($dir, 0755, true)) {
    fail('CMS storage is not writable.', 500);
}

function defaultData(string $resource) {
    if ($resource === 'blogs') return [];

    return [
        'branding' => [
            'siteTitle' => 'Ashray Group',
            'footerDescription' => '',
            'primaryLogoLight' => '/logo.png',
            'primaryLogoDark' => '/logo.png',
            'favicon' => '/logo.png',
        ],
        'contact' => [
            'companyName' => '',
            'address' => '',
            'phone' => '',
            'whatsapp' => '',
            'email' => '',
            'facebook' => '',
            'instagram' => '',
            'linkedin' => '',
            'twitter' => '',
        ],
        'seo' => [
            'googleAnalyticsId' => '',
            'googleAnalyticsPropertyId' => '',
            'googleSearchConsoleProperty' => '',
        ],
    ];
}

function readData(string $file, string $resource) {
    if (!is_file($file)) return defaultData($resource);

    $raw = file_get_contents($file);
    if ($raw === false || trim($raw) === '') return defaultData($resource);

    $data = json_decode($raw, true);
    return json_last_error() === JSON_ERROR_NONE ? $data : defaultData($resource);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(200, ['ok' => true, 'data' => readData($file, $resource)]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    fail('Method not allowed.', 405);
}

$input = file_get_contents('php://input');
$data = json_decode((string) $input, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    fail('Invalid JSON payload.');
}

if ($resource === 'blogs' && !is_array($data)) {
    fail('Blogs payload must be an array.');
}

if ($resource === 'settings') {
    $current = readData($file, $resource);
    $data = [
        'branding' => array_merge($current['branding'] ?? [], $data['branding'] ?? []),
        'contact' => array_merge($current['contact'] ?? [], $data['contact'] ?? []),
        'seo' => array_merge($current['seo'] ?? [], $data['seo'] ?? []),
        'updatedAt' => $data['updatedAt'] ?? gmdate(DATE_ATOM),
    ];
}

$encoded = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
if ($encoded === false) {
    fail('Unable to encode CMS payload.', 500);
}

$tmp = $file . '.tmp';
if (file_put_contents($tmp, $encoded, LOCK_EX) === false || !rename($tmp, $file)) {
    @unlink($tmp);
    fail('Unable to save CMS data.', 500);
}

respond(200, ['ok' => true, 'data' => $data]);
