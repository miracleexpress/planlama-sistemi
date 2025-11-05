import React, { useState } from 'react';
import { Stage, Layer, Line } from 'react-konva';
import { Box, AppBar, Toolbar, Typography, Button, Fab } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import LoomComponent from './LoomComponent';
import type { Loom } from '../types/loom';

const GRID_SIZE = 20;

interface FloorPlanEditorProps {
  onLoomSelect?: (loom: Loom) => void;
}

const FloorPlanEditor: React.FC<FloorPlanEditorProps> = ({ onLoomSelect }) => {
  const [looms, setLooms] = useState<Loom[]>([
    {
      id: '1',
      x: 100,
      y: 100,
      width: 120,
      height: 60,
      name: 'Tezgah 1',
      status: 'working',
      fabricType: 'Pamuk',
      yarnLength: 500,
    },
    {
      id: '2',
      x: 250,
      y: 100,
      width: 120,
      height: 60,
      name: 'Tezgah 2',
      status: 'idle',
    },
  ]);

  const [selectedLoomId, setSelectedLoomId] = useState<string | null>(null);
  const [stageSize, setStageSize] = useState({
    width: window.innerWidth - 400, // Drawer için yer ayır
    height: window.innerHeight - 64, // AppBar için yer ayır
  });

  // Grid snap fonksiyonu
  const snapToGrid = (pos: number) => {
    return Math.round(pos / GRID_SIZE) * GRID_SIZE;
  };

  // Yeni tezgah ekleme
  const addNewLoom = () => {
    const newLoom: Loom = {
      id: Date.now().toString(),
      x: snapToGrid(Math.random() * 300 + 50),
      y: snapToGrid(Math.random() * 300 + 50),
      width: 120,
      height: 60,
      name: `Tezgah ${looms.length + 1}`,
      status: 'idle',
    };
    setLooms([...looms, newLoom]);
  };

  // Tezgah pozisyon güncelleme
  const updateLoomPosition = (id: string, x: number, y: number) => {
    setLooms(prevLooms =>
      prevLooms.map(loom =>
        loom.id === id
          ? { ...loom, x: snapToGrid(x), y: snapToGrid(y) }
          : loom
      )
    );
  };

  // Grid çizimi
  const drawGrid = () => {
    const lines = [];
    const { width, height } = stageSize;

    // Dikey çizgiler
    for (let i = 0; i < width / GRID_SIZE; i++) {
      lines.push(
        <Line
          key={`v${i}`}
          points={[i * GRID_SIZE, 0, i * GRID_SIZE, height]}
          stroke="#e0e0e0"
          strokeWidth={1}
        />
      );
    }

    // Yatay çizgiler
    for (let i = 0; i < height / GRID_SIZE; i++) {
      lines.push(
        <Line
          key={`h${i}`}
          points={[0, i * GRID_SIZE, width, i * GRID_SIZE]}
          stroke="#e0e0e0"
          strokeWidth={1}
        />
      );
    }

    return lines;
  };

  React.useEffect(() => {
    const handleResize = () => {
      setStageSize({
        width: window.innerWidth - 400,
        height: window.innerHeight - 64,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Dokuma Tezgahı Floor Plan Editörü
          </Typography>
          <Button color="inherit" onClick={addNewLoom}>
            Yeni Tezgah Ekle
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ flexGrow: 1, position: 'relative', overflow: 'hidden' }}>
        <Stage
          width={stageSize.width}
          height={stageSize.height}
          onClick={(e) => {
            // Boş alana tıklanırsa seçimi kaldır
            if (e.target === e.target.getStage()) {
              setSelectedLoomId(null);
            }
          }}
        >
          <Layer>
            {/* Grid çizimi */}
            {/* {drawGrid()} */}
            
            {/* Tezgahlar */}
            {looms.map((loom) => (
              <LoomComponent
                key={loom.id}
                loom={loom}
                isSelected={selectedLoomId === loom.id}
                onSelect={() => {
                  setSelectedLoomId(loom.id);
                  onLoomSelect?.(loom);
                }}
                onDragEnd={(e) => {
                  updateLoomPosition(loom.id, e.target.x(), e.target.y());
                }}
              />
            ))}
          </Layer>
        </Stage>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          aria-label="add"
          onClick={addNewLoom}
          sx={{
            position: 'absolute',
            bottom: 16,
            right: 16,
          }}
        >
          <AddIcon />
        </Fab>
      </Box>
    </Box>
  );
};

export default FloorPlanEditor;