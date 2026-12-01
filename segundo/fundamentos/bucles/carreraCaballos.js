function iniciarCarreraCaballos() {
    let posiciones = new Array(5).fill(0);
    let caballos = new Array(5);
    let carreraFinalizada = false;
    let turno = 1;
    let ganador = 0;
    let ganadores;

    for (let i = 0; i < caballos.length; i++) {
        caballos[i] = prompt("Introduce el nombre del caballo " + i + " por favor: ");
    }
    while (!carreraFinalizada) {
        console.log("Turno " + turno + ":");
        let pista = "";
        for (let i = 0; i < caballos.length; i++) {

            let avance = Math.floor(Math.random() * 5) + 1; //
            posiciones[i] += avance;

            if (posiciones[i] >= 50) {
                carreraFinalizada = true;
                pista = "➖".repeat(49) + "🏆";
                ganador++;
                if (ganador = 1) {
                    ganadores = new Array(ganador);
                    ganadores[ganador - 1] = i;
                } else {
                    ganadores[ganador - 1] = i;
                }
            } else {
                let antes = posiciones[i] - 1; // Guiones detrás del caballo
                let despues = 49 - posiciones[i]; // Guiones delante del caballo
                pista = "➖".repeat(antes) + "🐎" + "➖".repeat(despues) + "🏁";
            }
            console.log("Caballo " + (i + 1) + " con nombre " + caballos[i] + ": " + pista);
        }
        turno++;
    }
    console.log("La carrera ha terminado.");
    console.log("La carrera duro " + turno + " turnos.")
    if (ganadores.length === 1) {
        console.log("ganador(es):")
        console.log("Caballo: " + ganadores[0])
    } else {
        console.log("ganadores(son):")
        for (let ganar of ganadores) {
            console.log("Caballo: " + ganar)
        }
    }
}
