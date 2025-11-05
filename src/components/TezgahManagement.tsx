import React, { useState, useRef, forwardRef, useImperativeHandle } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import type { Loom, Design } from '../types/loom';

interface TezgahManagementProps {
  onLoomSelect?: (loom: Loom) => void;
  designs?: Design[];
  onLoomUpdate?: (loom: Loom) => void;
}

interface TezgahManagementRef {
  updateLoomDetails: (loom: Loom) => void;
}

const ItemType = 'LOOM';

interface DraggableLoomProps {
  loom: Loom;
  onDelete: (id: string) => void;
  onSelect: (loom: Loom) => void;
}

// Sürüklenebilir tezgah bileşeni
const DraggableLoom: React.FC<DraggableLoomProps> = ({ loom, onDelete, onSelect }) => {
  const [dragStarted, setDragStarted] = useState(false);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemType,
    item: { id: loom.id, loom },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: () => {
      // Drag bittiğinde flag'i sıfırla
      setTimeout(() => setDragStarted(false), 100);
    },
  }));

  const handleCardClick = () => {
    // Sadece drag yapılmadıysa drawer'ı aç
    if (!dragStarted) {
      onSelect(loom);
    }
  };

  const handleMouseDown = () => {
    setDragStarted(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'working': return 'success';
      case 'idle': return 'warning';
      case 'maintenance': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'working': return 'Çalışıyor';
      case 'idle': return 'Boşta';
      case 'maintenance': return 'Bakımda';
      default: return 'Bilinmiyor';
    }
  };

  return (
    <div ref={drag as any} style={{ opacity: isDragging ? 0.5 : 1 }}>
      <Card
        sx={{
          minHeight: 120,
          m: 1,
          cursor: isDragging ? 'grabbing' : 'grab',
          border: isDragging ? '2px solid #1976d2' : '2px solid transparent',
          transform: isDragging ? 'rotate(2deg)' : 'none',
          '&:hover': {
            border: '2px solid #1976d2',
            boxShadow: 3,
          },
        }}
        onClick={handleCardClick}
        onMouseDown={handleMouseDown}
      >
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h6" gutterBottom>
                {loom.name}
              </Typography>
              <Chip
                label={getStatusText(loom.status)}
                color={getStatusColor(loom.status) as any}
                size="small"
              />
            </Box>
            <Box>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(loom.id);
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Box>
          {loom.fabricType && (
            <Typography variant="body2" color="text.secondary">
              Kumaş: {loom.fabricType}
            </Typography>
          )}
          {loom.yarnLength && (
            <Typography variant="body2" color="text.secondary">
              İplik: {loom.yarnLength}m
            </Typography>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

// Factory Drop Area Component
interface FactoryAreaProps {
  factoryLooms: Loom[];
  onDropLoom: (loom: Loom) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  onSelectLoom: (loom: Loom) => void;
  onRemoveFromFactory: (id: string) => void;
  designs: Design[];
}

const FactoryArea: React.FC<FactoryAreaProps> = ({ 
  factoryLooms, 
  onDropLoom, 
  onUpdatePosition, 
  onSelectLoom,
  onRemoveFromFactory,
  designs
}) => {
  const [draggedLoomId, setDraggedLoomId] = useState<string | null>(null);

  // Desen ID'sine göre desen adını bul
  const getDesignName = (designId?: string) => {
    if (!designId) return 'Desen Yok';
    const design = designs.find(d => d.id === designId);
    return design ? design.name : 'Desen Yok';
  };

  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: ItemType,
    drop: (item: { id: string; loom: Loom }) => {
      console.log('Dropped loom:', item.loom.name);
      onDropLoom(item.loom);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  const isActive = isOver && canDrop;

  return (
    <Paper
      ref={drop as any}
      sx={{
        height: 'calc(100vh - 150px)',
        border: isActive ? '3px dashed #4caf50' : '2px dashed #ccc',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: isActive ? '#e8f5e8' : (isOver ? '#f0f8ff' : 'white'),
        transition: 'all 0.2s ease',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#999',
          fontSize: '18px',
          fontWeight: 'bold',
          display: factoryLooms.length === 0 ? 'block' : 'none',
        }}
      >
        {isActive ? 'Buraya bırak!' : 'Tezgahları buraya sürükleyip bırakın'}
      </Box>

      {/* Fabrikadaki Tezgahlar */}
      {factoryLooms.map((loom, index) => (
        <Box
          key={`factory-${loom.id}-${index}`}
          sx={{
            position: 'absolute',
            left: loom.x,
            top: loom.y,
            width: loom.width,
            height: loom.height,
            backgroundColor: loom.status === 'working' ? '#4CAF50' : 
                           loom.status === 'idle' ? '#FFC107' : '#F44336',
            border: '2px solid #333',
            borderRadius: '4px',
            cursor: 'move',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '12px',
            textAlign: 'center',
            '&:hover': {
              opacity: 0.8,
            },
            '&:hover::after': {
              content: '"✕"',
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              backgroundColor: '#f44336',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              cursor: 'pointer',
              zIndex: 1000,
            },
          }}
          onMouseDown={(e) => {
            // Eğer X butonuna tıklandıysa kaldır
            if (e.target !== e.currentTarget) return;
            
            setDraggedLoomId(loom.id);
            const startX = e.clientX - loom.x;
            const startY = e.clientY - loom.y;
            
            const handleMouseMove = (e: MouseEvent) => {
              const newX = Math.max(0, e.clientX - startX);
              const newY = Math.max(0, e.clientY - startY);
              onUpdatePosition(loom.id, newX, newY);
            };
            
            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove);
              document.removeEventListener('mouseup', handleMouseUp);
              setTimeout(() => setDraggedLoomId(null), 100);
            };
            
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
          }}
          onClick={() => {
            if (draggedLoomId !== loom.id) {
              onSelectLoom(loom);
            }
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            // Sağ tık - fabrikadan çıkar
            onRemoveFromFactory(loom.id);
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              textAlign: 'center',
            }}
          >
            <Typography 
              variant="caption" 
              sx={{ 
                fontSize: '10px', 
                fontWeight: 'bold',
                lineHeight: 1,
                mb: 0.5 
              }}
            >
              {loom.name}
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                fontSize: '14px', 
                fontWeight: 'bold',
                lineHeight: 1.2 
              }}
            >
              {getDesignName(loom.designId)}
            </Typography>
          </Box>
        </Box>
      ))}
    </Paper>
  );
};

