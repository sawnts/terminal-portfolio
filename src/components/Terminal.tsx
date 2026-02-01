'use client';

import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gardenNotes, searchNotes, getNoteBySlug, getStageEmoji } from '@/data/garden';

// ASCII Art Logo - SANTI
const ASCII_LOGO = `
███████╗ █████╗ ███╗   ██╗████████╗██╗
██╔════╝██╔══██╗████╗  ██║╚══██╔══╝██║
███████╗███████║██╔██╗ ██║   ██║   ██║
╚════██║██╔══██║██║╚██╗██║   ██║   ██║
███████║██║  ██║██║ ╚████║   ██║   ██║
╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝`;

const WELCOME_MESSAGE = `
i'm santi. i write, build, and think out loud.
seattle. creativity. no guru shit.

type 'help' to explore.
`;

// Static command outputs
const STATIC_COMMANDS: Record<string, string[]> = {
  help: [
    '',
    'available commands:',
    '',
    '  about       who i am',
    '  now         what i\'m up to',
    '  garden      ideas growing in public',
    '  letters     weekly newsletter',
    '  resources   guides + playbooks',
    '',
    '  clear       clear the terminal',
    '',
  ],
  about: [
    '',
    '> loading santi.exe...',
    '',
    'creative by day, builder by night.',
    '',
    'i work in edtech, but my heart is in building things—',
    'newsletters, websites, words, photographs.',
    '',
    'i started writing online in 2022. since then i\'ve helped',
    'creators and saas founders grow from 100 to 50k subscribers.',
    '',
    'these days i\'m focused on my own projects.',
    'no gurus. no hustle porn. just building things i care about.',
    '',
    'currently: 33, seattle, trying to hit 1500 elo in chess.',
    '',
    '─────────────────────────────────────────────────',
    '',
    'find me:',
    '  twitter  → @santivillanueva',
    '  github   → github.com/sawnts',
    '  email    → hi@santi.wtf',
    '',
  ],
  projects: [
    '',
    '┌─────────────────────────────────────────────────────────────┐',
    '│  PROJECTS                                                   │',
    '├─────────────────────────────────────────────────────────────┤',
    '│                                                             │',
    '│  [01] santi.wtf                                             │',
    '│       my corner of the internet — digital garden,          │',
    '│       essays, resources, and whatever else i\'m thinking.   │',
    '│       → santi.wtf                                          │',
    '│                                                             │',
    '│  [02] santi\'s letters                                       │',
    '│       weekly newsletter on creativity, building,           │',
    '│       and figuring things out. no fluff.                   │',
    '│       → buttondown.com/santi                               │',
    '│                                                             │',
    '│  [03] plothead                                              │',
    '│       something new i\'m cooking up.                        │',
    '│       stay tuned.                                          │',
    '│                                                             │',
    '└─────────────────────────────────────────────────────────────┘',
    '',
  ],
  letters: [
    '',
    '┌─────────────────────────────────────────────────────────────┐',
    '│  SANTI\'S LETTERS                                            │',
    '├─────────────────────────────────────────────────────────────┤',
    '│                                                             │',
    '│  a weekly letter on creativity, building things,           │',
    '│  and thinking for yourself.                                │',
    '│                                                             │',
    '│  no growth hacks. no hustle culture.                       │',
    '│  just honest thoughts from someone figuring it out.        │',
    '│                                                             │',
    '│  → subscribe at buttondown.com/santi                       │',
    '│                                                             │',
    '└─────────────────────────────────────────────────────────────┘',
    '',
  ],
  socials: [
    '',
    '┌─────────────────────────────────────────────────┐',
    '│  CONNECT                                        │',
    '├─────────────────────────────────────────────────┤',
    '│                                                 │',
    '│  twitter   → @santivillanueva                   │',
    '│  github    → github.com/sawnts                  │',
    '│  email     → hi@santi.wtf                       │',
    '│                                                 │',
    '└─────────────────────────────────────────────────┘',
    '',
  ],
  resources: [
    '',
    '┌─────────────────────────────────────────────────────────────┐',
    '│  RESOURCES                                                  │',
    '├─────────────────────────────────────────────────────────────┤',
    '│                                                             │',
    '│  guides and playbooks i\'ve put together.                   │',
    '│  no fluff. just what works.                                │',
    '│                                                             │',
    '│  [01] the newsletter playbook                               │',
    '│       everything i learned growing newsletters              │',
    '│       from 100 to 50k subscribers.                          │',
    '│       → santi.wtf/playbook                                 │',
    '│                                                             │',
    '│  more coming soon.                                          │',
    '│                                                             │',
    '└─────────────────────────────────────────────────────────────┘',
    '',
  ],
};

interface HistoryEntry {
  id: number;
  type: 'input' | 'output' | 'ascii';
  content: string | string[];
}

