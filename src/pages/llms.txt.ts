import { SITE, PERSON, SOCIAL, siteName, fullName } from '../consts';
import { abs } from '../lib';

// llms.txt：給 AI 讀的網站說明（格式見 llmstxt.org）。只輸出已填的資料。
export async function GET() {
  const line = (label: string, items: string[]) => (items.length ? `${label}：${items.join('；')}。\n` : '');
  const txt = `# ${siteName}
${(SITE.description || PERSON.bio[0]) ? `\n> ${SITE.description || PERSON.bio[0]}\n` : ''}
${PERSON.name ? `${PERSON.name}${PERSON.honorific}${PERSON.enName ? `（${PERSON.enName}）` : ''}${PERSON.jobTitle ? `，${PERSON.jobTitle}` : ''}。\n` : ''}${line('單位', PERSON.organizations)}${line('現職', PERSON.current)}${line('專長', PERSON.specialties)}${line('學歷', PERSON.education)}${line('經歷', PERSON.experience)}${line('專科資格', PERSON.credentials)}
- [關於${fullName}](${abs('/about/')})
- [衛教文章](${abs('/articles/')})\n${PERSON.orcid ? `- [ORCID](https://orcid.org/${PERSON.orcid})\n` : ''}${SOCIAL.map((s) => `- [${s.name ? `${s.label}（${s.name}）` : s.label}](${s.url})`).join('\n')}
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
