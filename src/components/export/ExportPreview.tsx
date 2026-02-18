import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface ExportPreviewProps {
  markdown: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDownload: () => void;
}

export function ExportPreview({ markdown, open, onOpenChange, onDownload }: ExportPreviewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col gap-0 p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="text-base">design.md Preview</DialogTitle>
          <DialogDescription>
            This is what your exported file will contain
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-auto px-6 py-4">
          <pre className="text-xs font-mono text-foreground/80 whitespace-pre-wrap leading-relaxed">
            {markdown}
          </pre>
        </div>

        <DialogFooter className="px-6 py-4 border-t bg-muted/30 sm:justify-between">
          <p className="text-xs text-muted-foreground flex-1 hidden sm:block">
            Drop this file into your project root and tell your AI assistant to follow it.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                onDownload();
                onOpenChange(false);
              }}
            >
              Download
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
