export interface PresetSkill {
  name: string;
  category: string;
}

export const PRESET_SKILLS: PresetSkill[] = [
  // 编程语言
  { name: 'TypeScript', category: '编程语言' },
  { name: 'JavaScript', category: '编程语言' },
  { name: 'Python', category: '编程语言' },
  { name: 'Go', category: '编程语言' },
  { name: 'Rust', category: '编程语言' },
  { name: 'Java', category: '编程语言' },
  { name: 'C++', category: '编程语言' },
  { name: 'C#', category: '编程语言' },
  { name: 'PHP', category: '编程语言' },
  { name: 'Ruby', category: '编程语言' },
  { name: 'Swift', category: '编程语言' },
  { name: 'Kotlin', category: '编程语言' },

  // 前端魔法
  { name: 'React', category: '前端魔法' },
  { name: 'Vue', category: '前端魔法' },
  { name: 'Angular', category: '前端魔法' },
  { name: 'Next.js', category: '前端魔法' },
  { name: 'Nuxt', category: '前端魔法' },
  { name: 'Svelte', category: '前端魔法' },
  { name: 'CSS', category: '前端魔法' },
  { name: 'Sass/SCSS', category: '前端魔法' },
  { name: 'Tailwind CSS', category: '前端魔法' },
  { name: 'HTML', category: '前端魔法' },

  // 后端战技
  { name: 'Node.js', category: '后端战技' },
  { name: 'Express', category: '后端战技' },
  { name: 'NestJS', category: '后端战技' },
  { name: 'Spring', category: '后端战技' },
  { name: 'Django', category: '后端战技' },
  { name: 'FastAPI', category: '后端战技' },
  { name: 'Gin', category: '后端战技' },
  { name: 'GraphQL', category: '后端战技' },
  { name: 'REST API', category: '后端战技' },

  // 数据咒术
  { name: 'SQL', category: '数据咒术' },
  { name: 'PostgreSQL', category: '数据咒术' },
  { name: 'MySQL', category: '数据咒术' },
  { name: 'MongoDB', category: '数据咒术' },
  { name: 'Redis', category: '数据咒术' },
  { name: 'Elasticsearch', category: '数据咒术' },
  { name: 'Kafka', category: '数据咒术' },

  // 云端召唤
  { name: 'AWS', category: '云端召唤' },
  { name: 'GCP', category: '云端召唤' },
  { name: 'Azure', category: '云端召唤' },
  { name: 'Docker', category: '云端召唤' },
  { name: 'Kubernetes', category: '云端召唤' },
  { name: 'Terraform', category: '云端召唤' },
  { name: 'Serverless', category: '云端召唤' },

  // 工具精通
  { name: 'Git', category: '工具精通' },
  { name: 'GitHub Actions', category: '工具精通' },
  { name: 'Jenkins', category: '工具精通' },
  { name: 'Linux', category: '工具精通' },
  { name: 'Vim', category: '工具精通' },

  // 软技能
  { name: '团队管理', category: '软技能光环' },
  { name: '敏捷开发', category: '软技能光环' },
  { name: '技术写作', category: '软技能光环' },
  { name: '技术布道', category: '软技能光环' },
  { name: '代码审查', category: '软技能光环' },
];

export const SKILL_CATEGORIES = [
  '编程语言',
  '前端魔法',
  '后端战技',
  '数据咒术',
  '云端召唤',
  '工具精通',
  '软技能光环',
];
