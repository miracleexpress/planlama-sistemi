import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Chip } from '@mui/material';

const PlanManagement: React.FC = () => {
  // Örnek plan verileri
  const planlar = [
    { id: 1, siparis: 'SIP001', kumasType: 'Pamuk', miktar: 1000, teslim: '2025-11-15', durum: 'devam' },
    { id: 2, siparis: 'SIP002', kumasType: 'Polyester', miktar: 750, teslim: '2025-11-20', durum: 'beklemede' },
    { id: 3, siparis: 'SIP003', kumasType: 'Karışım', miktar: 500, teslim: '2025-11-25', durum: 'tamamlandi' },
  ];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'tamamlandi': return 'success';
      case 'devam': return 'info';
      case 'beklemede': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Üretim Planlaması
      </Typography>
      
      <Paper sx={{ mt: 2 }}>
        <List>
          {planlar.map((plan) => (
            <ListItem key={plan.id} divider>
              <ListItemText
                primary={`Sipariş: ${plan.siparis} - ${plan.kumasType}`}
                secondary={`${plan.miktar} metre • Teslim: ${plan.teslim}`}
              />
              <Chip
                label={plan.durum.toUpperCase()}
                color={getDurumColor(plan.durum) as any}
                size="small"
              />
            </ListItem>
          ))}
        </List>
      </Paper>

      <Paper sx={{ mt: 3, p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Günlük Üretim Özeti
        </Typography>
        <Typography variant="body1">
          • Toplam 3 sipariş işlemde
        </Typography>
        <Typography variant="body1">
          • 1,250 metre kumaş üretildi (bugün)
        </Typography>
        <Typography variant="body1">
          • Ortalama tezgah verimliliği: %87
        </Typography>
      </Paper>
    </Box>
  );
};

export default PlanManagement;