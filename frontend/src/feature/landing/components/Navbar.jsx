import { useEffect, useState } from 'react';
import {
  AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton,
  ListItemText, Stack, Toolbar, Tooltip, Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import DownloadIcon from '@mui/icons-material/Download';
import LightModeIcon from '@mui/icons-material/LightMode';

const LINKS = [
  { view: 'home', label: 'Inicio' },
  { view: 'user', label: 'Panel de cliente' },
  { view: 'admin', label: 'Panel administrativo' },
];

export default function Navbar({ view, session, mode, onToggleTheme, go, onLogout }) {
  const [open, setOpen] = useState(false);
  const [installEvent, setInstallEvent] = useState(null); // evento de instalación de la PWA

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setInstallEvent(e); };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    setOpen(false);
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  // Solo aparece cuando el navegador permite instalar la app
  const installBtn = installEvent && (
    <Button variant="outlined" color="inherit" startIcon={<DownloadIcon />} onClick={install}>
      Instalar app
    </Button>
  );
  const nav = (target) => () => { setOpen(false); go(target); };

  const themeLabel = mode === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro';
  const themeBtn = (
    <Tooltip title={themeLabel}>
      <IconButton color="inherit" onClick={onToggleTheme} aria-label={themeLabel}>
        {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );

  const authActions = session ? (
    <>
      <Typography component="span" sx={{ fontWeight: 500 }}>Hola, {session.name.split(' ')[0]}</Typography>
      <Button variant="outlined" color="inherit" onClick={() => { setOpen(false); onLogout(); }}>Cerrar sesión</Button>
    </>
  ) : (
    <>
      <Button variant="outlined" color="inherit" onClick={nav('login')}>Iniciar sesión</Button>
      <Button variant="contained" onClick={nav('register')}>Crear cuenta</Button>
    </>
  );

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ maxWidth: 1100, width: '100%', mx: 'auto', gap: 1 }}>
        <Button color="inherit" onClick={nav('home')} startIcon={<ContentCutIcon color="primary" />}
          sx={{ fontFamily: 'h1.fontFamily', fontWeight: 800, fontSize: '1.2rem' }}>
          Navaja Azul
        </Button>

        {/* Escritorio */}
        <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, gap: 0.5, ml: 2 }}>
          {LINKS.map((l) => (
            <Button key={l.view} color="inherit" onClick={nav(l.view)} aria-current={view === l.view ? 'page' : undefined}
              sx={{ borderRadius: 1, borderBottom: 3, borderColor: view === l.view ? 'secondary.main' : 'transparent' }}>
              {l.label}
            </Button>
          ))}
        </Box>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}>
          {themeBtn}
          {installBtn}
          {authActions}
        </Stack>

        {/* Móvil */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto', gap: 0.5 }}>
          {themeBtn}
          <IconButton color="inherit" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>
      <Box aria-hidden="true" sx={{ height: 8, backgroundImage: (t) => t.pole }} />

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 300, maxWidth: '85vw' } } }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', p: 1.5, pl: 2 }}>
          <Typography variant="h3" component="p">Menú</Typography>
          <IconButton aria-label="Cerrar menú" onClick={() => setOpen(false)}><CloseIcon /></IconButton>
        </Stack>
        <Divider />
        <List component="nav" aria-label="Principal móvil">
          {LINKS.map((l) => (
            <ListItemButton key={l.view} selected={view === l.view} aria-current={view === l.view ? 'page' : undefined} onClick={nav(l.view)}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
        <Divider />
        <Stack spacing={1.5} sx={{ p: 2 }}>{installBtn}{authActions}</Stack>
      </Drawer>
    </AppBar>
  );
}