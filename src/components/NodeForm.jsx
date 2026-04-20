function NodeForm({ selectedNode, setNodes, runSimulation }) {

  const updateNode = (key, value) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode.id
          ? { ...n, data: { ...n.data, [key]: value } }
          : n
      )
    )
  }

  if (!selectedNode) return <div>Select Node</div>

  return (
    <div>
      <h3>Config</h3>

      <input value={selectedNode.data.label}
        onChange={(e) => updateNode('label', e.target.value)} />

      {selectedNode.data.assignee !== undefined && (
        <>
          <input placeholder="Assignee"
            value={selectedNode.data.assignee}
            onChange={(e) => updateNode('assignee', e.target.value)} />
          <input placeholder="Due"
            value={selectedNode.data.due}
            onChange={(e) => updateNode('due', e.target.value)} />
        </>
      )}

      {selectedNode.data.role !== undefined && (
        <>
          <input placeholder="Role"
            value={selectedNode.data.role}
            onChange={(e) => updateNode('role', e.target.value)} />
          <input placeholder="Threshold"
            value={selectedNode.data.threshold}
            onChange={(e) => updateNode('threshold', e.target.value)} />
        </>
      )}

      {selectedNode.data.message !== undefined && (
        <input placeholder="Message"
          value={selectedNode.data.message}
          onChange={(e) => updateNode('message', e.target.value)} />
      )}

      <button onClick={runSimulation}>Run</button>
    </div>
  )
}

export default NodeForm