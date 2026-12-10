import membersRaw from './members.json';
import achievementsRaw from './achievements.json';
import milestonesRaw from './milestones.json';
import site from './site.json';

export interface Member {
  avatar: string;
  tag: string;
  site: string | null;
  nickname: string;
  description: string;
}

export interface RecordItem {
  competition: string;
  score: string | null;
  isChampion: boolean;
}

export interface YearRecords {
  time: string;
  records: RecordItem[];
}

export interface Milestone {
  year: string;
  width: string;
  records: { title: string; order: number | string; suffix: string; link?: string }[];
}

export const members: Member[] = membersRaw.T as Member[];
export const achievementYears: YearRecords[] = achievementsRaw.years as YearRecords[];
export const milestones: Milestone[] = [...(milestonesRaw as Milestone[])].reverse(); // chronological
export { site };

export const futureEntry: YearRecords = site.future as YearRecords;

/** champion count across all years */
export const championCount = achievementYears.reduce(
  (n, y) => n + y.records.filter((r) => r.isChampion).length,
  0
);

export const totalRecords = achievementYears.reduce((n, y) => n + y.records.length, 0);

/** normalize messy tags into filter groups, keeping original label for display */
const TAG_MAP: Record<string, string> = {
  web: 'WEB',
  pwn: 'PWN',
  re: 'RE',
  reverse: 'RE',
  bin: 'RE',
  crypto: 'CRYPTO',
  misc: 'MISC',
  all: 'ALL',
  blockchain: 'OTHER',
  java: 'OTHER',
  机器流量: 'OTHER',
  红队: 'OTHER',
  游戏安全: 'OTHER'
};

export function tagGroups(tag: string): string[] {
  const parts = tag.split(/[&/、]/).map((s) => s.trim().toLowerCase());
  const groups = new Set<string>();
  for (const p of parts) {
    if (TAG_MAP[p]) groups.add(TAG_MAP[p]);
    else if (p.includes('红队') || p.includes('漏洞')) groups.add('OTHER');
    else groups.add('OTHER');
  }
  // composite tags also match their first part's group
  return [...groups];
}

export const TAG_FILTERS = ['全部', 'WEB', 'PWN', 'RE', 'CRYPTO', 'ALL', 'MISC', 'OTHER'];

export const TAG_LABELS: Record<string, string> = {
  全部: '全部',
  WEB: 'Web',
  PWN: 'Pwn',
  RE: '逆向',
  CRYPTO: '密码',
  ALL: '全能',
  MISC: '杂项',
  OTHER: '其他'
};

export function memberMatches(m: Member, filter: string, query: string): boolean {
  if (filter !== '全部' && !tagGroups(m.tag).includes(filter)) return false;
  if (query) {
    const q = query.toLowerCase();
    return (
      m.nickname.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.tag.toLowerCase().includes(q)
    );
  }
  return true;
}

/** tag accent color for chips */
export function tagColor(tag: string): string {
  const g = tagGroups(tag)[0] ?? 'OTHER';
  switch (g) {
    case 'WEB': return 'var(--ice)';
    case 'PWN': return 'var(--violet)';
    case 'RE': return 'var(--warm)';
    case 'CRYPTO': return 'var(--teal)';
    case 'ALL': return 'var(--cy)';
    default: return 'var(--muted)';
  }
}