import { inputCls, labelCls } from "../../constants/nodeStyles";

export function NumberField({ field, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      {field.label && <label className={labelCls}>{field.label}</label>}
      <input
        type="number"
        className={inputCls}
        value={value}
        min={field.min}
        max={field.max}
        step={field.step || 1}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}