// nodes/llmNode.js
import { BrainCircuit } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => (
  <BaseNode
    id={id} data={data}
    title="LLM" color="purple" icon={BrainCircuit} width={240}
    fields={[
      {
        type: 'select', name: 'model', label: 'Model', defaultValue: 'gpt-4o',
        options: [
          { label: 'GPT-4o',         value: 'gpt-4o' },
          { label: 'GPT-4o Mini',    value: 'gpt-4o-mini' },
          { label: 'Claude 3.5',     value: 'claude-3-5' },
          { label: 'Gemini 1.5 Pro', value: 'gemini-1.5-pro' },
        ],
      },
      { type: 'number', name: 'temperature', label: 'Temperature',
        defaultValue: '0.7', min: 0, max: 2, step: 0.1 },
    ]}
    handles={[
      { type: 'target', position: 'left',  id: 'system',   offsetY: 33 },
      { type: 'target', position: 'left',  id: 'prompt',   offsetY: 66 },
      { type: 'source', position: 'right', id: 'response' },
    ]}
    footer="System · Prompt  →  Response"
  />
);