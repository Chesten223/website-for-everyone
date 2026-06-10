import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { 
  HomePage, 
  GuidePage, 
  ChecklistPage, 
  ToolsPage, 
  ResourcesPage 
} from '@/pages';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="checklist" element={<ChecklistPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="resources" element={<ResourcesPage />} />
      </Route>
    </Routes>
  );
}

export default App;
