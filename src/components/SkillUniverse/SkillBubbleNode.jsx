import { Handle, Position } from '@xyflow/react';

export function SkillBubbleNode({ data }) {
  const {
    name,
    size,
    accentColor,
    floatDelay,
    isSelected,
    isConnected,
    isDimmed,
  } = data;

  return (
    <div
      className={`skill-bubble-wrapper size-${size} ${
        isSelected ? 'is-selected' : ''
      } ${isConnected ? 'is-connected' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
      style={{
        '--node-accent': accentColor,
        '--float-delay': `${floatDelay}s`,
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="skill-hidden-handle"
        isConnectable={false}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="skill-hidden-handle"
        isConnectable={false}
      />

      <div className="skill-bubble-float">
        <div className="skill-pill-node">
          <span className="skill-bubble-name">{name}</span>
        </div>
      </div>
    </div>
  );
}
