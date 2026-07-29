const NOT_FOUND = "<h3>Contato não encontrado!</h3>";

function loadApp(inputValue) {
    document.body.innerHTML = '<input class="input-search" /><p></p>';
    const input = document.querySelector("input");
    input.value = inputValue;

    jest.resetModules();
    const app = require("../scripts.js");

    return { ...app, input, p: document.querySelector("p") };
}

describe("contacts", () => {
    test("expõe a lista de contatos com nome e número", () => {
        const { contacts } = loadApp("");

        expect(contacts).toHaveLength(4);
        contacts.forEach((contact) => {
            expect(typeof contact.name).toBe("string");
            expect(contact.number).toMatch(/^\(\d{2}\) \d{5}-\d{4}$/);
        });
    });
});

describe("search", () => {
    test("mostra nome e telefone do primeiro contato da lista", () => {
        const { search, p } = loadApp("Rodolfo");

        search();

        expect(p.innerHTML).toContain("Contato encontrado");
        expect(p.innerHTML).toContain("Rodolfo");
        expect(p.innerHTML).toContain("(15) 94343-3434");
    });

    test("mostra nome e telefone de um contato no meio da lista", () => {
        const { search, p } = loadApp("Aline");

        search();

        expect(p.innerHTML).toContain("Contato encontrado");
        expect(p.innerHTML).toContain("(13) 94343-3476");
    });

    test("mostra nome e telefone do último contato da lista", () => {
        const { search, p } = loadApp("Maria");

        search();

        expect(p.innerHTML).toContain("Contato encontrado");
        expect(p.innerHTML).toContain("(14) 34343-3476");
    });

    test("avisa quando o nome não existe na lista", () => {
        const { search, p } = loadApp("Joana");

        search();

        expect(p.innerHTML).toBe(NOT_FOUND);
    });

    test("avisa quando o input está vazio", () => {
        const { search, p } = loadApp("");

        search();

        expect(p.innerHTML).toBe(NOT_FOUND);
    });

    test("a busca diferencia maiúsculas de minúsculas", () => {
        const { search, p } = loadApp("rodolfo");

        search();

        expect(p.innerHTML).toBe(NOT_FOUND);
    });

    test("não faz busca parcial pelo nome", () => {
        const { search, p } = loadApp("Rodo");

        search();

        expect(p.innerHTML).toBe(NOT_FOUND);
    });

    test("substitui o resultado anterior a cada busca", () => {
        const { search, input, p } = loadApp("Paulo");

        search();
        expect(p.innerHTML).toContain("Paulo");

        input.value = "Joana";
        search();
        expect(p.innerHTML).toBe(NOT_FOUND);

        input.value = "Paulo";
        search();
        expect(p.innerHTML).toContain("(12) 93443-3434");
    });

    test("não altera o parágrafo quando a lista de contatos está vazia", () => {
        const { search, contacts, p } = loadApp("Rodolfo");
        contacts.length = 0;

        search();

        expect(p.innerHTML).toBe("");
    });
});
