import { Handle, Position } from "reactflow";
import { POSITION_MAP } from "../../constants/nodeStyles";

export default function NodeHandle({ handle, id: nodeId, accent }) {
  const position = POSITION_MAP[handle.position] || Position.Left;
  const style = {
    background: accent,
    border: '2px solid #fff',
    width: 10,
    height: 10,
    boxShadow: `0 0 0 2px ${accent}40`,
  };
 
  if (handle.offsetY !== undefined)
    style.top = typeof handle.offsetY === 'string' ? handle.offsetY : `${handle.offsetY}%`;
  if (handle.offsetX !== undefined)
    style.left = typeof handle.offsetX === 'string' ? handle.offsetX : `${handle.offsetX}%`;
 
  return (
    <Handle
      type={handle.type}
      position={position}
      id={`${nodeId}-${handle.id}`}
      style={style}
    />
  );
}