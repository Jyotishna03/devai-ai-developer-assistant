import ToolPage from './ToolPage';

export default function TestGen() {
  return (
    <ToolPage
      title="Test Case Generator"
      subtitle="Generate normal, edge, and invalid-input test cases for your function"
      endpoint="/api/testgen"
      resultLabel="Generated Tests"
      fields={[
        { name: 'code', label: 'Function', type: 'code', height: '360px' }
      ]}
    />
  );
}