import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
} from '@mui/material';
import {
  Factory as TezgahIcon,
  Cable as IplikIcon,
  Schedule as PlanIcon,
  Palette as DesignIcon,
} from '@mui/icons-material';

const drawerWidth = 240;

interface SidebarProps {
  selectedMenu: string;
  onMenuSelect: (menu: string) => void;
}

const menuItems = [
  { id: 'tezgahlar', label: 'Tezgahlar', icon: <TezgahIcon /> },
  { id: 'desenler', label: 'Desenler', icon: <DesignIcon /> },
  { id: 'iplikler', label: 'İplikler', icon: <IplikIcon /> },
  { id: 'plan', label: 'Plan', icon: <PlanIcon /> },
];

const Sidebar: React.FC<SidebarProps> = ({ selectedMenu, onMenuSelect }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          Yönetim
        </Typography>
      </Toolbar>
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                selected={selectedMenu === item.id}
                onClick={() => onMenuSelect(item.id)}
              >
                <ListItemIcon>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;