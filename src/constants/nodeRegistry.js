// constants/nodeRegistry.js
import {
  ArrowDownToLine,
  BrainCircuit,
  ArrowUpFromLine,
  Type,
  Globe,
  GitBranch,
  Shuffle,
  StickyNote,
  SearchCode,
} from 'lucide-react';

const NODE_REGISTRY = [
  { type: 'customInput',  label: 'Input',         icon: ArrowDownToLine, accent: '#3b82f6', color: 'blue'   },
  { type: 'llm',          label: 'LLM',           icon: BrainCircuit,    accent: '#8b5cf6', color: 'purple' },
  { type: 'customOutput', label: 'Output',        icon: ArrowUpFromLine, accent: '#10b981', color: 'green'  },
  { type: 'text',         label: 'Text',          icon: Type,            accent: '#14b8a6', color: 'teal'   },
  { type: 'api',          label: 'API Request',   icon: Globe,           accent: '#6366f1', color: 'indigo' },
  { type: 'condition',    label: 'Condition',     icon: GitBranch,       accent: '#f59e0b', color: 'amber'  },
  { type: 'transform',    label: 'Transform',     icon: Shuffle,         accent: '#14b8a6', color: 'teal'   },
  { type: 'note',         label: 'Note',          icon: StickyNote,      accent: '#f97316', color: 'orange' },
  { type: 'vectorSearch', label: 'Vector Search', icon: SearchCode,      accent: '#ec4899', color: 'pink'   },
];

export default NODE_REGISTRY;