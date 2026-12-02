import { useState } from 'react';
import { Alert, Box, Button, Link, Paper, TextField, Typography } from '@mui/material';
import RoleSwitch from '../components/RoleSwitch';

export default function RecoverForm({ role, onRoleChange, go }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const isAdmin = role === 'admin';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Escribe un correo válido, por ejemplo nombre@correo.com.');
      return;
    }
    setError('');
    // Aquí llamarías a tu API: recuperar({ email, role })
    setSent(true);
  };

  return (
    <Paper component="section" aria-labelledby="recover-title" variant="outlined" sx={{ maxWidth: 460, mx: 'auto', mt: 2, p: { xs: 2.5, sm: 3 } }}>
      <Typography id="recover-title" variant="h4" component="h1" gutterBottom>Recuperar cuenta</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Indica el tipo de cuenta y te enviaremos un enlace para crear una nueva contraseña.</Typography>

      <RoleSwitch value={role} onChange={(r) => { setSent(false); onRoleChange(r); }} />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField id="recover-email" label="Correo electrónico" type="email" autoComplete="email" inputMode="email"
          fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} error={!!error} helperText={error} />
        {sent && (
          <Alert severity="success" role="status" sx={{ mt: 1 }}>
            Si el correo pertenece a una cuenta de {isAdmin ? 'administrador' : 'cliente'}, recibirás las instrucciones en unos minutos.
          </Alert>
        )}
        <Button type="submit" fullWidth size="large" variant="contained" color={isAdmin ? 'secondary' : 'primary'} sx={{ mt: 2 }}>
          Enviar enlace de recuperación
        </Button>
      </Box>

      <Link component="button" type="button" variant="body2" sx={{ py: 1, mt: 1 }} onClick={() => go('login', role)}>Volver a iniciar sesión</Link>
    </Paper>
  );
}