console.log("main.js")

const bestBookEver = {
    title: "L'isola degli enigmi",
    author: "Loris Barbiero",
    publicYear: 2024,
    types: ["mistery", "rompicapo", "enigmi"],
    target: "nobody",
    pages: 214,
    yearsOld() {
        return new Date().getFullYear() - this.publicYear
    }
};

console.log(bestBookEver);
