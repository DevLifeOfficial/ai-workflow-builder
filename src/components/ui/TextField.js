import { inputCls, labelCls } from "../../constants/nodeStyles";

export function TextField({ field, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      {field.label && <label className={labelCls}>{field.label}</label>}
      <input
        type="text"
        className={inputCls}
        value={value}
        placeholder={field.placeholder || ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}