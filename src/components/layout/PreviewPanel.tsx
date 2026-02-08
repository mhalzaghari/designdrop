import { PreviewFrame } from '../preview/PreviewFrame';

export function PreviewPanel() {
  return (
    <div className="bg-gray-50 border-t border-gray-200/60">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-[15px] font-semibold text-gray-900">Live Preview</h2>
          <p className="text-sm text-gray-400">Updates as you make changes above</p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/5">
          <PreviewFrame />
        </div>
      </div>
    </div>
  );
}
