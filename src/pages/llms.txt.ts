import { SITE, PERSON, SOCIAL, siteName, fullName, SHOW_TODO } from '../consts';
import { abs } from '../lib';

// llms.txt：給 AI 讀的網站說明（格式見 llmstxt.org）。只輸出已填的資料。
export async function GET() {
  const line = (label: string, items: string[]) => (items.length ? `${label}：${items.join('；')}。\n` : '');
  const txt = `# ${siteName}
${SITE.description ? `\n> ${SITE.description}\n` : ''}
${PERSON.name ? `${PERSON.name}${PERSON.honorific}${PERSON.enName ? `（${PERSON.enName}）` : ''}${PERSON.jobTitle ? `，${PERSON.jobTitle}` : ''}。\n` : ''}${line('單位', PERSON.organizations)}${line('現職', PERSON.current)}${line('專長', PERSON.specialties)}${line('學歷', PERSON.education)}${line('經歷', PERSON.experience)}${line('專科資格', PERSON.credentials)}
- [關於${fullName}](${abs('/about/')})
${SOCIAL.length || SHOW_TODO ? `- [社群連結](${abs('/links/')})\n` : ''}${SOCIAL.map((s) => `- [${s.label}（${s.name}）](${s.url})`).join('\n')}
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
