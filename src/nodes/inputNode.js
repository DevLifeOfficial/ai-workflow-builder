// nodes/inputNode.js
import { ArrowDownToLine } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => (
  <BaseNode
    id={id} data={data}
    title="Input" color="blue" icon={ArrowDownToLine} width={220}
    fields={[
      { type: 'text',   name: 'inputName', label: 'Name', required: true,
        defaultValue: id.replace('customInput-', 'input_'), placeholder: 'variable_name', pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$', errorMessage: 'Must start with a letter or underscore, and contain only letters, numbers, or underscores.' },
      { type: 'select', name: 'inputType', label: 'Type', required: true,
        defaultValue: 'Text', options: ['Text', 'File', 'Image', 'Number'],  },
    ]}
    handles={[{ type: 'source', position: 'right', id: 'value' }]}
  />
);