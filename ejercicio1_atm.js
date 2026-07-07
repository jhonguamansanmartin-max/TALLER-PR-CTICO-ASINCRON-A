// Ejercicio 1: Simulador de Retiro de Cajero Automático (ATM)

const SALDO = 500;

function retirarDinero(monto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (monto <= SALDO) {
        const restante = SALDO - monto;
        resolve(`Retiro exitoso de $${monto}. Saldo restante: $${restante}`);
      } else {
        reject(`Fondos insuficientes. Límite de retiro: $500`);
      }
    }, 1500);
  });
}

// Caso exitoso: $200
retirarDinero(200)
  .then((mensaje) => console.log(mensaje))
  .catch((error) => console.error(error));

// Caso fallido: $600
retirarDinero(600)
  .then((mensaje) => console.log(mensaje))
  .catch((error) => console.error(error));
