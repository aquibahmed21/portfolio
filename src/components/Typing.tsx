import { useEffect, useState } from 'react';

interface TypingProps { words: string[]; className?: string }

// Types a word, pauses, deletes it, moves on. Shows the first word statically for reduced motion.
const Typing = ({ words, className = '' }: TypingProps) => {
  const [text, setText] = useState('');
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (reduce) { setText(words[0]); return; }
    let i = 0, n = 0, deleting = false, t = 0;
    const tick = () => {
      const word = words[i];
      n += deleting ? -1 : 1;
      setText(word.slice(0, n));
      let delay = deleting ? 38 : 85 + Math.random() * 45;
      if (!deleting && n === word.length) { deleting = true; delay = 1600; }
      else if (deleting && n === 0) { deleting = false; i = (i + 1) % words.length; delay = 350; }
      t = window.setTimeout(tick, delay);
    };
    t = window.setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [words, reduce]);

  return (
    <span className={className}>
      <span aria-label={words.join(', ')}>{text}</span>
      <span aria-hidden className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-blink bg-current" />
    </span>
  );
};

export default Typing;
