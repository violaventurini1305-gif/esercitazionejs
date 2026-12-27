// Stampa i numeri pari da 1 a 20 e calcola la media dei numeri dispari
let sommaDispari = 0;
let quantitaDispari = 0;

for (let numero = 1; numero <= 20; numero++) {
  if (numero % 2 === 0) {
    console.log(numero);
  } else {
    sommaDispari += numero;
    quantitaDispari++;
  }
}

const mediaDispari = sommaDispari / quantitaDispari;
console.log(`Media dei numeri dispari: ${mediaDispari}`);
