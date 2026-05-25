// toolbar.js
import NODE_REGISTRY from './constants/nodeRegistry';
import { DraggableNode } from './draggableNode';
import { Workflow } from 'lucide-react';

export const PipelineToolbar = () => (
  <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-slate-200 shadow-sm">
    {/* Brand */}
    <div className="flex items-center gap-2 mr-4">
      <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
        <Workflow size={14} className="text-white" />
      </div>
      <span className="text-sm font-semibold text-slate-800 hidden sm:block">Pipeline</span>
    </div>

    {/* Divider */}
    <div className="w-px h-6 bg-slate-200" />

    {/* Node chips */}
    <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 hidden md:block">
      Nodes
    </span>

    <div className="flex flex-wrap items-center gap-2">
      {NODE_REGISTRY.map(({ type, label, icon, accent, color }) => (
        <DraggableNode
          key={type}
          type={type}
          label={label}
          icon={icon}
          accent={accent}
          color={color}
        />
      ))}
    </div>
  </div>
);