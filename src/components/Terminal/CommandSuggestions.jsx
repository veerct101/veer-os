import { AnimatePresence, motion } from 'framer-motion';

export function CommandSuggestions({
  suggestions,
  selectedIndex,
  onSelect,
  onHover,
}) {
  return (
    <AnimatePresence>
      {suggestions.length > 0 && (
        <motion.div
          className="terminal-suggestions"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.14 }}
          role="listbox"
          aria-label="Command suggestions"
        >
          <div className="suggestions-header">
            <span>Suggestions</span>
            <span className="suggestions-keys">
              Tab complete · ↑↓ navigate · Esc close
            </span>
          </div>

          {suggestions.map((cmd, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                type="button"
                key={cmd.name}
                role="option"
                aria-selected={isSelected}
                className={`suggestion-item ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => onHover(index)}
                onMouseDown={(event) => {
                  // Prevent input blur before selection runs
                  event.preventDefault();
                }}
                onClick={() => onSelect(cmd.name)}
              >
                <div className="suggestion-main">
                  <code className="suggestion-name">{cmd.name}</code>
                  <span className="suggestion-category">{cmd.category}</span>
                </div>
                <span className="suggestion-desc">{cmd.description}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
