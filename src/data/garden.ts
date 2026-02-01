export interface GardenNote {
  slug: string;
  title: string;
  stage: 'seedling' | 'growing' | 'evergreen';
  planted: string;
  tended: string;
  tags: string[];
  content: string[];
}

export const gardenNotes: GardenNote[] = [
  {
    slug: 'digital-garden',
    title: 'building this garden',
    stage: 'growing',
    planted: '2026-01-24',
    tended: '2026-01-25',
    tags: ['projects', 'meta'],
    content: [
      'this is a digital garden — a place for ideas to grow over time.',
      '',
      '## why a garden?',
      '',
      'blogs are streams — newest first, then forgotten.',
      'gardens are different. notes evolve. old ideas connect to new ones.',
      'the structure grows organically.',
      '',
      'it\'s less about *publishing* and more about *thinking in public*.',
      '',
      '## the basics',
      '',
      'notes live as simple text files on my computer.',
      'i write them in obsidian. when i\'m ready to share,',
      'a simple script converts them to web pages.',
      '',
      '## how ideas connect',
      '',
      'linking is thinking. notes connect to other notes.',
      'backlinks show "what links here" at the bottom.',
      '',
      'it\'s like a personal wikipedia, but messier and more honest.',
      '',
      '## how ideas evolve',
      '',
      '🌱 seedling — rough thoughts, barely formed',
      '🌿 growing — taking shape, needs tending',
      '🌲 evergreen — solid, stable ideas',
      '',
      '→ see also: linking-is-thinking, power-of-writing-online',
    ],
  },
  {
    slug: 'power-of-writing-online',
    title: 'the power of writing online',
    stage: 'evergreen',
    planted: '2026-01-12',
    tended: '2026-01-12',
    tags: ['writing', 'creativity'],
    content: [
      'the person who can string together words that evoke emotion,',
      'facilitate insight, and entertain readers has a huge competitive',
      'advantage in today\'s digital world.',
      '',
      'writing is persuasion, entertainment, and connection at scale.',
      'but writing online is more than self-expression. it\'s self-discovery.',
      '',
      '## 10 reasons to write online',
      '',
      '1. zero barriers — free, portable, ultimate creative freedom',
      '2. connects you with people from your future',
      '3. perfect for introverts building a brand',
      '4. helps you think better — you don\'t know what you think until you write it',
      '5. builds trust through owned channels like email',
      '6. fast feedback loops accelerate learning',
      '7. skill multiplier — sharpens everything else',
      '8. compounds over time (unlike social posts)',
      '9. creates focus in a distracted world',
      '10. good for mental health and personal development',
      '',
      '> "if you wish you would take something more seriously, do it publicly…',
      '>  social pressure forces you to up your game." — james clear',
      '',
      'the internet rewards people who think well.',
      'each post is an advertisement for the opportunities you want to attract.',
      '',
      '→ see also: digital-garden, linking-is-thinking',
    ],
  },
  {
    slug: 'linking-is-thinking',
    title: 'linking is thinking',
    stage: 'growing',
    planted: '2026-01-06',
    tended: '2026-01-24',
    tags: ['writing', 'digital-garden'],
    content: [
      'good ideas don\'t live in isolation. they live in relationship.',
      '',
      'linking notes is the act of drawing explicit connections between ideas.',
      'not filing — connecting.',
      '',
      'a note isn\'t valuable because it\'s stored somewhere fancy.',
      'it\'s valuable because it touches other notes in meaningful ways.',
      '',
      '## why',
      '',
      'creativity is combinatorial. new ideas emerge from cross-pollination.',
      'the more connections you make, the more surface area for insight.',
      '',
      'linking forces clarity. you can\'t connect an idea you don\'t understand.',
      'the act of asking "what does this relate to?" sharpens the thought.',
      '',
      '## how',
      '',
      '1. link as you write — don\'t wait',
      '2. link to ideas, not categories',
      '3. link bidirectionally',
      '4. link with intention — ask why the connection matters',
      '5. revisit and relink — best connections come from rereading',
      '',
      'the goal isn\'t to link everything. it\'s to link meaningfully.',
      'quality over quantity. every link should earn its place.',
      '',
      '→ see also: digital-garden, evergreen-notes',
    ],
  },
  {
    slug: 'evergreen-notes',
    title: 'evergreen notes are for thinking',
    stage: 'evergreen',
    planted: '2026-01-05',
    tended: '2026-01-20',
    tags: ['writing', 'thinking'],
    content: [
      'evergreen notes aren\'t about collecting information.',
      'they\'re about developing ideas.',
      '',
      'the goal isn\'t to archive — it\'s to think.',
      '',
      'a good evergreen note:',
      '• captures one atomic idea',
      '• is written in your own words',
      '• connects to other ideas',
      '• evolves over time',
      '',
      'most "note-taking" is just hoarding.',
      'highlighting a book doesn\'t mean you understood it.',
      'copying a quote doesn\'t mean you internalized it.',
      '',
      'evergreen notes force engagement.',
      'you have to wrestle with the idea, restate it, connect it.',
      'that\'s where the learning happens.',
      '',
      '→ see also: linking-is-thinking, digital-garden',
    ],
  },
  {
    slug: 'david-ogilvy',
    title: 'david ogilvy',
    stage: 'seedling',
    planted: '2026-01-15',
    tended: '2026-01-15',
    tags: ['people', 'advertising', 'writing'],
    content: [
      '"the father of advertising"',
      '',
      'founded ogilvy & mather. wrote "confessions of an advertising man."',
      'believed advertising should sell, not just entertain.',
      '',
      '## favorite quotes',
      '',
      '"i don\'t know the rules of grammar... if you\'re trying to persuade',
      ' people to do something, or buy something, it seems to me you should',
      ' use their language."',
      '',
      '"the best ideas come as jokes. make your thinking as funny as possible."',
      '',
      '"never stop testing, and your advertising will never stop improving."',
      '',
      '→ see also: power-of-writing-online',
    ],
  },
  {
    slug: 'now',
    title: 'now',
    stage: 'evergreen',
    planted: '2026-01-01',
    tended: '2026-01-29',
    tags: ['personal'],
    content: [
      'what i\'m up to recently:',
      '',
      '• slinging software by day',
      '• tending this digital garden',
      '• working my way up to 1500 elo on chess.com',
      '• trying to get in the best shape of my life at 33',
      '• reading the handmaid\'s tale by margaret atwood',
      '',
      'location: seattle, wa',
      '',
      'last updated: january 29, 2026',
    ],
  },
];

export function searchNotes(query: string): GardenNote[] {
  const q = query.toLowerCase();
  return gardenNotes.filter(note => 
    note.title.toLowerCase().includes(q) ||
    note.tags.some(tag => tag.toLowerCase().includes(q)) ||
    note.content.some(line => line.toLowerCase().includes(q))
  );
}

export function getNoteBySlug(slug: string): GardenNote | undefined {
  return gardenNotes.find(note => note.slug === slug);
}

export function getStageEmoji(stage: string): string {
  switch (stage) {
    case 'seedling': return '🌱';
    case 'growing': return '🌿';
    case 'evergreen': return '🌲';
    default: return '📝';
  }
}
