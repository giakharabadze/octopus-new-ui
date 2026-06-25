import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Maximize2 } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';

function ResizableSortableTable({ section, size, onResizeStart }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    flexBasis: size.width,
    height: size.height,
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <article
      className="table-panel"
      ref={setNodeRef}
      style={style}
      data-dragging={isDragging || undefined}
    >
      <header className="table-panel-header">
        <button
          className="drag-handle"
          type="button"
          aria-label={`Move ${section.title}`}
          {...attributes}
          {...listeners}
        >
          <GripVertical size={17} aria-hidden="true" />
        </button>
        <div>
          <h2>{section.title}</h2>
          <p>{section.description}</p>
        </div>
      </header>

      <div className="dummy-table-wrap">
        <table className="dummy-table">
          <thead>
            <tr>
              {section.columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row) => (
              <tr key={row.join('-')}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        className="resize-handle"
        type="button"
        aria-label={`Resize ${section.title}`}
        onPointerDown={(event) => onResizeStart(event, section.id)}
      >
        <Maximize2 size={14} aria-hidden="true" />
      </button>
    </article>
  );
}

export default ResizableSortableTable;
