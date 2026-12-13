const basePath = process.env.RETOUCH_BASE_PATH || '';
export default { output: 'export', trailingSlash: true, basePath, env: { NEXT_PUBLIC_RETOUCH_BASE_PATH: basePath }, images: { unoptimized: true } };
