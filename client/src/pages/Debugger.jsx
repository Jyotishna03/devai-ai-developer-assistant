import ToolPage from './ToolPage';

export default function Debugger() {
  return (
    <ToolPage
      title="AI Debugger"
      subtitle="Paste an error message and your code to get a structured fix"
      endpoint="/api/debug"
      resultLabel="Debug Analysis"
      fields={[
        { name: 'errorMessage', label: 'Error message', type: 'textarea', rows: 4, placeholder: 'TypeError: Cannot read properties of undefined…', required: true },
        { name: 'code', label: 'Relevant code (optional)', type: 'code', height: '280px' }
      ]}
    />
  );
}