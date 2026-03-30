export let numero = [100, 150, 90, 200];

export function calcular(numeros) {
    let maior = -Infinity;
    let menor = Infinity;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }

        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }

    console.log("Maior número: " + maior);
    console.log("Menor número: " + menor);
}