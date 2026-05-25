// nodes/textNode.js
import { useState, useEffect, useRef } from "react";
import { Handle, Position } from "reactflow";
import { Type, Plus, Trash2Icon } from "lucide-react";
import { useStore } from "../store";

const VAR_REGEX = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;

// Extract variables from {{variable}}
function extractVars(text) {
  const found = [];
  const seen = new Set();

  let match;

  VAR_REGEX.lastIndex = 0;

  while ((match = VAR_REGEX.exec(text)) !== null) {
    const variable = match[1].trim();

    if (!seen.has(variable)) {
      seen.add(variable);
      found.push(variable);
    }
  }

  return found;
}

// Text measurement
const _canvas =
  typeof document !== "undefined" ? document.createElement("canvas") : null;

const _ctx = _canvas?.getContext("2d");

function longestLineWidth(text, font = "12px ui-sans-serif, system-ui") {
  if (!_ctx) return 220;

  _ctx.font = font;

  return Math.max(
    0,
    ...text.split("\n").map((line) => _ctx.measureText(line).width),
  );
}

// Component
export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [error, setError] = useState("");

  const [vars, setVars] = useState(() => extractVars(data?.text || ""));

  const taRef = useRef(null);

  // Store
  const { nodes, addNode,edges, setEdges, getNodeID, updateNodeField, onDeleteNode } = useStore((state) => ({
    nodes: state.nodes,
    addNode: state.addNode,
    edges: state.edges,
    setEdges: state.setEdges,
    getNodeID: state.getNodeID,
    updateNodeField: state.updateNodeField,
    onDeleteNode: state.onDeleteNode,
  }));

  const handleTextChange = (e) => {
  const val = e.target.value;
  setText(val);
  updateNodeField(id, "text", val); 
};

  // Extract vars on text change
  useEffect(() => {
    setVars(extractVars(text));
  }, [text]);

  useEffect(() => {
    if (!text.trim()) {
      setError("Text content is required.");
      if (data?.hasError !== true) {
        updateNodeField(id, "hasError", true);
      }
    } else {
      setError("");
      if (data?.hasError === true) {
        updateNodeField(id, "hasError", false);
      }
    }
  }, [text]);

  // Existing input names
  const existingInputs = nodes
    .filter((n) => n.type === "customInput")
    .map((n) => n.data?.inputName)
    .filter(Boolean);

  // Undefined variable detection
  const hasUndefinedVar = vars.some((v) => !existingInputs.includes(v));

  // Auto connect to input nodes
  useEffect(() => {
  vars.forEach((variable) => {
    const matchingInput = nodes.find(
      (n) =>
        n.type === "customInput" &&
        n.data?.inputName === variable
    );

    if (!matchingInput) return;

    const edgeId =
      `${matchingInput.id}-${id}-${variable}`;

    const alreadyExists = edges.some(
      (e) => e.id === edgeId
    );

    if (alreadyExists) return;

    setEdges((eds) => [
      ...eds,
      {
        id: edgeId,

        source: matchingInput.id,
        target: id,

        sourceHandle: `${matchingInput.id}-value`,
        targetHandle: `${id}-${variable}`,

        type: "smoothstep",

        animated: true,

        style: {
          stroke: "#14b8a6",
          strokeWidth: 2,
        },
      },
    ]);
  });
}, [vars, nodes, id, setEdges]);

  // Auto resize textarea
  useEffect(() => {
    const el = taRef.current;

    if (!el) return;

    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  // Dynamic sizing
  const nodeWidth = Math.min(480, Math.max(220, longestLineWidth(text) + 72));

  // Handle positioning
  const handleStep = vars.length > 0 ? 100 / (vars.length + 1) : 50;

  // Auto create input node
  const createInputNode = (variable) => {
    if (existingInputs.includes(variable)) return;

    const nodeID = getNodeID("customInput");

    addNode({
      id: nodeID,
      type: "customInput",

      position: {
        x: Math.random() * 200 + 50,
        y: Math.random() * 300 + 50,
      },

      data: {
        id: nodeID,
        inputName: variable,
        inputType: "Text",
      },
    });
  };

  return (
    <div
      className=" bg-white rounded-md border border-slate-200 shadow-[0_2px_12px_rgba(0,0,0,0.08)]
        hover:shadow-[0_4px_24px_rgba(0,0,0,0.13)] transition-shadow duration-200"
      style={{
        width: nodeWidth,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-slate-100 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-teal-500 flex-shrink-0" />

        <span className="flex-1 text-[13px] font-semibold  text-teal-600  leading-none">
          Text
        </span>

        {vars.length > 0 && (
          <span
            className="rounded-full border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[10px]font-mono
              text-teal-600"
          >
            {vars.length} var
            {vars.length > 1 ? "s" : ""}
          </span>
        )}

        <Type size={14} className="text-slate-400 flex-shrink-0" />
        <button
          onClick={() => onDeleteNode(id)}
          className="w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <Trash2Icon className="text-red-500" size={12} />
        </button>
      </div>

      {/* Body */}
      <div
        className="flex flex-col gap-2 px-3.5 pt-2.5 pb-3
        "
      >
        <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Content
        </label>

        {/* Variable badges */}
        {vars.length > 0 && (
          <div className="mt-0.5 flex flex-wrap gap-1">
            {vars.map((v) => {
              const isUndefined = !existingInputs.includes(v) || error;

              return (
                <button
                  key={v}
                  type="button"
                  title={
                    isUndefined
                      ? "Undefined variable — click to create input node"
                      : "Connected variable"
                  }
                  onClick={() => {
                    if (isUndefined) {
                      createInputNode(v);
                    }
                  }}
                  className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px]
                    font-monot ransition-all ${
                      isUndefined
                        ? ` border-rose-200 bg-rose-50 text-rose-700 cursor-pointer hover:bg-rose-100
                          hover:border-rose-300
                        `
                        : `border-teal-200 bg-teal-50 text-teal-700
                        `
                    }
                  `}
                >
                  {`{{${v}}}`}

                  {isUndefined && <Plus size={10} />}
                </button>
              );
            })}
          </div>
        )}

        {/* Warning */}
        {error ||
          (hasUndefinedVar && (
            <div
              className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-1.5 text-[10px]
              text-rose-700
            "
            >
              Undefined variables detected. Click badge to create input nodes.
            </div>
          ))}

        {error && (
          <div
            className="
      rounded-md
      border border-rose-200
      bg-rose-50
      px-2 py-1

      text-[10px]
      text-rose-700
    "
          >
            {error}
          </div>
        )}

        <textarea
          ref={taRef}
          value={text}
          onChange={handleTextChange}
          rows={1}
          cols={5}
          placeholder="Type text… use {{variable}}"
          className={`w-full resize-none overflow-hidden rounded-md border px-2.5 py-1.5 text-xs font-mono
 leading-relaxed outline-none transition-all placeholder:text-slate-400 ${
   hasUndefinedVar
     ? `
                  border-rose-200
                  bg-rose-50
                  text-rose-700
                  focus:ring-2
                  focus:ring-rose-200
                  focus:border-rose-400
                `
     : `
                  border-teal-200
                  bg-teal-50
                  text-teal-700
                  focus:ring-2
                  focus:ring-teal-200
                  focus:border-teal-400
                `
 }
          `}
        />
      </div>

      {/* Dynamic variable handles */}
      {vars.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          title={v}
          style={{
            top: `${handleStep * (i + 1)}%`,
            background: "#14b8a6",
            border: "2px solid white",
            width: 10,
            height: 10,
            boxShadow: "0 0 0 2px rgba(20,184,166,0.25)",
          }}
        />
      ))}

      {/* Input handle for non-variable connections */}
      <Handle
  type="target"
  position={Position.Left}
  id={`${id}-input`}
  style={{
    top: "50%",
    background: "#64748b",
    border: "2px solid white",
    width: 10,
    height: 10,
    boxShadow: "0 0 0 2px rgba(100,116,139,0.25)",
  }}
/>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: "#14b8a6",
          border: "2px solid white",
          width: 10,
          height: 10,
          boxShadow: "0 0 0 2px rgba(20,184,166,0.25)",
        }}
      />
    </div>
  );
};
