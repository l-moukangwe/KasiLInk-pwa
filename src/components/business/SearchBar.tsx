import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder = 'Search businesses...' }: SearchBarProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    if (!value) {
      setIsExpanded(false);
    }
  };

  const handleClear = () => {
    onChange('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="relative">
      {!isExpanded ? (
        // Collapsed state - just a button
        <button
          onClick={handleExpand}
          className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-lg hover:shadow-glow-primary transition-all duration-300"
        >
          <Search className="w-5 h-5" />
        </button>
      ) : (
        // Expanded state - full search bar
        <div 
          className="flex items-center gap-2 bg-card border border-border rounded-xl shadow-lg overflow-hidden search-expand"
        >
          <div className="flex-shrink-0 pl-4">
            <Search className="w-5 h-5 text-muted-foreground" />
          </div>
          <Input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={handleCollapse}
            placeholder={placeholder}
            className="flex-1 border-0 bg-transparent h-12 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground"
          />
          {value && (
            <button
              onClick={handleClear}
              className="flex-shrink-0 pr-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => {
              onChange('');
              setIsExpanded(false);
            }}
            className="flex-shrink-0 px-4 py-3 bg-muted hover:bg-muted/80 text-muted-foreground transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
