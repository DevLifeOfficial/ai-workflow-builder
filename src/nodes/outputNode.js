// nodes/outputNode.js
import { ArrowUpFromLine } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => (
  <BaseNode
    id={id} data={data}
    title="Output" color="green" icon={ArrowUpFromLine} width={220}
    fields={[
      { type: 'text',   name: 'outputName', label: 'Name', required: true, pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$', errorMessage: 'Must start with a letter or underscore, and contain only letters, numbers, or underscores.',
        defaultValue: id.replace('customOutput-', 'output_'), placeholder: 'output_name' },
      { type: 'select', name: 'outputType', label: 'Type', required: true,
        defaultValue: 'Text', options: ['Text', 'Image', 'File', 'JSON'] },
    ]}
    handles={[{ type: 'target', position: 'left', id: 'value' }]}
  />
);