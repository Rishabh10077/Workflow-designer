import { useState } from 'react'
import Sidebar from './components/Sidebar'
import FlowCanvas from './components/FlowCanvas'
import NodeForm from './components/NodeForm'
import { simulateWorkflow } from './api/api'
import * as htmlToImage from 'html-to-image'
import jsPDF from 'jspdf'

function App() {
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [selectedNode, setSelectedNode] = useState(null)

  const runSimulation = async () => {
    const res = await simulateWorkflow({ nodes, edges })
    alert(res.steps.join('\n'))
  }

  const downloadImage = () => {
    const el = document.querySelector('.canvas')

    htmlToImage.toPng(el).then((dataUrl) => {
      const link = document.createElement('a')
      link.download = 'workflow.png'
      link.href = dataUrl
      link.click()
    })
  }

  const downloadPDF = async () => {
    const el = document.querySelector('.canvas')
    const img = await htmlToImage.toPng(el)

    const pdf = new jsPDF()
    pdf.addImage(img, 'PNG', 10, 10, 180, 100)
    pdf.save('workflow.pdf')
  }

  return (
    <div className="container">
      <Sidebar nodes={nodes} setNodes={setNodes} />

      <FlowCanvas
        nodes={nodes}
        setNodes={setNodes}
        edges={edges}
        setEdges={setEdges}
        setSelectedNode={setSelectedNode}
      />

      <div className="right">
        <NodeForm
          selectedNode={selectedNode}
          setNodes={setNodes}
          runSimulation={runSimulation}
        />

        <button onClick={downloadImage}>Download PNG</button>
        <button onClick={downloadPDF}>Download PDF</button>
      </div>
    </div>
  )
}

export default App