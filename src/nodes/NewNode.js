// nodes/NewNode.js — 5 new nodes, all using BaseNode
import { Globe, GitBranch, Shuffle, StickyNote, SearchCode } from 'lucide-react';
import { BaseNode } from './BaseNode';

// ── 1. API Request 
export const ApiNode = ({ id, data }) => (
  <BaseNode id={id} data={data} title="API Request" color="indigo" icon={Globe} width={240}
    fields={[
      { type: 'select', name: 'method', label: 'Method', defaultValue: 'GET', required: true,
        options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] },
      { type: 'text', name: 'url', label: 'URL', required: true,
        defaultValue: '', placeholder: 'https://api.example.com/v1/' },
      { type: 'select', name: 'authType', label: 'Auth', defaultValue: 'none',
        options: [
          { label: 'None', value: 'none' }, { label: 'Bearer Token', value: 'bearer' },
          { label: 'API Key', value: 'apikey' }, { label: 'Basic Auth', value: 'basic' },
        ]},
      { type: 'text', name: 'authToken', label: 'Token/Key', defaultValue: '', placeholder: 'token or key',
        dependsOn: { field: 'authType', value: ['bearer', 'apikey'] } },
    ]}
    handles={[
      { type: 'target', position: 'left',  id: 'body',     offsetY: 33 },
      { type: 'target', position: 'left',  id: 'headers',  offsetY: 66 },
      { type: 'source', position: 'right', id: 'response', offsetY: 33 },
      { type: 'source', position: 'right', id: 'error',    offsetY: 66 },
    ]}
    footer="Body · Headers  →  Response · Error"
  />
);

// ── 2. Condition 
export const ConditionNode = ({ id, data }) => (
  <BaseNode id={id} data={data} title="Condition" color="amber" icon={GitBranch} width={230}
    fields={[
      { type: 'select', name: 'operator', label: 'Operator', defaultValue: 'contains', required: true,
        options: [
          { label: 'Contains', value: 'contains' }, { label: 'Equals', value: 'equals' },
          { label: 'Starts with', value: 'startsWith' }, { label: 'Ends with', value: 'endsWith' },
          { label: 'Is empty', value: 'isEmpty' }, { label: '>', value: 'gt' }, { label: '<', value: 'lt' },
        ]},
      { type: 'text', name: 'value', label: 'Compare to', defaultValue: '', placeholder: 'value…', required: true },
      { type: 'checkbox', name: 'caseSensitive', label: 'Case sensitive', defaultValue: false },
    ]}
    handles={[
      { type: 'target', position: 'left',  id: 'input' },
      { type: 'source', position: 'right', id: 'true',  offsetY: 33 },
      { type: 'source', position: 'right', id: 'false', offsetY: 66 },
    ]}
    footer="Input  →  True · False"
  />
);

// ── 3. Transform
export const TransformNode = ({ id, data }) => (
  <BaseNode id={id} data={data} title="Transform" color="teal" icon={Shuffle} width={230}
    fields={[
      { type: 'select', name: 'operation', label: 'Operation', defaultValue: 'parse_json', required: true,
        options: [
          { label: 'Parse JSON', value: 'parse_json' }, { label: 'Stringify JSON', value: 'stringify_json' },
          { label: 'Uppercase', value: 'uppercase' }, { label: 'Lowercase', value: 'lowercase' },
          { label: 'Trim', value: 'trim' }, { label: 'Extract field', value: 'extract_field' },
        ]},
      { type: 'text', name: 'param', label: 'Parameter', defaultValue: '', placeholder: 'field or expression', required: true },
    ]}
    handles={[
      { type: 'target', position: 'left',  id: 'input' },
      { type: 'source', position: 'right', id: 'output' },
    ]}
  />
);

// ── 4. Note
export const NoteNode = ({ id, data }) => (
  <BaseNode id={id} data={data} title="Note" color="orange" icon={StickyNote} width={200}
    fields={[
      { type: 'textarea', name: 'note', label: 'Content', defaultValue: 'Add a note…', rows: 3 },
    ]}
    handles={[]}
  />
);

// ── 5. Vector Search 
export const VectorSearchNode = ({ id, data }) => (
  <BaseNode id={id} data={data} title="Vector Search" color="pink" icon={SearchCode} width={240}
    fields={[
      { type: 'text', name: 'collection', label: 'Collection', required: true ,
        defaultValue: 'my_collection', placeholder: 'collection name' },
      { type: 'number', name: 'topK', label: 'Top K', defaultValue: '5', min: 1, max: 50, required: true },
      { type: 'select', name: 'metric', label: 'Distance Metric', defaultValue: 'cosine', required: true,
        options: [
          { label: 'Cosine', value: 'cosine' }, { label: 'Dot Product', value: 'dot' },
          { label: 'Euclidean', value: 'l2' },
        ]},
    ]}
    handles={[
      { type: 'target', position: 'left',  id: 'query',   offsetY: 33 },
      { type: 'target', position: 'left',  id: 'filter',  offsetY: 66 },
      { type: 'source', position: 'right', id: 'results', offsetY: 33 },
      { type: 'source', position: 'right', id: 'scores',  offsetY: 66 },
    ]}
    footer="Query · Filter  →  Results · Scores"
  />
);