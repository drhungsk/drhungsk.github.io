// 瑋的網站基本資料。改這裡，全站會一起更新。
// ⚠️ 所有內容只填使用者（葉嘉琪醫師）提供的資料。空白的欄位，頁面上會顯示「待填」，
//    結構化資料（給 AI 和搜尋引擎看的）也會自動略過空白欄位。

export const SITE = {
  url: 'https://drhungsk.github.io', // 暫時網址；買好瑋的網域後換掉
  name: '', // 待填：網站名稱（例如直接用瑋的名字）
  description: '', // 待填：一句話介紹這個網站
  lang: 'zh-Hant-TW',
};

export const PERSON = {
  name: '洪聖凱', // 使用者提供（2026-12-16）
  enName: 'Hung, Sheng-Kai', // 使用者提供
  alternateNames: [] as string[], // 待填：其他常用稱呼（沒有就留空）
  honorific: '醫師', // 使用者寫「洪聖凱醫師」
  jobTitle: '麻醉科專科醫師／疼痛專科醫師', // 使用者提供
  organizations: ['萬芳醫院'] as string[], // 取自使用者給的現職
  tagline: '', // 待填：首頁的一句話自我介紹
  bio: [] as string[], // 待填：自我介紹，一段一個字串
  current: ['萬芳醫院麻醉科專任主治醫師'] as string[], // 使用者提供：現職
  specialties: ['一般手術麻醉', '無痛鏡檢麻醉', '超音波導引區域麻醉', '急慢性疼痛處置', '困難呼吸道處理', '產婦減痛分娩'] as string[], // 使用者提供：專長介紹
  education: ['慈濟大學醫學系畢業'] as string[], // 使用者提供
  alumniOf: ['慈濟大學'] as string[], // 取自學歷
  experience: [
    '台灣駐布吉納法索醫療團外交役醫師',
    '台北慈濟醫院一般科住院醫師',
    '台北慈濟醫院麻醉部住院醫師',
    '台北慈濟醫院麻醉部總醫師',
    '台北慈濟醫院麻醉部臨床研究醫師',
  ] as string[], // 使用者提供
  credentials: ['麻醉科專科醫師', '疼痛專科醫師'] as string[], // 使用者提供
  image: '/images/portrait.jpg', // 使用者提供的形象照（直式）
  imageSquare: '/images/portrait-square.jpg', // 同一張照片裁成正方形，首頁和分享縮圖用
};

// 社群連結：網址只填使用者給的。key 可用 facebook / instagram / threads / linkedin / github / website
export const SOCIAL: { key: string; label: string; name: string; url: string }[] = [
  // 待填，例如 { key: 'instagram', label: 'Instagram', name: '@帳號', url: 'https://www.instagram.com/帳號/' },
];

export const SAME_AS: string[] = SOCIAL.map((s) => s.url);

// 還沒填名字時，頁面上暫時用這個字代替
export const displayName = PERSON.name || '瑋';
export const fullName = PERSON.name ? `${PERSON.name}${PERSON.honorific}` : displayName;
export const siteName = SITE.name || fullName;

// 暫時放在別的網址時設 true，請搜尋引擎先不要收錄；接上瑋自己的網域後改成 false
export const NOINDEX = true;

// true：還沒提供的資料顯示「待填」虛線框（看草稿用）；false：正式網站直接不顯示空白的欄位
export const SHOW_TODO = false;
