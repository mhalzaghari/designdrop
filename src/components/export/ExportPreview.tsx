interface ExportPreviewProps {
  markdown: string;
  onClose: () => void;
  onDownload: () => void;
}

export function ExportPreview({ markdown, onClose, onDownload }: ExportPreviewProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">design.md Preview</h2>
            <p className="text-sm text-gray-500">This is what your exported file will contain</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap leading-relaxed">
            {markdown}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              Drop this file into your project root and tell your AI assistant to follow it.
            </div>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="text-sm text-gray-600 px-4 py-2 rounded-lg border border-gray-200 hover:bg-white transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onDownload();
                  onClose();
                }}
                className="text-sm text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
