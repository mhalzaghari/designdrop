import { useDesignStore } from '../../store/design-store';
import { templates } from '../../data/templates';

export function TemplateSelector() {
  const templateId = useDesignStore((s) => s.system.templateId);
  const selectTemplate = useDesignStore((s) => s.selectTemplate);

  return (
    <div className="grid grid-cols-1 gap-1.5">
      {templates.map((t) => {
        const active = templateId === t.id;
        return (
          <button
            key={t.id}
            onClick={() => selectTemplate(t.id)}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all duration-150 ${
              active
                ? 'bg-blue-50 ring-2 ring-blue-500/40'
                : 'hover:bg-gray-50'
            }`}
          >
            <span className="text-lg">{t.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className={`text-[13px] font-semibold ${active ? 'text-blue-700' : 'text-gray-800'}`}>
                {t.name}
              </div>
              <div className="text-[11px] text-gray-400 leading-snug truncate">{t.description}</div>
            </div>
            {active && (
              <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}
