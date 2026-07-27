import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const deploy = resolve(root, 'deploy');
const seoApi = resolve(root, 'backend', 'public', 'api', 'seo.php');
const cmsApi = resolve(root, 'backend', 'public', 'api', 'cms.php');
const htaccess = resolve(root, 'public', '.htaccess');

if (!existsSync(dist)) {
  throw new Error('dist/ is missing. Run the Vite build before preparing Hostinger deployment files.');
}
if (!existsSync(seoApi)) {
  throw new Error('The server SEO endpoint is missing: backend/public/api/seo.php');
}
if (!existsSync(cmsApi)) {
  throw new Error('The website CMS endpoint is missing: backend/public/api/cms.php');
}
if (!existsSync(htaccess)) {
  throw new Error('public/.htaccess is missing. React Router SPA routing will break on Hostinger without it.');
}

// This directory is fully generated. It contains only files safe for public_html.
rmSync(deploy, { recursive: true, force: true });
cpSync(dist, deploy, { recursive: true });
// The live website CMS is mutable data. Do not package local seed JSON files,
// otherwise a normal deployment could overwrite content edited from admin.
rmSync(resolve(deploy, 'cms'), { recursive: true, force: true });
mkdirSync(resolve(deploy, 'api'), { recursive: true });
cpSync(seoApi, resolve(deploy, 'api', 'seo.php'));
cpSync(cmsApi, resolve(deploy, 'api', 'cms.php'));
cpSync(htaccess, resolve(deploy, '.htaccess'));

console.log('✅ Hostinger deploy folder prepared: deploy/');
console.log('   Upload deploy/ contents to public_html. Do not upload backend/config.php or service-account JSON files.');
