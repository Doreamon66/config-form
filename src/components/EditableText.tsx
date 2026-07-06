import { useState, useRef, useEffect } from 'react';
import { Input } from 'antd';
import { EditOutlined } from '@ant-design/icons';

interface EditableTextProps {
  value: string;
  onChange: (val: string) => void;
  className?: string;
  editable?: boolean;
  fontSize?: number;
  autoEdit?: boolean;
  onAutoEditEnd?: () => void;
}

export default function EditableText({
  value,
  onChange,
  className,
  editable = true,
  fontSize = 14,
  autoEdit = false,
  onAutoEditEnd,
}: EditableTextProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<any>(null);
  const selectAllOnFocusRef = useRef(false);

  useEffect(() => {
    if (!autoEdit) return;
    selectAllOnFocusRef.current = true;
    setDraft(value);
    setEditing(true);
    onAutoEditEnd?.();
  }, [autoEdit, value, onAutoEditEnd]);

  useEffect(() => {
    if (!editing) return;
    requestAnimationFrame(() => {
      const native = inputRef.current?.input ?? inputRef.current;
      native?.focus();
      if (selectAllOnFocusRef.current) {
        native?.select();
        selectAllOnFocusRef.current = false;
      }
    });
  }, [editing]);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const confirm = () => {
    setEditing(false);
    selectAllOnFocusRef.current = false;
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) onChange(trimmed);
    else setDraft(value);
  };

  if (!editable) {
    return <span className={className} style={{ fontSize }}>{value}</span>;
  }

  if (editing) {
    return (
      <Input
        ref={inputRef}
        size="small"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={confirm}
        onFocus={(e) => {
          if (selectAllOnFocusRef.current) {
            e.target.select();
            selectAllOnFocusRef.current = false;
          }
        }}
        onPressEnter={confirm}
        style={{ width: Math.max(draft.length * fontSize + 32, 80), fontSize }}
      />
    );
  }

  return (
    <span
      className={`editable-text ${className ?? ''}`}
      onClick={() => { setDraft(value); setEditing(true); }}
      style={{ fontSize }}
    >
      {value}
      <EditOutlined className="edit-icon" />
    </span>
  );
}
