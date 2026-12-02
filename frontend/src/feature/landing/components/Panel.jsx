import {
  Box, Button, Card, CardActions, CardContent, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';

const APPOINTMENTS = [
  { id: 1, date: 'Mar 25 nov, 4:00 p. m.', service: 'Corte clásico', barber: 'Camilo' },
  { id: 2, date: 'Sáb 7 dic, 10:30 a. m.', service: 'Corte + barba', barber: 'Andrés' },
];
const STATS = [
  { label: 'Citas de hoy', value: '14' },
  { label: 'Barberos activos', value: '4' },
  { label: 'Ingresos del día', value: '$420.000' },
];
const AGENDA = [
  { time: '9:00 a. m.', client: 'Juan Pérez', service: 'Corte clásico', barber: 'Camilo' },
  { time: '10:00 a. m.', client: 'Luis Gómez', service: 'Corte + barba', barber: 'Andrés' },
  { time: '11:30 a. m.', client: 'Mateo Ríos', service: 'Arreglo de barba', barber: 'Camilo' },
];

// role = 'user' → panel de cliente | role = 'admin' → panel administrativo
export default function Panel({ role, session }) {
  const isAdmin = role === 'admin';
  return (
    <Box component="section" aria-labelledby="panel-title">
      <Typography id="panel-title" variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>
        {isAdmin ? 'Panel administrativo' : 'Panel de cliente'}
      </Typography>
      <Typography sx={{ color: 'text.secondary' }}>Sesión iniciada como {session.email}</Typography>

      {isAdmin ? (
        <>
          <Box component="dl" sx={{ m: 0, mt: 3, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {STATS.map((s) => (
              <Card key={s.label} variant="outlined">
                <CardContent>
                  <Typography component="dt" variant="body2" sx={{ color: 'text.secondary' }}>{s.label}</Typography>
                  <Typography component="dd" variant="h4" sx={{ m: 0 }}>{s.value}</Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
          <Typography variant="h2" sx={{ mt: 4, mb: 2 }}>Agenda de hoy</Typography>
          <TableContainer component={Paper} variant="outlined" tabIndex={0} role="region" aria-label="Agenda de hoy, desplazable">
            <Table sx={{ minWidth: 480 }}>
              <TableHead>
                <TableRow>
                  <TableCell scope="col">Hora</TableCell><TableCell scope="col">Cliente</TableCell>
                  <TableCell scope="col">Servicio</TableCell><TableCell scope="col">Barbero</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {AGENDA.map((r) => (
                  <TableRow key={r.time}>
                    <TableCell component="th" scope="row">{r.time}</TableCell>
                    <TableCell>{r.client}</TableCell><TableCell>{r.service}</TableCell><TableCell>{r.barber}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <>
          <Typography variant="h2" sx={{ mt: 4, mb: 2 }}>Tus próximas citas</Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 3, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {APPOINTMENTS.map((a) => (
              <Card key={a.id} component="li" variant="outlined">
                <CardContent>
                  <Typography variant="h3">{a.service}</Typography>
                  <Typography>{a.date}</Typography>
                  <Typography sx={{ color: 'text.secondary' }}>Con {a.barber}</Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2 }}><Button variant="outlined">Reprogramar</Button></CardActions>
              </Card>
            ))}
          </Box>
          <Button variant="contained" size="large">Reservar nueva cita</Button>
        </>
      )}
    </Box>
  );
}