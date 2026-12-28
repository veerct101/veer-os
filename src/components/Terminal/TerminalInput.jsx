import { forwardRef, useState } from 'react';
import { CornerDownLeft } from 'lucide-react';
import { useAutocomplete } from '../../hooks/useAutocomplete.js';
import { CommandSuggestions } from './CommandSuggestions.jsx';

export const TerminalInput = forwardRef(function TerminalInput(
  { onExecute, commandHistory, disabled = false },
  ref
) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const autocomplete = useAutocomplete(value, {
    enabled: isFocused && !disabled,
  });

  const handleSubmit = (commandText) => {
    const target = (commandText ?? value).trim();
    if (!target) return;

    onExecute(target);
    setValue('');
    commandHistory.resetCursor();
    autocomplete.closeSuggestions();
  };

  const handleKeyDown = (event) => {
    // Allow normal text editing shortcuts & horizontal cursor movement
    if (event.ctrlKey || event.metaKey || event.altKey) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        handleSubmit('clear');
      }
      return;
    }

    if (event.key === 'Tab') {
      const completion = autocomplete.getTabCompletion();
      if (completion) {
        event.preventDefault();
        setValue(completion);
        autocomplete.closeSuggestions();
      }
      return;
    }

    if (event.key === 'Escape') {
      if (autocomplete.isOpen) {
        event.preventDefault();
        autocomplete.closeSuggestions();
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      if (autocomplete.isOpen) {
        event.preventDefault();
        autocomplete.highlightPrev();
        return;
      }

      const prevCommand = commandHistory.navigateUp(value);
      if (prevCommand !== null) {
        event.preventDefault();
        setValue(prevCommand);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      if (autocomplete.isOpen) {
        event.preventDefault();
        autocomplete.highlightNext();
        return;
      }

      const nextCommand = commandHistory.navigateDown();
      if (nextCommand !== null) {
        event.preventDefault();
        setValue(nextCommand);
      }
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = autocomplete.getSelectedSuggestion();
      if (selected) {
        handleSubmit(selected.name);
      } else {
        handleSubmit(value);
      }
    }
  };

  const handleChange = (event) => {
    setValue(event.target.value);
    if (commandHistory.isBrowsingHistory) {
      commandHistory.resetCursor();
    }
  };

  return (
    <div className="terminal-input-zone">
      <CommandSuggestions
        suggestions={autocomplete.suggestions}
        selectedIndex={autocomplete.selectedIndex}
        onHover={autocomplete.setSelectedIndex}
        onSelect={(cmdName) => handleSubmit(cmdName)}
      />

      <form
        className={`terminal-input-bar ${isFocused ? 'is-focused' : ''}`}
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit(value);
        }}
      >
        <label htmlFor="veer-terminal-input" className="prompt-prefix">
          root@veer:~$
        </label>

        <div className="terminal-input-field-wrap">
          <input
            ref={ref}
            id="veer-terminal-input"
            type="text"
            className="terminal-input-field"
            value={value}
            disabled={disabled}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="type a command (e.g. help, about, skills, github)..."
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            aria-autocomplete="list"
            aria-expanded={autocomplete.isOpen}
          />
          {isFocused && value.length === 0 && (
            <span className="terminal-blinking-cursor" aria-hidden="true" />
          )}
        </div>

        <button
          type="submit"
          className="terminal-submit-btn"
          aria-label="Execute command"
          title="Execute command (Enter)"
        >
          <CornerDownLeft size={15} />
        </button>
      </form>
    </div>
  );
});
