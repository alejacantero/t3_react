import { useState } from 'react';
import { Alert, Box, Button, Link, Paper, TextField, Typography } from '@mui/material';

// Registro solo para clientes: no existe la opción de crear administradores
export default function RegisterForm({ onSubmit, go }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Escribe tu nombre completo.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    if (form.password.length < 8) next.password = 'La contraseña debe tener al menos 8 caracteres.';
    if (form.confirm !== form.password) next.confirm = 'Las contraseñas no coinciden.';
    setErrors(next);
    setServerError('');
    if (Object.keys(next).length) return;
    try { onSubmit(form); } catch (err) { setServerError(err.message); }
  };

  const field = (id, label, key, extra = {}) => (
    <TextField id={id} label={label} fullWidth margin="normal" value={form[key]} onChange={set(key)}
      error={!!errors[key]} helperText={errors[key] || extra.hint} {...extra.props} />
  );

  return (
    <Paper component="section" aria-labelledby="register-title" variant="outlined" sx={{ maxWidth: 460, mx: 'auto', mt: 2, p: { xs: 2.5, sm: 3 } }}>
      <Typography id="register-title" variant="h4" component="h1" gutterBottom>Crear cuenta de cliente</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Con tu cuenta podrás reservar y gestionar tus citas.</Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
        {field('reg-name', 'Nombre completo', 'name', { props: { autoComplete: 'name' } })}
        {field('reg-email', 'Correo electrónico', 'email', { props: { type: 'email', autoComplete: 'email', inputMode: 'email' } })}
        {field('reg-password', 'Contraseña', 'password', { hint: 'Mínimo 8 caracteres.', props: { type: 'password', autoComplete: 'new-password' } })}
        {field('reg-confirm', 'Confirmar contraseña', 'confirm', { props: { type: 'password', autoComplete: 'new-password' } })}
        {serverError && <Alert severity="error" sx={{ mt: 1 }}>{serverError}</Alert>}
        <Button type="submit" fullWidth size="large" variant="contained" sx={{ mt: 2 }}>Crear cuenta</Button>
      </Box>

      <Link component="button" type="button" variant="body2" sx={{ py: 1, mt: 1 }} onClick={() => go('login', 'user')}>
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </Paper>
  );
}