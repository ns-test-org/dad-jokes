'use client';

import { useEffect, useState, useRef } from 'react';

const dadJokes = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "I invented a new word: Plagiarism!",
  "Why don't skeletons fight each other? They don't have the guts.",
  "What do you call a fake noodle? An impasta!",
  "Why did the scarecrow win an award? He was outstanding in his field!",
  "I only know 25 letters of the alphabet. I don't know y.",
  "What do you call a bear with no teeth? A gummy bear!",
  "Why don't eggs tell jokes? They'd crack each other up!",
  "What's the best thing about Switzerland? I don't know, but the flag is a big plus.",
  "Why did the math book look so sad? Because it had too many problems!",
  "What do you call a sleeping bull? A bulldozer!",
  "Why don't programmers like nature? It has too many bugs.",
  "What's orange and sounds like a parrot? A carrot!",
  "Why did the coffee file a police report? It got mugged!",
  "What do you call a dinosaur that crashes his car? Tyrannosaurus Wrecks!"
];

interface TerminalLine {
  type: 'input' | 'output' | 'system';
  content: string;
  timestamp?: string;
}

export default function MatrixTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', content: 'MATRIX TERMINAL v2.1.0 - Dad Joke Edition' },
    { type: 'system', content: 'Wake up, Neo... and enjoy some dad jokes!' },
    { type: 'system', content: 'Type "help" for available commands' },
    { type: 'output', content: 'user@matrix:~$ ' }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input and scroll to bottom
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  // Matrix rain effect characters
  const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  const getRandomJoke = () => {
    return dadJokes[Math.floor(Math.random() * dadJokes.length)];
  };



  const executeCommand = (command: string) => {
    const cmd = command.toLowerCase().trim();
    
    // Add the command to terminal
    setLines(prev => [
      ...prev.slice(0, -1), // Remove the prompt line
      { type: 'input', content: `user@matrix:~$ ${command}` }
    ]);

    setTimeout(() => {
      let response = '';
      
      switch (cmd) {
        case 'help':
          response = `Available commands:
  help     - Show this help message
  joke     - Get a random dad joke
  matrix   - Enter the Matrix
  whoami   - Display user information
  date     - Show current date and time
  clear    - Clear the terminal
  exit     - Exit the Matrix (just kidding, you can't)`;
          break;
          
        case 'joke':
          response = getRandomJoke();
          break;
          
        case 'matrix':
          response = `You take the red pill... you stay in Wonderland, and I show you how deep the rabbit hole goes.
Remember: all I'm offering is the truth – nothing more.
Also, here's a joke: ${getRandomJoke()}`;
          break;
          
        case 'whoami':
          response = `You are Neo, the chosen one... who loves dad jokes!
User: neo
Groups: matrix, joke-lovers, chosen-ones
Shell: /bin/matrix-bash`;
          break;
          
        case 'date':
          response = new Date().toString();
          break;
          
        case 'clear':
          setLines([
            { type: 'system', content: 'MATRIX TERMINAL v2.1.0 - Dad Joke Edition' },
            { type: 'output', content: 'user@matrix:~$ ' }
          ]);
          return;
          
        case 'exit':
          response = `There is no escape from the Matrix... or from dad jokes!
Here's one for the road: ${getRandomJoke()}`;
          break;
          
        case '':
          // Empty command, just show new prompt
          setLines(prev => [...prev, { type: 'output', content: 'user@matrix:~$ ' }]);
          return;
          
        default:
          response = `Command not found: ${command}
Type "help" for available commands.
Here's a consolation joke: ${getRandomJoke()}`;
      }
      
      setLines(prev => [
        ...prev,
        { type: 'system', content: response },
        { type: 'output', content: 'user@matrix:~$ ' }
      ]);
    }, 300);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
      setCurrentInput('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentInput(e.target.value);
  };

  return (
    <div className="h-screen bg-black text-green-400 font-mono overflow-hidden relative">
      {/* Matrix rain background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '3s'
            }}
          >
            {Array.from({ length: 30 }).map((_, j) => (
              <div
                key={j}
                className="text-xs opacity-30"
                style={{
                  animationDelay: `${j * 0.1}s`
                }}
              >
                {matrixChars[Math.floor(Math.random() * matrixChars.length)]}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Terminal content */}
      <div
        ref={terminalRef}
        className="h-full p-4 overflow-y-auto relative z-10"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line, index) => (
          <div key={index} className="mb-1">
            {line.type === 'system' && (
              <div className="text-green-300">{line.content}</div>
            )}
            {line.type === 'input' && (
              <div className="text-green-400">{line.content}</div>
            )}
            {line.type === 'output' && (
              <div className="flex items-center">
                <span className="text-green-400">{line.content}</span>
                {index === lines.length - 1 && (
                  <>
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentInput}
                      onChange={handleInputChange}
                      onKeyPress={handleKeyPress}
                      className="bg-transparent border-none outline-none text-green-400 flex-1 font-mono"

                      autoComplete="off"
                      spellCheck="false"
                    />
                    <span className="animate-pulse text-green-400">█</span>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-green-900 bg-opacity-20 text-green-300 text-xs p-2 border-t border-green-700">
        <div className="flex justify-between">
          <span>MATRIX TERMINAL - Connected to Zion</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
}