const TezgahManagement = forwardRef<TezgahManagementRef, TezgahManagementProps>(({ onLoomSelect, designs = [], onLoomUpdate }, ref) => {
  const [looms, setLooms] = useState<Loom[]>([
    {
      id: '1',
      x: 50,
      y: 50,
      width: 120,
      height: 60,
      name: '1',
      status: 'working',
      fabricType: 'Pamuk',
      yarnLength: 500,
    },
    {
      id: '2',
      x: 200,
      y: 50,
      width: 120,
      height: 60,
      name: '2',
      status: 'idle',
      fabricType: 'Polyester',
      yarnLength: 300,
    },
    {
      id: '3',
      x: 50,
      y: 150,
      width: 120,
      height: 60,
      name: '3',
      status: 'maintenance',
    },
  ]);

  const [factoryLooms, setFactoryLooms] = useState<Loom[]>([]);

  // Yeni tezgah ekleme
  const addNewLoom = () => {
    const newLoom: Loom = {
      id: Date.now().toString(),
      x: 0,
      y: 0,
      width: 120,
      height: 60,
      name: `${looms.length + 1}`,
      status: 'idle',
    };
    setLooms([...looms, newLoom]);
  };

  // Tezgah silme (sadece listeden, fabrikadan da kaldır)
  const deleteLoom = (id: string) => {
    setLooms(looms.filter(loom => loom.id !== id));
    // Fabrikadan da kaldır
    setFactoryLooms(factoryLooms.filter(loom => loom.id !== id));
  };

  // Fabrikadan tezgah çıkarma (sadece fabrikadan)
  const removeFromFactory = (id: string) => {
    setFactoryLooms(factoryLooms.filter(loom => loom.id !== id));
  };

  // Fabrikaya tezgah ekleme
  const handleDropLoom = (loom: Loom) => {
    console.log('Adding loom to factory:', loom.name);
    
    setFactoryLooms(prevFactoryLooms => {
      console.log('Current factory looms (inside setState):', prevFactoryLooms.map(l => `${l.name} (ID: ${l.id})`));
      
      // Önce aynı ID'li tezgah varsa kaldır (sadece aynı ID'li olanı sil)
      const filteredLooms = prevFactoryLooms.filter(factoryLoom => factoryLoom.id !== loom.id);
      console.log('After filtering same ID:', filteredLooms.map(l => `${l.name} (ID: ${l.id})`));
      
      // Yeni pozisyonda ekle
      const newFactoryLoom: Loom = {
        ...loom,
        x: Math.random() * 300 + 50,
        y: Math.random() * 200 + 50,
      };
      
      const finalLooms = [...filteredLooms, newFactoryLoom];
      console.log('Final factory looms:', finalLooms.map(l => `${l.name} (ID: ${l.id})`));
      
      return finalLooms;
    });
  };

  // Fabrika alanında tezgah pozisyon güncelleme
  const updateLoomPosition = (id: string, x: number, y: number) => {
    setFactoryLooms(prevLooms =>
      prevLooms.map(loom =>
        loom.id === id ? { ...loom, x, y } : loom
      )
    );
  };

  // Tezgah bilgilerini güncelleme (desen atama vb.)
  const updateLoomDetails = (updatedLoom: Loom) => {
    // Ana tezgah listesini güncelle
    setLooms(prevLooms =>
      prevLooms.map(loom =>
        loom.id === updatedLoom.id ? { ...loom, ...updatedLoom } : loom
      )
    );
    
    // Fabrika alanındaki tezgahları da güncelle
    setFactoryLooms(prevLooms =>
      prevLooms.map(loom =>
        loom.id === updatedLoom.id ? { ...loom, ...updatedLoom } : loom
      )
    );

    // App.tsx'e bildir
    onLoomUpdate?.(updatedLoom);
  };

  // Ref ile fonksiyonları dışarıya açma
  useImperativeHandle(ref, () => ({
    updateLoomDetails,
  }));

  return (
    <DndProvider backend={HTML5Backend}>
      <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
        {/* Sol Panel - Tezgah Listesi */}
        <Box sx={{ width: 300, borderRight: '1px solid #e0e0e0', p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Mevcut Tezgahlar</Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={addNewLoom}
              size="small"
            >
              Ekle
            </Button>
          </Box>
          
          <Paper sx={{ maxHeight: 'calc(100vh - 160px)', overflow: 'auto', p: 1 }}>
            {looms.map((loom) => (
              <DraggableLoom
                key={loom.id}
                loom={loom}
                onDelete={deleteLoom}
                onSelect={(loom) => onLoomSelect?.(loom)}
              />
            ))}
          </Paper>
        </Box>

        {/* Sağ Panel - Fabrika Alanı */}
        <Box sx={{ flexGrow: 1, p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Fabrika Layout
          </Typography>
          
          <FactoryArea
            factoryLooms={factoryLooms}
            onDropLoom={handleDropLoom}
            onUpdatePosition={updateLoomPosition}
            onSelectLoom={(loom) => onLoomSelect?.(loom)}
            onRemoveFromFactory={removeFromFactory}
            designs={designs}
          />
        </Box>
      </Box>
    </DndProvider>
  );
});

export default TezgahManagement;