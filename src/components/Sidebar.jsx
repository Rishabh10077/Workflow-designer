function Sidebar({ nodes, setNodes }) {

  const addNode = (type) => {
    const id = Date.now().toString()

    let data = { label: `${type} Node` }

    if (type === 'Task')
      data = { label: 'Task Node', assignee: '', due: '' }

    if (type === 'Approval')
      data = { label: 'Approval Node', role: '', threshold: '' }

    if (type === 'End')
      data = { label: 'End Node', message: '' }

    const newNode = {
      id,
      position: { x: 200 + nodes.length * 30, y: 200 },
      data
    }

    setNodes((nds) => [...nds, newNode])
  }

  return (
    <div className="sidebar">
      <h3>Nodes</h3>
      <button onClick={() => addNode('Start')}>Start</button>
      <button onClick={() => addNode('Task')}>Task</button>
      <button onClick={() => addNode('Approval')}>Approval</button>
      <button onClick={() => addNode('End')}>End</button>
    </div>
  )
}

export default Sidebar