export const simulateWorkflow = async (workflow) => {
  return {
    steps: workflow.nodes.map((n, i) => `Step ${i + 1}: ${n.data.label}`)
  }
}