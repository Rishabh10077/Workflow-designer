import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  applyNodeChanges,
  applyEdgeChanges
} from 'reactflow'
import 'reactflow/dist/style.css'

function FlowCanvas({ nodes, setNodes, edges, setEdges, setSelectedNode }) {

  const onConnect = (params) => {
    setEdges((eds) => addEdge(params, eds))
  }

  const onNodesChange = (changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds))
  }

  const onEdgesChange = (changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds))
  }

  return (
    <div className="canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNode(node)}
        fitView

        // 🔥 Smooth UX
        snapToGrid
        snapGrid={[15, 15]}
        minZoom={0.5}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 1.2 }}

        connectionLineStyle={{ stroke: '#4c6ef5', strokeWidth: 2 }}
      >
        <MiniMap />
        <Background gap={15} />
        <Controls position="bottom-right" />
      </ReactFlow>
    </div>
  )
}

export default FlowCanvas