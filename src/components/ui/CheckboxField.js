
export function CheckboxField({ field, value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        id={field.name}
        checked={!!value}
        onChange={(e) => onChange(e.target.checked)}
        className="w-3.5 h-3.5 rounded border-slate-300 accent-blue-500 cursor-pointer"
      />
      <label htmlFor={field.name} className="text-xs text-slate-500 cursor-pointer select-none">
        {field.label}
      </label>
    </div>
  );
}