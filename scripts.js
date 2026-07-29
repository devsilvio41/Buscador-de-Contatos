let result = document.querySelector("p.result");
let input = document.querySelector("input.input-search");
let button = document.querySelector("button.search-button");

let contacts = [
    { name: "Rodolfo", number: "(15) 94343-3434" },
    { name: "Paulo", number: "(12) 93443-3434" },
    { name: "Aline", number: "(13) 94343-3476" },
    { name: "Maria", number: "(14) 34343-3476" },
];

function showFound(contact) {
    result.replaceChildren();

    let title = document.createElement("h2");
    title.textContent = "Contato encontrado";

    let name = document.createElement("span");
    name.textContent = `Nome: ${contact.name}`;

    let number = document.createElement("span");
    number.textContent = `Tel: ${contact.number}`;

    result.append(title, name, document.createElement("br"), number);
}

function showNotFound() {
    result.replaceChildren();

    let title = document.createElement("h3");
    title.textContent = "Contato não encontrado!";

    result.append(title);
}

function search() {
    let query = input.value.trim();

    // O laço percorre a lista de contatos
    for (let i = 0; i < contacts.length; i++) {

        // Verifica se o valor do input é igual ao nome do contato atual
        if (query === contacts[i].name) {
            showFound(contacts[i]);
            return; // Encerra a busca assim que encontra o contato
        }

    } // Fechamento do laço for

    showNotFound();
} // Fechamento da função search

button.addEventListener("click", search);
