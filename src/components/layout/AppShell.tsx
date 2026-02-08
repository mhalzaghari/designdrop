import { Sidebar } from './Sidebar';
import { PreviewPanel } from './PreviewPanel';

export function AppShell() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <PreviewPanel />
    </div>
  );
}
