// Valida req.body con un esquema de zod. Si es válido, req.body queda limpio (sin campos extra).
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    const first = result.error.issues[0];
    return res.status(400).json({ error: first?.message ?? 'Datos inválidos.', field: first?.path?.[0] });
  }
  req.body = result.data;
  next();
};