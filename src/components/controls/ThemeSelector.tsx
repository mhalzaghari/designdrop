import { useDesignStore } from '../../store/design-store';
import { themes } from '../../data/themes';

export function ThemeSelector() {
  const themeId = useDesignStore((s) => s.system.themeId);
  const applyTheme = useDesignStore((s) => s.applyTheme);

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => applyTheme(null)}
        className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-150 ${
          themeId === null
            ? 'bg-gray-900 text-white shadow-sm'
            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
        }`}
      >
        Default
      </button>
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => applyTheme(t.id)}
          className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-150 ${
            themeId === t.id
              ? 'bg-gray-900 text-white shadow-sm'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
          title={t.description}
        >
          {t.emoji} {t.name}
        </button>
      ))}
    </div>
  );
}
