import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import type { Design } from '../types/loom';

interface DesignManagementProps {
  designs: Design[];
  onAddDesign: (design: Design) => void;
  onDeleteDesign: (id: string) => void;
  onEditDesign: (design: Design) => void;
}

const DesignManagement: React.FC<DesignManagementProps> = ({
  designs,
  onAddDesign,
  onDeleteDesign,
  onEditDesign,
}) => {
  const [open, setOpen] = useState(false);
  const [editingDesign, setEditingDesign] = useState<Design | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    frequency: '',
    width: '',
    company: '',
  });

  const handleOpen = (design?: Design) => {
    if (design) {
      setEditingDesign(design);
      setFormData({
        name: design.name,
        description: design.description || '',
        frequency: design.frequency?.toString() || '',
        width: design.width?.toString() || '',
        company: design.company || '',
      });
    } else {
      setEditingDesign(null);
      setFormData({
        name: '',
        description: '',
        frequency: '',
        width: '',
        company: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingDesign(null);
    setFormData({ 
      name: '', 
      description: '', 
      frequency: '', 
      width: '', 
      company: '' 
    });
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) return;

    const design: Design = {
      id: editingDesign?.id || Date.now().toString(),
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      frequency: formData.frequency ? parseFloat(formData.frequency) : undefined,
      width: formData.width ? parseFloat(formData.width) : undefined,
      company: formData.company.trim() || undefined,
      createdDate: editingDesign?.createdDate || new Date().toISOString().split('T')[0],
    };

    if (editingDesign) {
      onEditDesign(design);
    } else {
      onAddDesign(design);
    }

    handleClose();
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" gutterBottom>
          Desen Yönetimi
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Yeni Desen
        </Button>
      </Box>

      <Paper sx={{ mt: 2 }}>
        <List>
          {designs.length === 0 ? (
            <ListItem>
              <ListItemText
                primary="Henüz desen eklenmemiş"
                secondary="Yeni desen eklemek için 'Yeni Desen' butonunu kullanın"
              />
            </ListItem>
          ) : (
            designs.map((design) => (
              <ListItem
                key={design.id}
                divider
                secondaryAction={
                  <Box>
                    <IconButton
                      edge="end"
                      onClick={() => handleOpen(design)}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      edge="end"
                      onClick={() => onDeleteDesign(design.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                }
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6">{design.name}</Typography>
                      <Chip label={design.createdDate} size="small" variant="outlined" />
                      {design.company && (
                        <Chip label={design.company} size="small" color="primary" />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        {design.description || 'Açıklama yok'}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                        {design.frequency && (
                          <Typography variant="caption" color="text.secondary">
                            Sıklık: {design.frequency} tel/cm
                          </Typography>
                        )}
                        {design.width && (
                          <Typography variant="caption" color="text.secondary">
                            En: {design.width} cm
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
            ))
          )}
        </List>
      </Paper>

      {/* Desen Ekleme/Düzenleme Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingDesign ? 'Desen Düzenle' : 'Yeni Desen Ekle'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Desen Adı"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          
          <TextField
            margin="dense"
            label="Açıklama (Opsiyonel)"
            type="text"
            fullWidth
            variant="outlined"
            multiline
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            sx={{ mb: 2 }}
          />

          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField
              margin="dense"
              label="Sıklık (tel/cm)"
              type="number"
              variant="outlined"
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              inputProps={{ min: 0, step: 0.1 }}
              sx={{ flex: 1 }}
            />
            
            <TextField
              margin="dense"
              label="En (cm)"
              type="number"
              variant="outlined"
              value={formData.width}
              onChange={(e) => setFormData({ ...formData, width: e.target.value })}
              inputProps={{ min: 0, step: 0.1 }}
              sx={{ flex: 1 }}
            />
          </Box>

          <TextField
            margin="dense"
            label="Firma"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>İptal</Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained"
            disabled={!formData.name.trim()}
          >
            {editingDesign ? 'Güncelle' : 'Ekle'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DesignManagement;