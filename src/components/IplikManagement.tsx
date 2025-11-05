import React from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Chip } from '@mui/material';

const IplikManagement: React.FC = () => {
  // Örnek iplik verileri
  const iplikler = [
    { id: 1, name: 'Pamuk İplik A', stok: 500, birim: 'kg', durum: 'yeterli' },
    { id: 2, name: 'Polyester İplik B', stok: 200, birim: 'kg', durum: 'az' },
    { id: 3, name: 'Karışım İplik C', stok: 800, birim: 'kg', durum: 'yeterli' },
    { id: 4, name: 'İpek İplik D', stok: 50, birim: 'kg', durum: 'kritik' },
  ];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'yeterli': return 'success';
      case 'az': return 'warning';
      case 'kritik': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        İplik Stok Yönetimi
      </Typography>
      
      <Grid container spacing={3}>
        {iplikler.map((iplik) => (
          <Grid key={iplik.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {iplik.name}
                </Typography>
                <Typography variant="h4" color="primary" gutterBottom>
                  {iplik.stok} {iplik.birim}
                </Typography>
                <Chip
                  label={iplik.durum.toUpperCase()}
                  color={getDurumColor(iplik.durum) as any}
                  size="small"
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ mt: 3, p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Stok Uyarıları
        </Typography>
        <Typography variant="body1">
          • Polyester İplik B stoku azalıyor (200 kg kaldı)
        </Typography>
        <Typography variant="body1">
          • İpek İplik D stoku kritik seviyede (50 kg kaldı)
        </Typography>
      </Paper>
    </Box>
  );
};

export default IplikManagement;