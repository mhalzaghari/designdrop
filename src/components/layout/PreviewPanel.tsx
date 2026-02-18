import { PreviewFrame } from '../preview/PreviewFrame';
import { ComponentLibrary } from '../preview/ComponentLibrary';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export function PreviewPanel() {
  return (
    <Tabs defaultValue="app" className="flex-1 overflow-y-auto bg-gray-50">
      {/* Mode toggle */}
      <div className="sticky top-0 z-10 bg-gray-50 px-6 pt-4 pb-2">
        <TabsList>
          <TabsTrigger value="app">App Preview</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
        </TabsList>
      </div>

      <div className="px-6 pb-6">
        <div className="rounded-xl overflow-hidden shadow-lg ring-1 ring-black/5">
          <TabsContent value="app" className="mt-0">
            <PreviewFrame />
          </TabsContent>
          <TabsContent value="components" className="mt-0">
            <ComponentLibrary />
          </TabsContent>
        </div>
      </div>
    </Tabs>
  );
}
