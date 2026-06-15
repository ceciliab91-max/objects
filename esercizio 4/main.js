console.log("main.js");

const abitazione = {
    tipoAbitazione: ["villa", "ranch", "appartamento", "casa indipendente", "attico", "villetta a schiera0"],
    metratura: 10000,
    piano: "terra",
    annoCostruzione: 2010,
    prezzo: 1000000,
    calcPrezzoMetroQuadro(prezzo) {
        return this.prezzo / this.metratura
    },
    citta: "Recanati",
}
console.log(abitazione);
