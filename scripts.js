let p = document.querySelector("p");
let input = document.querySelector("input");

let contacts = [
    { name: "Rodolfo", number: "(15) 94343-3434" },
    { name: "Paulo", number: "(12) 93443-3434" },
    { name: "Aline", number: "(13) 94343-3476" },
    { name: "Maria", number: "(14) 34343-3476" },
];

function search() {
    // O laço percorre a lista de contatos
    for (let i = 0; i < contacts.length; i++) {

        // Verifica se o valor do input é igual ao nome do contato atual
        if (input.value === contacts[i].name) {
            p.innerHTML = `<h2>Contato encontrado</h2> <br /> Nome: ${contacts[i].name} <br /> Tel: ${contacts[i].number}`;
            return; // Encerra a busca assim que encontra o contato
        } else {
            p.innerHTML = "<h3>Contato não encontrado!</h3>";
        }

    } // Fechamento do laço for
} // Fechamento da função search

if (typeof module !== "undefined" && module.exports) {
    module.exports = { search, contacts };
}