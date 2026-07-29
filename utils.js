// Utilitários compartilhados do Buscador de Contatos.

// Seleciona o primeiro elemento que casa com o seletor CSS.
function qs(selector) {
    return document.querySelector(selector);
}

// Procura um contato pelo nome exato. Retorna o contato ou null.
function findContactByName(contacts, name) {
    return contacts.find((contact) => contact.name === name) ?? null;
}

// Monta o HTML exibido quando um contato é encontrado.
function renderContact(contact) {
    return `<h2>Contato encontrado</h2> <br /> Nome: ${contact.name} <br /> Tel: ${contact.number}`;
}

// Monta o HTML exibido quando nenhum contato é encontrado.
function renderNotFound() {
    return "<h3>Contato não encontrado!</h3>";
}
