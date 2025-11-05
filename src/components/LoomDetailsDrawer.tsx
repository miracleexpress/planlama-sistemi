import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
  IconButton,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import { Close as CloseIcon, Edit as EditIcon, Save as SaveIcon } from '@mui/icons-material';
import type { Loom, Design } from '../types/loom';

interface LoomDetailsDrawerProps {
  loom: Loom | null;
  open: boolean;
  onClose: () => void;
  designs: Design[];
  onUpdateLoom: (loom: Loom) => void;
}

const LoomDetailsDrawer: React.FC<LoomDetailsDrawerProps> = ({
  loom,
  open,
  onClose,
  designs,
  onUpdateLoom,
}) => {
  const [selectedDesignId, setSelectedDesignId] = useState<string>('');
  const [hasChanges, setHasChanges] = useState(false);

  // Loom değiştiğinde state'i sıfırla
  React.useEffect(() => {
    if (loom) {
      setSelectedDesignId(loom.designId || '');
      setHasChanges(false);
    }
  }, [loom]);

  if (!loom) return null;

  const handleDesignChange = (designId: string) => {
    setSelectedDesignId(designId);
    setHasChanges(designId !== (loom.designId || ''));
  };

  const handleSave = () => {
    const updatedLoom: Loom = {
      ...loom,
      designId: selectedDesignId || undefined,
    };
    onUpdateLoom(updatedLoom);
    setHasChanges(false);
  };

  const getCurrentDesignName = () => {
    if (!loom.designId) return 'Atanmamış';
    const design = designs.find(d => d.id === loom.designId);
    return design ? design.name : 'Bilinmeyen desen';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'working':
        return 'success';
      case 'idle':
        return 'warning';
      case 'maintenance':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'working':
        return 'Çalışıyor';
      case 'idle':
        return 'Boşta';
      case 'maintenance':
        return 'Bakımda';
      default:
        return 'Bilinmiyor';
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 400,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2">
            {loom.name}
          </Typography>
          <Box>
            <IconButton onClick={() => console.log('Edit loom')} size="small">
              <EditIcon />
            </IconButton>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Status */}
        <Box sx={{ mb: 2 }}>
          <Chip
            label={getStatusText(loom.status)}
            color={getStatusColor(loom.status) as any}
            size="small"
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Details */}
        <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Genel Bilgiler
          </Typography>
          <List dense>
            <ListItem disablePadding>
              <ListItemText
                primary="Tezgah ID"
                secondary={loom.id}
              />
            </ListItem>
            <ListItem disablePadding>
              <ListItemText
                primary="Pozisyon"
                secondary={`X: ${loom.x}, Y: ${loom.y}`}
              />
            </ListItem>
            <ListItem disablePadding>
              <ListItemText
                primary="Boyut"
                secondary={`${loom.width} x ${loom.height}`}
              />
            </ListItem>
          </List>
        </Paper>

        {/* Fabric Info */}
        <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Üretim Bilgileri
          </Typography>
          <List dense>
            <ListItem disablePadding>
              <ListItemText
                primary="Mevcut Desen"
                secondary={getCurrentDesignName()}
              />
            </ListItem>
            {loom.fabricType && (
              <ListItem disablePadding>
                <ListItemText
                  primary="Kumaş Tipi"
                  secondary={loom.fabricType}
                />
              </ListItem>
            )}
            {loom.yarnLength && (
              <ListItem disablePadding>
                <ListItemText
                  primary="İplik Uzunluğu"
                  secondary={`${loom.yarnLength} m`}
                />
              </ListItem>
            )}
            {loom.estimatedCompletion && (
              <ListItem disablePadding>
                <ListItemText
                  primary="Tahmini Bitiş"
                  secondary={loom.estimatedCompletion}
                />
              </ListItem>
            )}
          </List>
        </Paper>

        {/* Design Assignment */}
        <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Desen Atama
          </Typography>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="design-select-label">Desen Seç</InputLabel>
            <Select
              labelId="design-select-label"
              value={selectedDesignId}
              label="Desen Seç"
              onChange={(e) => handleDesignChange(e.target.value)}
            >
              <MenuItem value="">
                <em>Desen Atanmamış</em>
              </MenuItem>
              {designs.map((design) => (
                <MenuItem key={design.id} value={design.id}>
                  {design.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {hasChanges && (
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
              fullWidth
            >
              Değişiklikleri Kaydet
            </Button>
          )}
        </Paper>

        {/* Performance Stats */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Performans İstatistikleri
          </Typography>
          <List dense>
            <ListItem disablePadding>
              <ListItemText
                primary="Günlük Verim"
                secondary="Henüz veri yok"
              />
            </ListItem>
            <ListItem disablePadding>
              <ListItemText
                primary="Aylık Verim"
                secondary="Henüz veri yok"
              />
            </ListItem>
            <ListItem disablePadding>
              <ListItemText
                primary="Son Bakım"
                secondary="Henüz veri yok"
              />
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Drawer>
  );
};

export default LoomDetailsDrawer;