import cuentas from '../data/cuentas.js';

const cleanBalance = (balanceString) => {
    if (typeof balanceString !== 'string') return NaN;
    let cleaned = balanceString.replace('$', '').replace(/,/g, '').replace('!', '');
    return parseFloat(cleaned);
};
export const getAllCuentas = (res) => {
    const response = {
        count: cuentas.length,
        data: cuentas
    };
    res.status(200).json(response);
};

export const getCuentaById = (req, res) => {
    const cuentaId = req.params.id;
    const cuentaEncontrada = cuentas.find(c => c._id === cuentaId);

    if (cuentaEncontrada) {
        res.status(200).json({
            finded: true,
            account: cuentaEncontrada
        });
    } else {
        res.status(404).json({
            finded: false,
            account: {}
        });
    }
};

export const getCuentaByQuery = (req, res) => {
    const queryParam = req.query.queryParam;

    if (!queryParam) {
        return getAllCuentas(res);
    }

    const searchString = queryParam.toLowerCase();

    const queryBalanceCleaned = cleanBalance(queryParam);
    const isExactBalanceSearch = !isNaN(queryBalanceCleaned);

    const cuentasEncontradas = cuentas.filter(cuenta => {

        if (cuenta._id === queryParam ||
            cuenta.gender.toLowerCase() === searchString) {
            return true;
        }

        const accountBalanceCleaned = cleanBalance(cuenta.balance);

        if (isExactBalanceSearch && queryBalanceCleaned === accountBalanceCleaned) {
            return true;
        }

        if (cuenta.client.toLowerCase().includes(searchString) ||
            cuenta.picture.toLowerCase().includes(searchString)) {
            return true;
        }
        if (String(cuenta.isActive).toLowerCase() === searchString) {
            return true;
        }

        return false;
    });

    if (cuentasEncontradas.length === 0) {
        return res.status(404).json({
            finded: false,
            message: `No se encontraron cuentas que coincidan con el término: "${queryParam}"`
        });
    }

    const response = { finded: true };

    if (cuentasEncontradas.length === 1) {
        response.account = cuentasEncontradas[0];
    } else {
        response.count = cuentasEncontradas.length;
        response.data = cuentasEncontradas;
    }

    res.status(200).json(response);
};
export const getTotalBalance = (req, res) => {
    let totalBalance = 0;
    const cuentasActivas = cuentas.filter(c => c.isActive === true);

    if (cuentasActivas.length > 0) {
        totalBalance = cuentasActivas.reduce((sum, cuenta) => {
            const balanceNumerico = parseFloat(cuenta.balance.replace('$', '').replace(',', ''));
            return sum + (isNaN(balanceNumerico) ? 0 : balanceNumerico);
        }, 0);
    }

    const response = {
        status: cuentasActivas.length > 0,
        accountBalance: totalBalance.toFixed(2)
    };

    res.status(200).json(response);
};