/* eslint-disable @typescript-eslint/no-explicit-any */
export function deepMerge<T>(target: T, source: Partial<T>): T {
  const output: any = { ...target };

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceVal = (source as any)[key];
      const targetVal = (target as any)[key];

      if (
        sourceVal &&
        typeof sourceVal === 'object' &&
        !Array.isArray(sourceVal) &&
        targetVal &&
        typeof targetVal === 'object' &&
        !Array.isArray(targetVal)
      ) {
        output[key] = deepMerge(targetVal, sourceVal);
      } else if (sourceVal !== undefined) {
        output[key] = sourceVal;
      }
    }
  }

  return output as T;
}
