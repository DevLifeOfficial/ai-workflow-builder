// ui.js
import { useState, useRef, useCallback } from "react";
import ReactFlow, {
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
} from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";
import {
  ApiNode,
  ConditionNode,
  TransformNode,
  NoteNode,
  VectorSearchNode,
} from "./nodes/NewNode";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: ApiNode,
  condition: ConditionNode,
  transform: TransformNode,
  note: NoteNode,
  vectorSearch: VectorSearchNode,
};

const NODE_COLORS = {
  customInput: "#3b82f6",
  llm: "#8b5cf6",
  customOutput: "#10b981",
  text: "#14b8a6",
  api: "#6366f1",
  condition: "#f59e0b",
  transform: "#14b8a6",
  note: "#f97316",
  vectorSearch: "#ec4899",
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const raw = event.dataTransfer.getData("application/reactflow");
      if (!raw) return;
      const { nodeType: type } = JSON.parse(raw);
      if (!type) return;
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });
      const nodeID = getNodeID(type);
      addNode({
        id: nodeID,
        type,
        position,

        data: {
          id: nodeID,
          nodeType: type,

          ...(type === "customInput" && {
            inputName: nodeID.replace("customInput-", "input_"),
            inputType: "Text",
          }),
        },
      });

      setIsDragging(false);
    },
    [reactFlowInstance, getNodeID, addNode],
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    setIsDragging(true);
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div ref={reactFlowWrapper} className={`
  h-[75vh] w-full transition-colors
  ${isDragging
    ? 'bg-blue-50'
    : 'bg-gray-300'
  }
`}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        deleteKeyCode={["Backspace", "Delete"]}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        defaultEdgeOptions={{
          type: "smoothstep",
          animated: true,
          style: { stroke: "#3b82f6", strokeWidth: 2 },
        }}
        fitView
      >
        {/* Light dot grid — matches reference UI */}
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.2}
          color="#334155"
        />

        {/* Clean controls */}
        <Controls
          className="
            !bg-white !border !border-slate-200
            !rounded-xl !shadow-sm overflow-hidden
          "
          style={{ bottom: 16, left: 16 }}
        />

        {/* Minimap */}
        <MiniMap
          nodeColor={(n) => NODE_COLORS[n.type] || "#94a3b8"}
          maskColor="rgba(248,250,252,0.75)"
          className="!bg-white !border !border-slate-200  !shadow-sm"
        />
      </ReactFlow>
    </div>
  );
};