export default function Terminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idCounter = useRef(0);

  // Initialize with ASCII art and welcome message
  useEffect(() => {
    const initialHistory: HistoryEntry[] = [
      { id: idCounter.current++, type: 'ascii', content: ASCII_LOGO },
      { id: idCounter.current++, type: 'output', content: WELCOME_MESSAGE.split('\n') },
    ];
    setHistory(initialHistory);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Refocus input when typing completes
  useEffect(() => {
    if (!isTyping) {
      inputRef.current?.focus();
    }
  }, [isTyping]);

  // Focus input on click anywhere
  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  // Generate garden command output
  const generateGardenOutput = (): string[] => {
    const featured = gardenNotes.slice(0, 4);
    const output: string[] = [
      '',
      '┌─────────────────────────────────────────────────────────────┐',
      '│  GARDEN                                                     │',
      '├─────────────────────────────────────────────────────────────┤',
      '│                                                             │',
      '│  ideas growing in public. notes evolve over time.          │',
      '│                                                             │',
    ];
    
    featured.forEach(note => {
      const emoji = getStageEmoji(note.stage);
      const title = note.title.padEnd(45);
      output.push(`│  ${emoji} ${title} │`);
    });
    
    output.push('│                                                             │');
    output.push('│  commands:                                                  │');
    output.push('│    ls              list all notes                          │');
    output.push('│    read <slug>     read a note                             │');
    output.push('│    search <query>  search the garden                       │');
    output.push('│                                                             │');
    output.push('└─────────────────────────────────────────────────────────────┘');
    output.push('');
    
    return output;
  };

  // Generate ls command output
  const generateLsOutput = (): string[] => {
    const output: string[] = ['', '> listing garden notes...', ''];
    
    gardenNotes.forEach(note => {
      const emoji = getStageEmoji(note.stage);
      const slug = note.slug.padEnd(25);
      const title = note.title.length > 30 ? note.title.slice(0, 27) + '...' : note.title;
      output.push(`${emoji} ${slug} ${title}`);
    });
    
    output.push('');
    output.push(`${gardenNotes.length} notes in garden`);
    output.push('');
    
    return output;
  };

  // Generate read command output
  const generateReadOutput = (slug: string): string[] => {
    const note = getNoteBySlug(slug);
    
    if (!note) {
      return ['', `note not found: ${slug}`, 'try \'ls\' to see available notes.', ''];
    }
    
    const emoji = getStageEmoji(note.stage);
    const output: string[] = [
      '',
      '─'.repeat(60),
      `${emoji} ${note.title}`,
      `   planted: ${note.planted} | tended: ${note.tended}`,
      `   tags: ${note.tags.join(', ')}`,
      '─'.repeat(60),
      '',
      ...note.content,
      '',
      '─'.repeat(60),
      '',
    ];
    
    return output;
  };

  // Generate search command output
  const generateSearchOutput = (query: string): string[] => {
    if (!query.trim()) {
      return ['', 'usage: search <query>', ''];
    }
    
    const results = searchNotes(query);
    
    if (results.length === 0) {
      return ['', `no notes found for: ${query}`, ''];
    }
    
    const output: string[] = ['', `> searching for "${query}"...`, '', `found ${results.length} note(s):`, ''];
    
    results.forEach(note => {
      const emoji = getStageEmoji(note.stage);
      output.push(`${emoji} ${note.slug}`);
      output.push(`   ${note.title}`);
      output.push('');
    });
    
    output.push('use \'read <slug>\' to view a note.');
    output.push('');
    
    return output;
  };

  // Handle command execution
  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const [command, ...args] = trimmedCmd.split(' ');
    const arg = args.join(' ');
    
    // Add input to history
    setHistory(prev => [...prev, { id: idCounter.current++, type: 'input', content: `~$ ${cmd}` }]);
    
    // Add to command history for up/down navigation
    if (trimmedCmd) {
      setCommandHistory(prev => [...prev, trimmedCmd]);
    }
    setHistoryIndex(-1);

    if (command === 'clear') {
      setHistory([]);
      setTimeout(() => inputRef.current?.focus(), 10);
      return;
    }

    let output: string[] | undefined;

    // Check static commands first
    if (STATIC_COMMANDS[command]) {
      output = STATIC_COMMANDS[command];
    }
    // Garden commands
    else if (command === 'garden') {
      output = generateGardenOutput();
    }
    else if (command === 'ls') {
      output = generateLsOutput();
    }
    else if (command === 'read' || command === 'cat') {
      output = generateReadOutput(arg);
    }
    else if (command === 'search' || command === 'grep') {
      output = generateSearchOutput(arg);
    }
    else if (command === 'now') {
      output = generateReadOutput('now');
    }
    else if (trimmedCmd) {
      output = [`command not found: ${command}`, 'type \'help\' to see what\'s available.', ''];
    }

    if (output) {
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 60));
      setHistory(prev => [...prev, { id: idCounter.current++, type: 'output', content: output }]);
      setIsTyping(false);
      // Refocus input after command completes
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  };

  // Handle key events
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
      // Keep focus on input
      e.currentTarget.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple tab completion for note slugs
      if (input.startsWith('read ') || input.startsWith('cat ')) {
        const prefix = input.startsWith('read ') ? 'read ' : 'cat ';
        const partial = input.slice(prefix.length).toLowerCase();
        const match = gardenNotes.find(n => n.slug.startsWith(partial));
        if (match) {
          setInput(prefix + match.slug);
        }
      }
    }
  };

  return (
    <div 
      className="h-screen w-full bg-[#0a0a0a] flex flex-col overflow-hidden crt-flicker"
      onClick={handleTerminalClick}
    >
      {/* CRT Overlay */}
      <div className="crt-overlay" />

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 lg:p-12 pb-0"
      >
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="popLayout">
            {history.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
              >
                {entry.type === 'ascii' ? (
                  <pre className="text-[#c9a227] text-glow text-[0.45rem] sm:text-[0.55rem] md:text-xs leading-tight whitespace-pre mb-6">
                    {entry.content as string}
                  </pre>
                ) : entry.type === 'input' ? (
                  <div className="text-[#c9a227] text-glow font-medium mt-2">
                    {entry.content as string}
                  </div>
                ) : (
                  <TypewriterText lines={entry.content as string[]} />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Input Line */}
      <div className="p-4 sm:p-6 md:p-8 lg:p-12 pt-4 bg-[#0a0a0a] border-t border-[#1a1a1a]">
        <div className="max-w-3xl mx-auto flex items-center min-h-[44px]">
          <span className="text-[#c9a227] text-glow font-medium mr-2 select-none">~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-[#d4d4d4] outline-none caret-[#c9a227] min-h-[44px]"
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            disabled={isTyping}
            placeholder={isTyping ? '' : 'type a command...'}
          />
          <span className="text-[#c9a227] cursor-blink select-none">▋</span>
        </div>
      </div>
    </div>
  );
}

// Typewriter effect component
function TypewriterText({ lines }: { lines: string[] }) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsComplete(true);
      return;
    }

    const currentLine = lines[currentLineIndex];
    
    if (currentCharIndex <= currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex);
          return newLines;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, 6);
      
      return () => clearTimeout(timeout);
    } else {
      setCurrentLineIndex(prev => prev + 1);
      setCurrentCharIndex(0);
    }
  }, [currentLineIndex, currentCharIndex, lines]);

  // Show all at once if too many lines or complete
  if (lines.length > 12 || isComplete) {
    return (
      <div className="text-[#d4d4d4]">
        {lines.map((line, i) => (
          <div key={i} className="min-h-[1.4em] leading-relaxed">
            {formatLine(line)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="text-[#d4d4d4]">
      {displayedLines.map((line, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-[1.4em] leading-relaxed"
        >
          {formatLine(line)}
        </motion.div>
      ))}
    </div>
  );
}

// Format lines with special styling
function formatLine(line: string) {
  // Dim lines starting with >
  if (line.trim().startsWith('>')) {
    return <span className="text-[#525252]">{line}</span>;
  }
  // Headers (## )
  if (line.trim().startsWith('## ')) {
    return <span className="text-[#c9a227] font-medium">{line}</span>;
  }
  // Horizontal rules
  if (line.match(/^─+$/)) {
    return <span className="text-[#525252]">{line}</span>;
  }
  // Links with arrows - make them clickable
  if (line.includes('→')) {
    const parts = line.split('→');
    const linkText = parts[1]?.trim().replace(/[│\s]+$/, '').trim();
    
    // Determine URL based on content
    let url: string | null = null;
    if (linkText?.startsWith('http')) {
      url = linkText;
    } else if (linkText?.startsWith('@')) {
      // Twitter/social handle
      url = `https://twitter.com/${linkText.slice(1)}`;
    } else if (linkText?.includes('@') && linkText?.includes('.')) {
      // Email address
      url = `mailto:${linkText}`;
    } else if (linkText?.includes('.')) {
      // Domain/URL
      url = `https://${linkText}`;
    }
    
    if (url) {
      return (
        <>
          {parts[0]}→{' '}
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#7dd3fc] hover:underline cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          >
            {linkText}
          </a>
        </>
      );
    }
    return (
      <>
        {parts[0]}→<span className="text-[#7dd3fc]">{parts[1]}</span>
      </>
    );
  }
  // Stage emoji lines
  if (line.match(/^[🌱🌿🌲]/)) {
    return <span className="text-[#d4d4d4]">{line}</span>;
  }
  // Box drawing characters stay normal
  return line || ' ';
}
