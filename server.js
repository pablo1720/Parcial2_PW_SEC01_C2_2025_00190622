import express from 'express';
import cuentasRouter from './routes/cuentasRoutes.js';

const app = express();
const PORT = 3130;

app.use(express.json());

app.use('/cuentas', cuentasRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});