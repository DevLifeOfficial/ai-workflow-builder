import { labelCls } from "../../constants/nodeStyles";

export function DisplayField({ field }) {
  return (
    <div className="flex flex-col gap-1">
      {field.label && <label className={labelCls}>{field.label}</label>}
      <div className="rounded-md border border-slate-200 bg-slate-50 text-slate-500 text-xs px-2.5 py-1.5 leading-relaxed">
        {field.value}
      </div>
    </div>
  );
}