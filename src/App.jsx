import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box, CircularProgress, Container, CssBaseline, Link, Typography } from '@mui/material';

import Navbar from './feature/landing/components/Navbar';
import Home from './feature/landing/components/Home';

// Carga diferida: solo se descargan cuando el usuario entra a esa vista (mejora el rendimiento inicial)
const LoginForm = lazy(() => import('./feature/landing/auth/LoginForm'));
const RecoverForm = lazy(() => import('./feature/landing/auth/RecoverForm'));
const RegisterForm = lazy(() => import('./feature/landing/auth/RegisterForm'));
const Panel = lazy(() => import('./feature/landing/components/Panel'));

/* ---------- Tema (claro / oscuro) ---------- */
const palettes = {
  light: {
    mode: 'light',
    primary: { main: '#1f4a8a' },
    secondary: { main: '#b3262e' },
    background: { default: '#f6f8fb', paper: '#ffffff' },
    text: { primary: '#17243a', secondary: '#51607a' },
    divider: '#d5deeb',
  },
  dark: {
    mode: 'dark',
    primary: { main: '#7fb0f5', contrastText: '#0b1424' },
    secondary: { main: '#ff8a8f', contrastText: '#2a0a0c' },
    background: { default: '#0f1622', paper: '#172131' },
    text: { primary: '#eaf0f8', secondary: '#a3b1c8' },
    divider: '#2b3a52',
  },
};

const buildTheme = (mode) => {
  const p = palettes[mode];
  const display = "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif";
  return createTheme({
    palette: p,
    // Franja de poste de barbero, reutilizable con sx={{ backgroundImage: (t) => t.pole }}
    pole: `repeating-linear-gradient(-45deg, ${p.secondary.main} 0 12px, ${p.background.paper} 12px 24px, ${p.primary.main} 24px 36px, ${p.background.paper} 36px 48px)`,
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: "'Figtree', 'Segoe UI', system-ui, sans-serif",
      h1: { fontFamily: display, fontWeight: 800, fontSize: 'clamp(2rem, 6vw, 3.4rem)', lineHeight: 1.1 },
      h2: { fontFamily: display, fontWeight: 700, fontSize: 'clamp(1.5rem, 4vw, 2rem)' },
      h3: { fontFamily: display, fontWeight: 700, fontSize: '1.15rem' },
      h4: { fontFamily: display, fontWeight: 800, fontSize: '1.8rem' },
    },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: 'none', fontWeight: 600, minHeight: 44 } } },
      MuiToggleButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, minHeight: 44 } } },
      MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    },
  });
};

/* ---------- Autenticación DEMO (localStorage). Cámbiala por tu API ---------- */
// El admin se define desde la consola del navegador (ver instrucciones). Esta es la cuenta por defecto.
const DEFAULT_ADMIN = { email: 'admin@navajaazul.com', password: 'Admin123*', name: 'Administrador' };
const getAdmin = () => ({ ...DEFAULT_ADMIN, ...read('barber-admin', {}) });
const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
};

const PROTECTED = ['user', 'admin'];

export default function App() {
  const [mode, setMode] = useState(() => document.documentElement.dataset.theme || 'light');
  const theme = useMemo(() => buildTheme(mode), [mode]);
  const [session, setSession] = useState(() => read('barber-session', null));
  const [view, setView] = useState('home'); // home | login | register | recover | user | admin
  const [authRole, setAuthRole] = useState('user');
  const [notice, setNotice] = useState('');
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem('barber-theme', mode); } catch { /* sin almacenamiento */ }
  }, [mode]);

  // Un panel solo se muestra con sesión del rol correcto; si no, va al login
  const current = PROTECTED.includes(view) && session?.role !== view ? 'login' : view;

  const go = (target, role) => {
    setNotice('');
    if (role) setAuthRole(role);
    if (PROTECTED.includes(target) && session?.role !== target) {
      setAuthRole(target);
      setNotice(`Inicia sesión como ${target === 'admin' ? 'administrador' : 'cliente'} para entrar a este panel.`);
      setView('login');
    } else {
      setView(target);
    }
    window.scrollTo({ top: 0 });
  };

  // Lleva el foco al contenido al cambiar de vista (teclado y lectores de pantalla)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    mainRef.current?.focus();
  }, [current]);

  const handleLogin = ({ email, password, role }) => {
    const mail = email.trim().toLowerCase();
    let s;
    if (role === 'admin') {
      const admin = getAdmin();
      if (mail !== admin.email.toLowerCase() || password !== admin.password) throw new Error('Credenciales de administrador incorrectas.');
      s = { email: mail, role: 'admin', name: admin.name };
    } else {
      const u = read('barber-users', []).find((x) => x.email === mail && x.password === password);
      if (!u) throw new Error('Correo o contraseña incorrectos.');
      s = { email: mail, role: 'user', name: u.name };
    }
    localStorage.setItem('barber-session', JSON.stringify(s));
    setSession(s);
    setNotice('');
    setView(s.role);
  };

  // Solo crea clientes
  const handleRegister = ({ name, email, password }) => {
    const mail = email.trim().toLowerCase();
    const users = read('barber-users', []);
    if (users.some((u) => u.email === mail) || mail === getAdmin().email.toLowerCase()) throw new Error('Ya existe una cuenta con ese correo.');
    localStorage.setItem('barber-users', JSON.stringify([...users, { name: name.trim(), email: mail, password }]));
    setAuthRole('user');
    setNotice('Cuenta creada. Ya puedes iniciar sesión.');
    setView('login');
  };

  const handleLogout = () => {
    localStorage.removeItem('barber-session');
    setSession(null);
    setView('home');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <Link href="#contenido" sx={{
        position: 'absolute', left: 16, top: -64, zIndex: (t) => t.zIndex.tooltip + 1,
        bgcolor: 'primary.main', color: 'primary.contrastText', px: 2, py: 1, borderRadius: 2, '&:focus': { top: 16 },
      }}>
        Saltar al contenido
      </Link>

      <Navbar view={current} session={session} mode={mode}
        onToggleTheme={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))} go={go} onLogout={handleLogout} />

      <Container component="main" id="contenido" ref={mainRef} tabIndex={-1} maxWidth="lg" sx={{ py: 3, outline: 'none', minHeight: '60vh' }}>
        {current === 'home' && <Home go={go} />}
        <Suspense fallback={<CircularProgress aria-label="Cargando" sx={{ display: 'block', mx: 'auto', mt: 8 }} />}>
          {current === 'login' && <LoginForm role={authRole} onRoleChange={setAuthRole} notice={notice} onSubmit={handleLogin} go={go} />}
          {current === 'recover' && <RecoverForm role={authRole} onRoleChange={setAuthRole} go={go} />}
          {current === 'register' && <RegisterForm onSubmit={handleRegister} go={go} />}
          {(current === 'user' || current === 'admin') && <Panel role={current} session={session} />}
        </Suspense>
      </Container>

      <Box component="footer" sx={{ mt: 4, textAlign: 'center' }}>
        <Box aria-hidden="true" sx={{ height: 8, backgroundImage: (t) => t.pole }} />
        <Typography variant="body2" sx={{ color: 'text.secondary', p: 2.5 }}>
          © {new Date().getFullYear()} Navaja Azul. Lunes a sábado, 9:00 a. m. a 8:00 p. m.
        </Typography>
      </Box>
    </ThemeProvider>
  );
}