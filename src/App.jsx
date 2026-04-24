import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Dashboard from './pages/Dashboard';
import MCPTools from './pages/MCPTools';
import CreateRequest from './pages/CreateRequest';
import ManagementRequest from './pages/ManagementRequest';
import PCDevice from './pages/PCDevice';
import SetupClient from './pages/SetupClient';
import About from './pages/About';
import More from './pages/More';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="mcp-tools" element={<MCPTools />} />
          <Route path="create-request" element={<CreateRequest />} />
          <Route path="management-request" element={<ManagementRequest />} />
          <Route path="pc-device" element={<PCDevice />} />
          <Route path="setup-client" element={<SetupClient />} />
          <Route path="about" element={<About />} />
          <Route path="more" element={<More />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;