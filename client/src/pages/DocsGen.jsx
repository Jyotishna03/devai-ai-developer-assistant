import ToolPage from './ToolPage';

export default function DocsGen() {
  return (
    <ToolPage
      title="Documentation Generator"
      subtitle="Generate parameter docs, usage examples, and a README section"
      endpoint="/api/docsgen"
      resultLabel="Documentation"
      fields={[
        { name: 'code', label: 'Function', type: 'code', height: '360px' }
      ]}
    />
  );
}