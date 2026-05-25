import { inputCls, labelCls } from "../../constants/nodeStyles";

export function SelectField({ field, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      {field.label && <label className={labelCls}>{field.label}</label>}
      <select
        className={inputCls + ' cursor-pointer bg-white'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {(field.options || []).map((opt) => {
          const label = typeof opt === 'object' ? opt.label : opt;
          const val   = typeof opt === 'object' ? opt.value : opt;
          return <option key={val} value={val}>{label}</option>;
        })}
      </select>
    </div>
  );
}