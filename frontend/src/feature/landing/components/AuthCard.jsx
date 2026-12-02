import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <Paper component="section" aria-labelledby="auth-title" variant="outlined"
      sx={{ maxWidth: 460, mx: 'auto', mt: 2, p: { xs: 2.5, sm: 3 } }}>
      <Typography id="auth-title" variant="h4" component="h1" gutterBottom>{title}</Typography>
      {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
      {children}
      {footer && (
        <Stack direction="row" flexWrap="wrap" justifyContent="space-between" columnGap={2} sx={{ mt: 1.5 }}>
          {footer}
        </Stack>
      )}
    </Paper>
  );
}