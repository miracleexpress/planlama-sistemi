import { useState, useRef } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import Sidebar from './components/Sidebar'
import TezgahManagement from './components/TezgahManagement'
import DesignManagement from './components/DesignManagement'
import IplikManagement from './components/IplikManagement'
import PlanManagement from './components/PlanManagement'
import LoomDetailsDrawer from './components/LoomDetailsDrawer'
import type { Loom, Design } from './types/loom'
import './App.css'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

const drawerWidth = 240;

function App() {
  const [selectedMenu, setSelectedMenu] = useState('tezgahlar');
  const [selectedLoom, setSelectedLoom] = useState<Loom | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  
  // TezgahManagement referansı
  const tezgahManagementRef = useRef<{ updateLoomDetails: (loom: Loom) => void } | null>(null);
  
  // Desen yönetimi
  const [designs, setDesigns] = useState<Design[]>([
    { 
      id: '1', 
      name: 'Design6001', 
      description: 'Klasik desenli kumaş', 
      frequency: 24.5,
      width: 150,
      company: 'Tekstil A.Ş.',
      createdDate: '2025-11-01' 
    },
    { 
      id: '2', 
      name: 'Design6002', 
      description: 'Modern geometrik desen', 
      frequency: 18.2,
      width: 180,
      company: 'Desen Fabrikası',
      createdDate: '2025-11-05' 
    },
  ]);

  const handleAddDesign = (design: Design) => {
    setDesigns([...designs, design]);
  };

  const handleDeleteDesign = (id: string) => {
    setDesigns(designs.filter(design => design.id !== id));
  };

  const handleEditDesign = (updatedDesign: Design) => {
    setDesigns(designs.map(design => 
      design.id === updatedDesign.id ? updatedDesign : design
    ));
  };

  const handleUpdateLoom = (updatedLoom: Loom) => {
    // Drawer'daki seçili tezgahı güncelle
    setSelectedLoom(updatedLoom);
    // TezgahManagement'taki updateLoomDetails fonksiyonunu çağır
    if (tezgahManagementRef.current && tezgahManagementRef.current.updateLoomDetails) {
      tezgahManagementRef.current.updateLoomDetails(updatedLoom);
    }
  };

  const handleLoomSelect = (loom: Loom) => {
    setSelectedLoom(loom);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedLoom(null);
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case 'tezgahlar':
        return <TezgahManagement ref={tezgahManagementRef} onLoomSelect={handleLoomSelect} designs={designs} onLoomUpdate={handleUpdateLoom} />;
      case 'desenler':
        return (
          <DesignManagement
            designs={designs}
            onAddDesign={handleAddDesign}
            onDeleteDesign={handleDeleteDesign}
            onEditDesign={handleEditDesign}
          />
        );
      case 'iplikler':
        return <IplikManagement />;
      case 'plan':
        return <PlanManagement />;
      default:
        return <TezgahManagement onLoomSelect={handleLoomSelect} designs={designs} onLoomUpdate={handleUpdateLoom} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        {/* AppBar */}
        <AppBar
          position="fixed"
          sx={{
            width: `calc(100% - ${drawerWidth}px)`,
            ml: `${drawerWidth}px`,
          }}
        >
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Dokuma Tezgahı Yönetim Sistemi
            </Typography>
            <Button color="inherit">
              Admin
            </Button>
          </Toolbar>
        </AppBar>

        {/* Sidebar */}
        <Sidebar
          selectedMenu={selectedMenu}
          onMenuSelect={setSelectedMenu}
        />

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: 'background.default',
            ml: `${drawerWidth}px`,
            mt: '64px', // AppBar height
          }}
        >
          {renderContent()}
        </Box>

        {/* Loom Details Drawer */}
        <LoomDetailsDrawer
          loom={selectedLoom}
          open={drawerOpen}
          onClose={handleDrawerClose}
          designs={designs}
          onUpdateLoom={handleUpdateLoom}
        />
      </Box>
    </ThemeProvider>
  )
}

export default App