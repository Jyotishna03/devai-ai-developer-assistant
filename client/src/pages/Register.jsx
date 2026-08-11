import ToolPage from './ToolPage';

export default function Reviewer() {
  return (
    <ToolPage
      title="Code Reviewer"
      subtitle="Get a scored review covering bugs, quality, performance, and security"
      endpoint="/api/review"
      resultLabel="Review"
      fields={[
        { name: 'code', label: 'Code', type: 'code', height: '360px' }
      ]}
    />
  );
}