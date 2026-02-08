import { useState } from 'react';
import { useDesignStore } from '../../store/design-store';
import { generateDesignMarkdown, downloadMarkdown } from '../../lib/generate-markdown';
import { ExportPreview } from './ExportPreview';

export function ExportButton() {
  const system = useDesignStore((s) => s.system);
  const [showPreview, setShowPreview] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  const markdown = generateDesignMarkdown(system);

  const handleDownload = () => {
    downloadMarkdown(markdown);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <>
      <div className="space-y-2.5">
        <button
          onClick={handleDownload}
          className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-[13px] font-semibold rounded-xl px-4 py-3 hover:from-blue-700 hover:to-violet-700 transition-all shadow-sm active:scale-[0.98]"
        >
          Download design.md
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPreview(true)}
            className="flex-1 bg-gray-100 text-gray-600 text-[11px] font-medium rounded-lg px-3 py-2 hover:bg-gray-200 transition-colors"
          >
            Preview
          </button>
          <button
            onClick={handleCopy}
            className={`flex-1 text-[11px] font-medium rounded-lg px-3 py-2 transition-all ${
              showCopied
                ? 'bg-green-50 text-green-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {showCopied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {showPreview && (
        <ExportPreview
          markdown={markdown}
          onClose={() => setShowPreview(false)}
          onDownload={handleDownload}
        />
      )}
    </>
  );
}
