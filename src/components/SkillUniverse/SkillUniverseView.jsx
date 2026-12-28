import { useCallback, useMemo, useState } from 'react';
import {
  Background,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from '@xyflow/react';
import { RotateCcw } from 'lucide-react';
import {
  CORE_CONCEPTS,
  getRelatedSkills,
  getSkillById,
  SKILL_CATEGORIES,
  SKILL_CONNECTIONS,
  SKILL_NODES_DATA,
  SOFT_SKILLS,
} from '../../data/skillsData.js';
import { SkillBubbleNode } from './SkillBubbleNode.jsx';
import { SkillInfoPanel } from './SkillInfoPanel.jsx';
import { SkillLogo } from './SkillLogo.jsx';
import './SkillUniverseView.css';

const nodeTypes = {
  skillBubble: SkillBubbleNode,
};

function getCategoryColor(categoryId) {
  return (
    SKILL_CATEGORIES.find((cat) => cat.id === categoryId)?.color ?? '#f5b942'
  );
}

function createInitialNodes() {
  return SKILL_NODES_DATA.map((item) => ({
    id: item.id,
    type: 'skillBubble',
    position: { ...item.position },
    draggable: true,
    selectable: true,
    data: {
      ...item,
      accentColor: getCategoryColor(item.categoryId),
    },
  }));
}

function SkillUniverseCanvas() {
  const { fitView } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes);
  const [selectedId, setSelectedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const connectedIds = useMemo(() => {
    const set = new Set();
    if (!selectedId) return set;

    for (const edge of SKILL_CONNECTIONS) {
      if (edge.source === selectedId) set.add(edge.target);
      if (edge.target === selectedId) set.add(edge.source);
    }
    return set;
  }, [selectedId]);

  const decoratedNodes = useMemo(() => {
    return nodes.map((node) => {
      const matchesCategory =
        activeCategory === 'all' || node.data.categoryId === activeCategory;
      const isSelected = node.id === selectedId;
      const isConnected = connectedIds.has(node.id);
      const isDimmed = selectedId
        ? !isSelected && !isConnected
        : activeCategory !== 'all' && !matchesCategory;

      return {
        ...node,
        data: {
          ...node.data,
          isSelected,
          isConnected,
          isDimmed,
        },
      };
    });
  }, [nodes, selectedId, connectedIds, activeCategory]);

  const decoratedEdges = useMemo(() => {
    return SKILL_CONNECTIONS.map((edge) => {
      const touchesSelected =
        selectedId && (edge.source === selectedId || edge.target === selectedId);
      const isDimmed = Boolean(selectedId && !touchesSelected);

      return {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: 'straight',
        animated: Boolean(touchesSelected),
        style: {
          stroke: touchesSelected
            ? 'rgba(245, 185, 66, 0.72)'
            : isDimmed
              ? 'rgba(148, 163, 184, 0.08)'
              : 'rgba(148, 163, 184, 0.16)',
          strokeWidth: touchesSelected ? 2 : 1,
          transition: 'stroke 180ms ease, stroke-width 180ms ease',
        },
      };
    });
  }, [selectedId]);

  const handleNodeClick = useCallback((_, node) => {
    setSelectedId((prev) => (prev === node.id ? null : node.id));
  }, []);

  const handlePaneClick = useCallback(() => {
    setSelectedId(null);
  }, []);

  const handleResetUniverse = useCallback(() => {
    setNodes(createInitialNodes());
    setSelectedId(null);
    setActiveCategory('all');
    window.requestAnimationFrame(() => {
      fitView({ padding: 0.2, duration: 380 });
    });
  }, [setNodes, fitView]);

  const selectedSkill = getSkillById(selectedId);
  const relatedSkills = useMemo(
    () => getRelatedSkills(selectedId),
    [selectedId]
  );

  return (
    <div className="skill-universe-page">
      {/* Category Selection Bar */}
      <div
        className="skill-category-bar"
        role="group"
        aria-label="Filter technologies by category"
      >
        <button
          type="button"
          className={`skill-cat-pill mono ${
            activeCategory === 'all' ? 'is-active' : ''
          }`}
          onClick={() => {
            setActiveCategory('all');
            setSelectedId(null);
          }}
        >
          ALL ({SKILL_NODES_DATA.length})
        </button>

        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`skill-cat-pill mono ${
              activeCategory === cat.id ? 'is-active' : ''
            }`}
            style={{ '--cat-color': cat.color }}
            onClick={() => {
              setSelectedId(null);
              setActiveCategory((prev) => (prev === cat.id ? 'all' : cat.id));
            }}
          >
            <span className="skill-cat-dot" aria-hidden="true" />
            <span>{cat.label.toUpperCase()}</span>
          </button>
        ))}
      </div>

      <div
        className={`skill-universe-layout ${
          selectedSkill ? 'has-panel' : 'no-panel'
        }`}
      >
        <div
          className="skill-canvas-container"
          aria-label="Interactive technology graph"
        >
          <button
            type="button"
            className="skill-reset-btn mono"
            onClick={handleResetUniverse}
            title="Reset node layout"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>RESET</span>
          </button>

          <ReactFlow
            nodes={decoratedNodes}
            edges={decoratedEdges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onNodeClick={handleNodeClick}
            onPaneClick={handlePaneClick}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.45}
            maxZoom={1.7}
            nodesDraggable
            nodesConnectable={false}
            elementsSelectable
            panOnDrag
            zoomOnPinch
            proOptions={{ hideAttribution: true }}
          >
            <Background
              color="rgba(148, 163, 184, 0.1)"
              gap={36}
              size={1}
            />
          </ReactFlow>
        </div>

        <SkillInfoPanel
          skill={selectedSkill}
          relatedSkills={relatedSkills}
          accentColor={
            selectedSkill ? getCategoryColor(selectedSkill.categoryId) : '#f5b942'
          }
          onSelectRelated={(id) => setSelectedId(id)}
          onClose={() => setSelectedId(null)}
        />
      </div>

      {/* Touch-friendly quick selector */}
      <div className="skill-quick-strip" aria-label="Quick technology selector">
        <span className="skill-quick-label mono">SELECT:</span>
        <div className="skill-quick-list">
          {SKILL_NODES_DATA.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`skill-quick-chip mono ${isSelected ? 'is-selected' : ''}`}
                onClick={() =>
                  setSelectedId((prev) => (prev === item.id ? null : item.id))
                }
              >
                <SkillLogo id={item.id} size={13} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concepts & Soft Skills */}
      <div className="skill-foundations-grid">
        <section className="glass-panel skill-foundation-card">
          <h3 className="skill-foundation-title mono">CONCEPTS</h3>
          <div className="skill-foundation-list">
            {CORE_CONCEPTS.map((concept) => (
              <span key={concept} className="skill-foundation-item mono">
                {concept}
              </span>
            ))}
          </div>
        </section>

        <section className="glass-panel skill-foundation-card">
          <h3 className="skill-foundation-title mono">SOFT SKILLS</h3>
          <div className="skill-foundation-list">
            {SOFT_SKILLS.map((skill) => (
              <span key={skill} className="skill-foundation-item mono">
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function SkillUniverseView() {
  return (
    <ReactFlowProvider>
      <SkillUniverseCanvas />
    </ReactFlowProvider>
  );
}
