export const  convertirPesoAKilos = (peso) => {
    // Convertir el peso a un tipo numérico
    const pesoNumerico = parseFloat(peso);

    // Si el peso tiene un punto decimal, lo interpretamos como gramos
    if (peso.toString().includes('.')) {
        // Convertir gramos a kilos sin perder la precisión de los decimales
        return pesoNumerico * 1; // No es necesario multiplicar por 0.001, ya que el peso está en kilos
    } else {
        // Si no tiene punto decimal, asumimos que está en kilos
        return pesoNumerico;
    }
}
