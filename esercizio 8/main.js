console.log("main.js");

const gestoreRecensioni = {
    recensione: [
        { nomeCognome: "Cecilia Bazzucchi", stelle: 5 },
        { nomeCognome: "Mirko Ciamei", stelle: 3 },
        { nomeCognome: "Alessandra Collalto", stelle: 4 },
        { nomeCognome: "Emanuela Fusco", stelle: 2 },
        { nomeCognome: "Ludovica Bartolini", stelle: 4 },
        { nomeCognome: "Melissa Rea", stelle: 2 },
        { nomeCognome: "Vincenzo Sestino", stelle: 5 },
        { nomeCognome: "Paolo Vigliotti", stelle: 2 }
    ],
    FiltraPerStelle(minValue) {
        return this.recensione.filter(r => r.stelle >= minValue)
    }

}
console.log(gestoreRecensioni);
