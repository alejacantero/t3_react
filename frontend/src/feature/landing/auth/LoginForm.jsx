import { useState } from 'react';
import { Alert, Box, Button, Link, Paper, Stack, TextField, Typography } from '@mui/material';
import RoleSwitch from '../components/RoleSwitch';

export default function LoginForm({ role, onRoleChange, notice, onSubmit, go }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const isAdmin = role === 'admin';
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    if (!form.password) next.password = 'Escribe tu contraseña.';
    else if (form.password.length < 8) next.password = 'La contraseña debe tener al menos 8 caracteres.';
    setErrors(next);
    setServerError('');
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await onSubmit({ ...form, role });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper component="section" aria-labelledby="login-title" variant="outlined" sx={{ maxWidth: 460, mx: 'auto', mt: 2, p: { xs: 2.5, sm: 3 } }}>
      <Typography id="login-title" variant="h4" component="h1" gutterBottom>Iniciar sesión</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Elige cómo quieres entrar. El botón de color indica el tipo de cuenta activo.</Typography>
      {notice && <Alert severity="info" role="status" sx={{ mt: 2 }}>{notice}</Alert>}

      <RoleSwitch value={role} onChange={onRoleChange} />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField id="login-email" label="Correo electrónico" type="email" autoComplete="email" inputMode="email"
          fullWidth margin="normal" value={form.email} onChange={set('email')} error={!!errors.email} helperText={errors.email} />
        <TextField id="login-password" label="Contraseña" type="password" autoComplete="current-password"
          fullWidth margin="normal" value={form.password} onChange={set('password')} error={!!errors.password} helperText={errors.password} />
        {serverError && <Alert severity="error" sx={{ mt: 1 }}>{serverError}</Alert>}
        <Button type="submit" fullWidth size="large" variant="contained" color={isAdmin ? 'secondary' : 'primary'}
          disabled={loading} aria-busy={loading} sx={{ mt: 2 }}>
          {loading ? 'Entrando…' : `Entrar como ${isAdmin ? 'administrador' : 'cliente'}`}
        </Button>
      </Box>

      <Stack direction="row" sx={{ flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 2, mt: 1.5 }}>
        <Link component="button" type="button" variant="body2" sx={{ py: 1 }} onClick={() => go('recover', role)}>¿Olvidaste tu contraseña?</Link>
        {!isAdmin && <Link component="button" type="button" variant="body2" sx={{ py: 1 }} onClick={() => go('register')}>Crear cuenta de cliente</Link>}
      </Stack>
    </Paper>
  );
}