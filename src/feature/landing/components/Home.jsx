import { Avatar, Box, Button, Card, CardActions, CardContent, Rating, Stack, Typography } from '@mui/material';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import FaceIcon from '@mui/icons-material/Face';
import SpaIcon from '@mui/icons-material/Spa';
import StarIcon from '@mui/icons-material/Star';

const SERVICES = [
  { Icon: ContentCutIcon, name: 'Corte clásico', time: '30 min', price: '$25.000' },
  { Icon: FaceIcon, name: 'Arreglo de barba', time: '25 min', price: '$20.000' },
  { Icon: SpaIcon, name: 'Afeitado con toalla caliente', time: '35 min', price: '$30.000' },
  { Icon: StarIcon, name: 'Corte + barba', time: '55 min', price: '$40.000' },
];

const BARBERS = [
  { name: 'Camilo Restrepo', role: 'Cortes clásicos y fade', years: '8 años de experiencia', initials: 'CR' },
  { name: 'Andrés Londoño', role: 'Barba y afeitado con navaja', years: '6 años de experiencia', initials: 'AL' },
  { name: 'Sebastián Ortiz', role: 'Diseños y color', years: '4 años de experiencia', initials: 'SO' },
];

const REVIEWS = [
  { name: 'Juan P.', text: 'Salí con el mejor corte que me han hecho. Reservé desde el celular y no esperé nada.', stars: 5 },
  { name: 'Luis G.', text: 'El afeitado con toalla caliente es una experiencia. Muy puntuales y amables.', stars: 5 },
  { name: 'Mateo R.', text: 'Ambiente limpio y buen servicio. Lo único: me gustaría más horarios los domingos.', stars: 4 },
];

export default function Home({ go }) {
  return (
    <>
      {/* Portada */}
      <Box component="section" aria-labelledby="hero-title"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, gap: 4, alignItems: 'center', py: { xs: 2, md: 5 } }}>
        <Box>
          <Typography id="hero-title" variant="h1" gutterBottom>Corte limpio, barba afilada, cita sin esperas.</Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '1.15rem', maxWidth: '52ch', mb: 3 }}>
            Reserva con tu barbero de confianza desde el celular. Los clientes gestionan sus citas y el equipo administra la agenda en un solo lugar.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button size="large" variant="contained" onClick={() => go('register')}>Crear mi cuenta</Button>
            <Button size="large" variant="outlined" onClick={() => go('login', 'user')}>Ya tengo cuenta</Button>
          </Stack>
        </Box>
        <Box aria-hidden="true" sx={{
          display: { xs: 'none', md: 'block' }, justifySelf: 'center', width: 200, height: 400, borderRadius: '100px',
          border: 6, borderColor: 'action.selected', boxShadow: 3, backgroundImage: (t) => t.pole,
        }} />
      </Box>

      {/* Servicios */}
      <Box component="section" aria-labelledby="services-title" sx={{ py: 3 }}>
        <Typography id="services-title" variant="h2" gutterBottom>Servicios</Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          {SERVICES.map(({ Icon, name, time, price }) => (
            <Card key={name} component="li" variant="outlined">
              <CardContent>
                <Icon color="primary" fontSize="large" aria-hidden="true" />
                <Typography variant="h3" sx={{ mt: 1 }}>{name}</Typography>
                <Typography sx={{ color: 'text.secondary' }}>{time}</Typography>
                <Typography variant="h4" component="p" sx={{ fontSize: '1.25rem' }}>{price}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Barberos */}
      <Box component="section" aria-labelledby="barbers-title" sx={{ py: 3 }}>
        <Typography id="barbers-title" variant="h2" gutterBottom>Nuestros barberos</Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {BARBERS.map((b, i) => (
            <Card key={b.name} component="li" variant="outlined">
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar aria-hidden="true" sx={{ width: 64, height: 64, fontWeight: 700, bgcolor: i % 2 ? 'secondary.main' : 'primary.main', color: i % 2 ? 'secondary.contrastText' : 'primary.contrastText' }}>
                  {b.initials}
                </Avatar>
                <Box>
                  <Typography variant="h3">{b.name}</Typography>
                  <Typography>{b.role}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{b.years}</Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Opiniones */}
      <Box component="section" aria-labelledby="reviews-title" sx={{ py: 3 }}>
        <Typography id="reviews-title" variant="h2" gutterBottom>Lo que dicen nuestros clientes</Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {REVIEWS.map((r) => (
            <Card key={r.name} component="li" variant="outlined">
              <CardContent component="figure" sx={{ m: 0 }}>
                <Rating readOnly value={r.stars} getLabelText={(v) => `${v} de 5 estrellas`} />
                <Typography component="blockquote" sx={{ m: 0, my: 1 }}>“{r.text}”</Typography>
                <Typography component="figcaption" variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>— {r.name}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Acceso a los dos paneles */}
      <Box component="section" aria-labelledby="panels-title" sx={{ py: 3 }}>
        <Typography id="panels-title" variant="h2" gutterBottom>Entra a tu panel</Typography>
        <Typography sx={{ color: 'text.secondary', mb: 2 }}>Te pediremos iniciar sesión antes de abrir cualquiera de los dos.</Typography>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Card variant="outlined" component="article" sx={{ borderTop: 6, borderTopColor: 'primary.main' }}>
            <CardContent>
              <Typography variant="h3" gutterBottom>Panel de cliente</Typography>
              <Typography>Reserva, cambia o cancela tus citas y revisa tu historial.</Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button variant="contained" onClick={() => go('user')}>Entrar como cliente</Button>
            </CardActions>
          </Card>
          <Card variant="outlined" component="article" sx={{ borderTop: 6, borderTopColor: 'secondary.main' }}>
            <CardContent>
              <Typography variant="h3" gutterBottom>Panel administrativo</Typography>
              <Typography>Controla la agenda, los barberos y los ingresos del día.</Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button variant="contained" color="secondary" onClick={() => go('admin')}>Entrar como administrador</Button>
            </CardActions>
          </Card>
        </Box>
      </Box>
    </>
  );
}