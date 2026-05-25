// draggableNode.js
export const DraggableNode = ({ type, label, icon: Icon, accent, color }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    const img = new Image();
img.src =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjwvc3ZnPg==";

event.dataTransfer.setDragImage(img, 0, 0);
    // event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable={true}
      onDragStart={onDragStart}
      className="
        group flex items-center gap-2
        rounded-lg border border-slate-200 bg-white
        px-3 py-2 text-xs font-medium text-slate-600
        cursor-grab  hover:cursor-grab active:cursor-grabbing select-none
        shadow-sm transition-all duration-150
        hover:border-slate-300 hover:shadow-md hover:-translate-y-px
        active:scale-95 active:border-slate-300 active:shadow-md active:-translate-y-px
      "
      style={{ borderColor: accent, color }}  
    >
      {Icon && (
        <Icon
          size={14}
          style={{ color: accent }}
          className="flex-shrink-0"
        />
      )}
      <span>{label}</span>
    </div>
  );
};