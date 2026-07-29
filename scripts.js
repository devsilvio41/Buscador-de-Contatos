let contacts = [
    { name: "Rodolfo", number: "(15) 94343-3434" },
    { name: "Paulo", number: "(12) 93443-3434" },
    { name: "Aline", number: "(13) 94343-3476" },
    { name: "Maria", number: "(14) 34343-3476" },
];

function getResultElement() {
    const p = document.querySelector("p");
    if (!p) {
        throw new Error("Elemento de resultado (<p>) não encontrado no DOM.");
    }
    return p;
}

function getSearchInput() {
    const input = document.querySelector("input");
    if (!input) {
        throw new Error("Campo de busca (<input>) não encontrado no DOM.");
    }
    return input;
}

function search() {
    let resultElement;

    try {
        resultElement = getResultElement();
        const input = getSearchInput();

        const query = input.value.trim();
        if (query === "") {
            resultElement.innerHTML = "<h3>Digite um nome para buscar.</h3>";
            return;
        }

        // O laço percorre a lista de contatos
        for (let i = 0; i < contacts.length; i++) {
            // Verifica se o valor do input é igual ao nome do contato atual
            if (query === contacts[i].name) {
                resultElement.innerHTML = `<h2>Contato encontrado</h2> <br /> Nome: ${contacts[i].name} <br /> Tel: ${contacts[i].number}`;
                return; // Encerra a busca assim que encontra o contato
            }
        }

        resultElement.innerHTML = "<h3>Contato não encontrado!</h3>";
    } catch (error) {
        // Em vez de silenciar o erro, ele é registrado e propagado ao usuário.
        console.error("Erro ao buscar contato:", error);
        if (resultElement) {
            resultElement.innerHTML = "<h3>Ocorreu um erro ao buscar o contato. Tente novamente.</h3>";
        }
        throw error;
    }
}
