import { inputCls, labelCls } from "../../constants/nodeStyles";

export function TextareaField({ field, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      {field.label && <label className={labelCls}>{field.label}</label>}
      <textarea
        className={inputCls + ' resize-none leading-relaxed'}
        value={value}
        placeholder={field.placeholder || ''}
        rows={field.rows || 3}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}