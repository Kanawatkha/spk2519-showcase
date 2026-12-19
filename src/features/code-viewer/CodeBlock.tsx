import { ArrowDown, Check, Copy } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { UI_TEXT } from '@/config/site';
import { copyToClipboard } from '@/lib/clipboard';
import { cn } from '@/lib/cn';
import { formatBytes } from '@/lib/format';
import { tokenizeEditorialLine, type SyntaxTone } from '@/lib/syntaxHighlight';

type CodeBlockProps = {
  file: string;
  sizeBytes: number;
  lineCount: number;
  content: string;
  onCopied?: () => void;
};

const TONE_CLASS: Record<SyntaxTone, string> = {
  ink: 'text-ink',
  charcoal: 'text-charcoal',
  muted: 'text-ink-muted',
  subtle: 'text-ink-subtle',
  bold: 'text-ink font-medium',
};

export function CodeBlock({ file, sizeBytes, lineCount, content, onCopied }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [demoJumpIdx, setDemoJumpIdx] = useState(0);
  const lineRefs = useRef<Map<number, HTMLTableRowElement>>(new Map());

  const lines = useMemo(() => content.split(/\r?\n/), [content]);

  const demoLines = useMemo(() => {
    const indices: number[] = [];
    lines.forEach((line, idx) => {
      if (line.includes('[SHOWCASE DEMO]')) {
        indices.push(idx);
      }
    });
    return indices;
  }, [lines]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopied(true);
      onCopied?.();
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleJumpDemo = () => {
    if (demoLines.length === 0) return;
    const targetIdx = demoLines[demoJumpIdx % demoLines.length];
    if (targetIdx === undefined) return;
    const row = lineRefs.current.get(targetIdx);
    row?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
    setDemoJumpIdx((prev) => (prev + 1) % demoLines.length);
  };

  return (
    <div className="flex flex-col flex-1 min-w-0 min-h-0 bg-canvas">
      <div className="px-3 sm:px-4 py-1.5 sm:py-2 border-b border-hairline bg-surface-card flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="hidden sm:inline font-mono text-[13px] font-medium text-ink truncate">
            {file}
          </span>
          <span className="hidden sm:inline-flex">
            <Badge variant="oat">{UI_TEXT.readOnlyNotice}</Badge>
          </span>
          <span className="mono-xs text-ink-subtle tabular truncate">
            {lineCount} LINES · {formatBytes(sizeBytes)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {demoLines.length > 0 && (
            <Button variant="small" onClick={handleJumpDemo}>
              <ArrowDown className="size-3" aria-hidden="true" />
              <span>
                {UI_TEXT.demoPatchJump} ({demoLines.length})
              </span>
            </Button>
          )}

          <Button variant="small" onClick={handleCopy}>
            <span className="inline-flex items-center gap-1.5 transition-transform duration-150 ease-[var(--ease-spring)]">
              {copied ? (
                <>
                  <Check className="size-3.5 anim-view-fade" aria-hidden="true" />
                  <span>{UI_TEXT.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5 anim-view-fade" aria-hidden="true" />
                  <span>{UI_TEXT.copyCode}</span>
                </>
              )}
            </span>
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto font-mono text-[12px] sm:text-[13px] leading-[1.65] bg-canvas">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => {
              const isDemo = line.includes('[SHOWCASE DEMO]');
              const tokens = tokenizeEditorialLine(line);
              return (
                <tr
                  key={idx}
                  ref={(el) => {
                    if (el) lineRefs.current.set(idx, el);
                    else lineRefs.current.delete(idx);
                  }}
                  data-demo-line={isDemo ? 'true' : undefined}
                  className={cn(
                    isDemo
                      ? 'bg-surface-card border-l-2 border-primary'
                      : 'hover:bg-surface-card/70',
                  )}
                >
                  <td
                    aria-hidden="true"
                    className={cn(
                      'sticky left-0 z-10 w-9 px-2 sm:w-12 sm:px-3 select-none py-0 text-right text-ink-subtle border-r border-hairline tabular align-top',
                      isDemo ? 'bg-surface-card' : 'bg-canvas',
                    )}
                  >
                    {idx + 1}
                  </td>
                  <td className="px-3 sm:px-4 py-0 whitespace-pre">
                    {tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={TONE_CLASS[tok.tone]}>
                        {tok.text}
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
