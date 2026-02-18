import { Sidebar } from './Sidebar';
import { PreviewPanel } from './PreviewPanel';

export function AppShell() {
  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      <Sidebar />
      <PreviewPanel />
    </div>
  );
}
