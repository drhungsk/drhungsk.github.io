import { SITE } from './consts';

// 網站放在子路徑時（例如暫時放在 GitHub 的 /儲存庫名稱/ 底下），站內連結都要加上這個前綴
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => `${BASE}${path}`;
export const abs = (path: string) => new URL(u(path), SITE.url).href;
