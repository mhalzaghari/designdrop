import { useState } from 'react';
import { useDesignStore } from '../../store/design-store';
import { generateDesignMarkdown, downloadMarkdown } from '../../lib/generate-markdown';
import { ExportPreview } from './ExportPreview';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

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
      <div className="space-y-2">
        <Button className="w-full" onClick={handleDownload}>
          Download design.md
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => setShowPreview(true)}>
            Preview
          </Button>
          <Button
            variant="outline"
            className={`flex-1 ${showCopied ? 'border-green-200 bg-green-50 text-green-700 hover:bg-green-50 hover:text-green-700' : ''}`}
            onClick={handleCopy}
          >
            {showCopied ? <><Check className="size-3.5" /> Copied!</> : 'Copy'}
          </Button>
        </div>
      </div>

      <ExportPreview
        markdown={markdown}
        open={showPreview}
        onOpenChange={setShowPreview}
        onDownload={handleDownload}
      />
    </>
  );
}
