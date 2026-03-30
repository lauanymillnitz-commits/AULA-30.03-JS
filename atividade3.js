export let numeros = [1, 3, 9, 10, 12];

export function mostrarPares(lista) {
    let pares = [];

    for (let i = 0; i < lista.length; i++) {
        if (lista[i] % 2 === 0) {
            pares.push(lista[i]);
        }
    }

    console.log("Números Pares: " + pares.join(", "));
}