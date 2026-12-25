// A column of solid 3D blocks. The active one steps forward and lights up.
export function Flow3D({ items, active, onSelect, label }: {
  items: { title: string; note?: string }[];
  active: number;
  onSelect?: (index: number) => void;
  label: string;
}) {
  return (
    <div className="flow3d">
      <ol aria-label={label}>
        {items.map((item, i) => (
          <li key={item.title} className={i === active ? "on" : i < active ? "done" : ""}>
            <button type="button" onClick={() => onSelect?.(i)} aria-current={i === active ? "step" : undefined}>
              <span>{item.title}</span>
              {item.note && <small>{item.note}</small>}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
