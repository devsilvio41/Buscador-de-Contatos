let p = qs("p");
let input = qs("input");

let contacts = [
    { name: "Rodolfo", number: "(15) 94343-3434" },
    { name: "Paulo", number: "(12) 93443-3434" },
    { name: "Aline", number: "(13) 94343-3476" },
    { name: "Maria", number: "(14) 34343-3476" },
];

function search() {
    const contact = findContactByName(contacts, input.value);
    p.innerHTML = contact ? renderContact(contact) : renderNotFound();
}
