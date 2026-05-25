// nodes/BaseNode.js
import { useStore } from "../store";
import { useState, useCallback, useEffect } from "react";
import { COLOR_MAP } from "../constants/nodeStyles";
import { renderField } from "../components/ui";
import NodeHandle from "../components/ui/NodeHandle";
import { Trash2Icon } from "lucide-react";

export function BaseNode({
  id,
  data,
  title,
  color = "teal",
  icon: Icon,
  fields = [],
  handles = [],
  width = 230,
  children,
  footer,
}) {
  const colors = COLOR_MAP[color] || COLOR_MAP.teal;
  const [error, setError] = useState("");

  const updateNodeField = useStore((s) => s.updateNodeField);
  const onDeleteNode = useStore((s) => s.onDeleteNode);

  const [fieldValues, setFieldValues] = useState(() => {
    const s = {};
    fields.forEach((f) => {
      if (f.type === "display") return;
      s[f.name] =
        data?.[f.name] !== undefined ? data[f.name] : (f.defaultValue ?? "");
    });
    return s;
  });

  const handleChange = useCallback(
    (name, value) => {
      setFieldValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      updateNodeField(id, name, value);
    },
    [id, updateNodeField],
  );

  useEffect(() => {
    for (const field of fields) {
      const value = fieldValues[field.name] || "";

      // Required validation
      if (field.required && !value.trim()) {
        setError(`${field.label} is required.`);
        if(data?.hasError !== true){
          updateNodeField(id, "hasError", true);
        }
        return;
      }

      // Pattern validation
      if (
        field.pattern &&
        value.trim() &&
        !new RegExp(field.pattern).test(value)
      ) {
        setError(field.errorMessage || `${field.label} is invalid.`);
        if(data?.hasError !== true){
          updateNodeField(id, "hasError", true);
        }
        return;
      }
    }
    setError("");
    if(data?.hasError === true){
      updateNodeField(id, "hasError", false);
    }
  }, [fieldValues, fields]);

  return (
    <div
      className={`
        bg-white rounded-md border border-slate-200
        shadow-[0_2px_12px_rgba(0,0,0,0.08)]
        hover:shadow-[0_4px_24px_rgba(0,0,0,0.13)]
        transition-shadow duration-200
        ring-1 ring-transparent
        hover:ring-1 ${colors.ring}
      `}
      style={{ width }}
    >
      {/* ── Header ── */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-slate-100">
        {/* Colored status dot */}
        <span
          className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colors.dot}`}
        />

        {/* Title */}
        <span
          className={`text-[13px] font-semibold ${colors.header} flex-1 leading-none`}
        >
          {title}
        </span>

        {/* Icon */}
        {Icon && <Icon size={14} className="text-slate-400 flex-shrink-0" />}
        <button
          onClick={() => onDeleteNode(id)}
          className="w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
         <Trash2Icon className="text-red-500" size={12} />
        </button>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col gap-2.5 px-3.5 pt-2.5 pb-3">
        {" "}
        {error && (
          <div
            className="
      rounded-md
      border border-rose-200
      bg-rose-50
      px-2 py-1.5
      text-[10px]
      text-rose-700
    "
          >
            {error}
          </div>
        )}
        {children
          ? children({ fieldValues, handleChange })
          : fields.map((field) => {
              if (field.type === "display")
                return renderField(field, null, null);
              return renderField(field, fieldValues[field.name] ?? "", (val) =>
                handleChange(field.name, val),
              );
            })}
        {footer && (
          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-400 leading-relaxed">
            {footer}
          </div>
        )}
      </div>

      {/* ── Handles ── */}
      {handles.map((handle, i) => (
        <NodeHandle key={i} handle={handle} id={id} accent={colors.accent} />
      ))}
    </div>
  );
}
