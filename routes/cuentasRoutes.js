import express from 'express';
import {
    getCuentaById,
    getCuentaByQuery,
    getTotalBalance
} from '../controllers/cuentasController.js';

const router = express.Router();

router.get('/', getCuentaByQuery); //si en la ruta solo se pone "/cuentas", sin parametros,
//como resultado obtendremos todas las cuentas.

router.get('/cuenta/:id', getCuentaById);

router.get('/cuentasBalance', getTotalBalance);

export default router;