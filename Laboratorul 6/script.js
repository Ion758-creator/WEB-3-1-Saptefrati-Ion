let elevi = JSON.parse(localStorage.getItem("elevi")) || [];

const formular = document.getElementById("elevForm");
const listaElevi = document.getElementById("listaElevi");
const mesaj = document.getElementById("mesaj");
const total = document.getElementById("total");

function salveazaElevi() {
    localStorage.setItem("elevi", JSON.stringify(elevi));
}

function afiseazaElevi() {
    listaElevi.innerHTML = "";
    total.textContent = "Total: " + elevi.length;

    if (elevi.length === 0) {
        const mesajGol = document.createElement("div");
        mesajGol.className = "col-12";
        mesajGol.innerHTML = '<p class="empty-message">Nu există elevi înregistrați.</p>';
        listaElevi.appendChild(mesajGol);
        return;
    }

    elevi.forEach(elev => {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";

        const continut = document.createElement("div");
        continut.className = "elev-card";

        const titlu = document.createElement("h5");
        titlu.textContent = elev.nume;

        const varsta = document.createElement("p");
        varsta.textContent = "Vârsta: " + elev.varsta + " ani";

        const grupa = document.createElement("p");
        grupa.textContent = "Grupa: " + elev.grupa;

        const email = document.createElement("p");
        email.textContent = "E-mail: " + elev.email;

        const buton = document.createElement("button");
        buton.type = "button";
        buton.className = "btn btn-danger w-100";
        buton.textContent = "Șterge";
        buton.addEventListener("click", () => stergeElev(elev.id));

        continut.append(titlu, varsta, grupa, email, buton);
        card.appendChild(continut);
        listaElevi.appendChild(card);
    });
}

function adaugaElev(elev) {
    elevi.push(elev);
    salveazaElevi();
    afiseazaElevi();
}

function stergeElev(id) {
    elevi = elevi.filter(elev => elev.id !== id);
    salveazaElevi();
    afiseazaElevi();
}

formular.addEventListener("submit", function(event) {
    event.preventDefault();

    const nume = document.getElementById("nume").value.trim();
    const valoareVarsta = document.getElementById("varsta").value;
    const varsta = Number(valoareVarsta);
    const grupa = document.getElementById("grupa").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nume || !valoareVarsta || !grupa || !email) {
        mesaj.innerHTML = '<div class="alert alert-danger">Completați toate câmpurile!</div>';
        return;
    }

    if (!Number.isFinite(varsta) || varsta <= 0) {
        mesaj.innerHTML = '<div class="alert alert-danger">Vârsta trebuie să fie un număr pozitiv!</div>';
        return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValid.test(email)) {
        mesaj.innerHTML = '<div class="alert alert-danger">Introduceți un e-mail valid!</div>';
        return;
    }

    const elev = {
        id: Date.now(),
        nume: nume,
        varsta: varsta,
        grupa: grupa,
        email: email
    };

    adaugaElev(elev);
    formular.reset();
    mesaj.innerHTML = '<div class="alert alert-success">Elevul a fost adăugat cu succes!</div>';
});

afiseazaElevi();
