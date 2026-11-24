import { ToggleButton, ToggleButtonGroup } from '@mui/material';

const OPTIONS = [
  { value: 'user', label: 'Cliente', color: 'primary' },
  { value: 'admin', label: 'Administrador', color: 'secondary' },
];

// Dos botones: el que está coloreado es el rol con el que se envía el formulario
export default function RoleSwitch({ value, onChange }) {
  return (
    <ToggleButtonGroup exclusive fullWidth value={value} aria-label="Tipo de cuenta" sx={{ my: 2 }}
      onChange={(_, v) => v && onChange(v)}>
      {OPTIONS.map((o) => (
        <ToggleButton key={o.value} value={o.value}
          sx={{ '&.Mui-selected, &.Mui-selected:hover': { bgcolor: `${o.color}.main`, color: `${o.color}.contrastText` } }}>
          {o.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}