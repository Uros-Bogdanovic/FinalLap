
var staze = [
    {
        id: "manja",
        oznaka: "STAZA 01",
        naziv: "Manja staza",
        opis: "Za početnike i ekipe koje se prvi put probaju na trci.",
        km: 5,
        prepreka: 3,
        cena: 2500,
        kapacitet: 50,
        prijavljeno: 22
    },
    {
        id: "veca",
        oznaka: "STAZA 02",
        naziv: "Veća staza",
        opis: "Za iskusnije takmičare koji žele pun izazov i svih pet prepreka.",
        km: 10,
        prepreka: 5,
        cena: 3500,
        kapacitet: 40,
        prijavljeno: 37
    }
];



// Koliko je mesta ostalo 
function slobodnoMesta(staza) {
    return staza.kapacitet - staza.prijavljeno;
}


function reciMesta(n) {
    if (n % 10 === 1 && n % 100 !== 11) {
        return "mesto";
    }
    return "mesta";
}

// Na osnovu broja slobodnih mesta bira se tekst i boja statusa
function odrediStatus(preostalo) {
    var status = {};

    if (preostalo === 0) {
        status.klasa = "puno";
        status.tekst = "Popunjeno";
    } else if (preostalo <= 5) {
        status.klasa = "malo";
        status.tekst = "Još samo " + preostalo + " " + reciMesta(preostalo);
    } else {
        status.klasa = "ok";
        status.tekst = "Preostalo " + preostalo + " " + reciMesta(preostalo);
    }

    return status;
}


function prikaziStaze() {
    var kontejner = document.getElementById("staze-lista");
    var html = "";

    staze.forEach(function (staza) {
        var preostalo = slobodnoMesta(staza);
        var procenat = Math.round(staza.prijavljeno / staza.kapacitet * 100);
        var status = odrediStatus(preostalo);

        html += '<article class="staza-kartica">';
        html += '<span class="staza-oznaka narandzasta">' + staza.oznaka + '</span>';
        html += '<h3>' + staza.naziv + '</h3>';
        html += '<p class="staza-opis">' + staza.opis + '</p>';

        html += '<ul class="staza-podaci">';
        html += '<li><strong>' + staza.km + ' km</strong><span>dužina</span></li>';
        html += '<li><strong>' + staza.prepreka + '</strong><span>prepreka</span></li>';
        html += '<li><strong>' + staza.cena + ' RSD</strong><span>startnina</span></li>';
        html += '</ul>';

        html += '<div class="popunjenost-tekst">';
        html += '<span>Prijavljeno ' + staza.prijavljeno + ' od ' + staza.kapacitet + '</span>';
        html += '<span>' + procenat + '%</span>';
        html += '</div>';
        html += '<div class="traka" role="progressbar" aria-valuenow="' + procenat + '" aria-valuemin="0" aria-valuemax="100">';
        html += '<div class="traka-popunjeno traka-' + status.klasa + '" style="width:' + procenat + '%"></div>';
        html += '</div>';
        html += '<p class="status status-' + status.klasa + '">' + status.tekst + '</p>';

        if (preostalo === 0) {
            html += '<button class="btn-glavni btn-onemogucen" disabled>Popunjeno</button>';
        } else {
            html += '<a href="#prijava" class="btn-glavni dugme-staza" data-staza="' + staza.id + '">Biram ovu stazu</a>';
        }

        html += '</article>';
    });

    kontejner.innerHTML = html;
    poveziDugmad();
}

// Spajanje button sa radio-button

function poveziDugmad() {
    var dugmad = document.querySelectorAll(".dugme-staza");

    dugmad.forEach(function (dugme) {
        dugme.addEventListener("click", function () {
            var radio = document.getElementById("staza-" + this.getAttribute("data-staza"));
            if (radio) {
                radio.checked = true;
                izracunajCenu();
            }
        });
    });
}


function dodajPrijavu(idStaze) {
    staze.forEach(function (staza) {
        if (staza.id === idStaze && slobodnoMesta(staza) > 0) {
            staza.prijavljeno++;
        }
    });

    prikaziStaze();
}


prikaziStaze();


//PRIJAVA

var majice = ["S", "M", "L", "XL"];

var dodaci = [
    { id: "prevoz", naziv: "Prevoz do trke", cena: 500 },
    { id: "foto", naziv: "Fotografisanje", cena: 800 }
];
var prijave = [];
var zauzetiBrojevi = [];


var reImePrezime = /^[A-ZČĆŽŠĐ][a-zčćžšđ]{1,20}(\s[A-ZČĆŽŠĐ][a-zčćžšđ]{1,20})?$/;
var reTelefon = /^06\d[\s-]?\d{3,4}[\s-]?\d{3}$/;
var reEmail = /^[\w]+[\.\_\-\w]*@[\w]+(\.[\w]+)+$/;

var poljaZaProveru = [
    { id: "ime", regex: reImePrezime, poruka: "Unos za ime mora imati između 2 i 20 karaktera." },
    { id: "prezime", regex: reImePrezime, poruka: "Unos za prezime mora imati između 2 i 20 karaktera." },
    { id: "telefon", regex: reTelefon, poruka: "Unesi broj u formatu 061 234(5) 678." },
    { id: "email", regex: reEmail, poruka: "Unesi ispravnu e-mail adresu (npr. ime@primer.com)." }
];

var forma = document.getElementById("forma-prijava");

//IspisGresaka
function prikaziGresku(id, poruka) {
    document.getElementById("greska-" + id).textContent = poruka;
    var polje = document.getElementById(id);
    if (polje) {
        polje.classList.add("nevalidno");
    }
}

function ocistiGresku(id) {
    document.getElementById("greska-" + id).textContent = "";
    var polje = document.getElementById(id);
    if (polje) {
        polje.classList.remove("nevalidno");
    }
}

//Validacija
function validirajTekst(id, regex, poruka) {
    try {
        if (!regex.test(document.getElementById(id).value)) {
            throw poruka;
        }
        ocistiGresku(id);
        return true;
    } catch (err) {
        prikaziGresku(id, err);
        return false;
    }
}

function validirajStazu() {
    try {
        if (izabranaStaza() === "") {
            throw "Izaberi stazu.";
        }
        ocistiGresku("staza");
        return true;
    } catch (err) {
        prikaziGresku("staza", err);
        return false;
    }
}

function validirajMajicu() {
    try {
        if (document.getElementById("majica").selectedIndex === 0) {
            throw "Izaberi veličinu majice.";
        }
        ocistiGresku("majica");
        return true;
    } catch (err) {
        prikaziGresku("majica", err);
        return false;
    }
}

function validirajPravila() {
    try {
        if (!document.getElementById("pravila").checked) {
            throw "Moraš prihvatiti pravila trke.";
        }
        ocistiGresku("pravila");
        return true;
    } catch (err) {
        prikaziGresku("pravila", err);
        return false;
    }
}

//Dodaci
function izabranaStaza() {
    var radio = document.getElementsByName("staza");
    for (var i = 0; i < radio.length; i++) {
        if (radio[i].checked) {
            return radio[i].value;
        }
    }
    return "";
}

function nadjiStazu(id) {
    for (var i = 0; i < staze.length; i++) {
        if (staze[i].id === id) {
            return staze[i];
        }
    }
    return null;
}

function izabraniDodaci() {
    var izabrani = [];
    dodaci.forEach(function (dodatak) {
        if (document.getElementById("dodatak-" + dodatak.id).checked) {
            izabrani.push(dodatak.naziv);
        }
    });
    return izabrani;
}

function noviStartniBroj() {
    var broj;
    do {
        broj = Math.floor(Math.random() * 900) + 100;
    } while (zauzetiBrojevi.indexOf(broj) !== -1);
    zauzetiBrojevi.push(broj);
    return broj;
}

//DinamickoGenerisanje

function prikaziMajice() {
    var html = '<option value="0">Izaberi veličinu</option>';
    for (var i = 0; i < majice.length; i++) {
        html += '<option value="' + majice[i] + '">' + majice[i] + '</option>';
    }
    document.getElementById("majica").innerHTML = html;
}

function prikaziDodatke() {
    var html = "";
    dodaci.forEach(function (dodatak) {
        html += '<div class="forma-opcija">';
        html += '<input type="checkbox" id="dodatak-' + dodatak.id + '" value="' + dodatak.id + '">';
        html += '<label for="dodatak-' + dodatak.id + '">' + dodatak.naziv + ' (+' + dodatak.cena + ' RSD)</label>';
        html += '</div>';
    });
    document.getElementById("lista-dodataka").innerHTML = html;
}

function prikaziRadioStaze() {
    var izabrana = izabranaStaza();
    var html = "";

    staze.forEach(function (staza) {
        var puno = slobodnoMesta(staza) === 0;

        html += '<div class="forma-opcija">';
        html += '<input type="radio" name="staza" id="staza-' + staza.id + '" value="' + staza.id + '"';
        if (puno) {
            html += ' disabled';
        }
        if (izabrana === staza.id && !puno) {
            html += ' checked';
        }
        html += '>';
        html += '<label for="staza-' + staza.id + '">' + staza.naziv + ' (' + staza.cena + ' RSD)';
        if (puno) {
            html += ' - popunjeno';
        }
        html += '</label>';
        html += '</div>';
    });

    document.getElementById("radio-staze").innerHTML = html;
}

//Racunanje cene
function izracunajCenu() {
    var ukupno = 0;
    var staza = nadjiStazu(izabranaStaza());

    if (staza) {
        ukupno += staza.cena;
    }

    dodaci.forEach(function (dodatak) {
        if (document.getElementById("dodatak-" + dodatak.id).checked) {
            ukupno += dodatak.cena;
        }
    });

    document.getElementById("cena-prikaz").textContent = ukupno + " RSD";
    return ukupno;
}

//Lista poslednjih prijava

function prikaziPrijave() {
    var lista = document.getElementById("lista-prijava");
    lista.innerHTML = "";

    var poslednje = prijave.slice(Math.max(0, prijave.length - 5));

    document.getElementById("prazna-lista").style.display = poslednje.length === 0 ? "block" : "none";

    poslednje.forEach(function (prijava) {
        var stavka = document.createElement("li");
        stavka.className = "prijava-stavka";

        var ime = document.createTextNode(prijava.ime + " " + prijava.prezime);
        var detalji = document.createElement("span");
        detalji.textContent = prijava.staza + " | startni broj " + prijava.broj;

        stavka.appendChild(ime);
        stavka.appendChild(detalji);
        lista.insertBefore(stavka, lista.firstChild);
    });
}


function prikaziUspeh(prijava) {
    var rezultat = document.getElementById("rezultat-prijave");
    var dodaciTekst = prijava.dodaci.length > 0 ? prijava.dodaci.join(", ") : "bez dodataka";

    rezultat.className = "rezultat-prijave uspeh";
    rezultat.innerHTML = "<h3>Prijava je uspešna</h3>" +
        "<p>Takmičar: <strong>" + prijava.ime + " " + prijava.prezime + "</strong></p>" +
        "<p>Staza: " + prijava.staza + "</p>" +
        "<p>Majica: " + prijava.majica + " | Dodaci: " + dodaciTekst + "</p>" +
        "<p>Startni broj: <strong>" + prijava.broj + "</strong></p>" +
        "<p>Za uplatu: <strong>" + prijava.cena + " RSD</strong></p>";

}

//Slanje prijave
function posaljiPrijavu() {
    var rezultat = document.getElementById("rezultat-prijave");
    var dugme = document.getElementById("dugme-slanje");

    var prijava = {
        ime: document.getElementById("ime").value,
        prezime: document.getElementById("prezime").value,
        idStaze: izabranaStaza(),
        staza: nadjiStazu(izabranaStaza()).naziv,
        majica: document.getElementById("majica").value,
        dodaci: izabraniDodaci(),
        cena: izracunajCenu(),
        broj: 0
    };

    dugme.disabled = true;
    rezultat.className = "rezultat-prijave";
    rezultat.textContent = "Obrađujem prijavu...";

    setTimeout(function () {
        prijava.broj = noviStartniBroj();
        prijave.push(prijava);
        dodajPrijavu(prijava.idStaze);

        forma.reset();
        izracunajCenu();
        prikaziRadioStaze();
        prikaziPrijave();
        prikaziUspeh(prijava);
        dugme.disabled = false;
    }, 1000);
}


// Provera  polja kad se iz njega izadje
poljaZaProveru.forEach(function (polje) {
    document.getElementById(polje.id).addEventListener("blur", function () {
        validirajTekst(polje.id, polje.regex, polje.poruka);
    });
});


forma.addEventListener("change", izracunajCenu);


forma.addEventListener("submit", function (e) {
    e.preventDefault();

    var ispravno = true;

    poljaZaProveru.forEach(function (polje) {
        if (!validirajTekst(polje.id, polje.regex, polje.poruka)) {
            ispravno = false;
        }
    });
    if (!validirajStazu()) {
        ispravno = false;
    }
    if (!validirajMajicu()) {
        ispravno = false;
    }
    if (!validirajPravila()) {
        ispravno = false;
    }

    var rezultat = document.getElementById("rezultat-prijave");

    if (!ispravno) {
        rezultat.className = "rezultat-prijave rezultat-greska";
        rezultat.textContent = "Popravi označena polja i pokušaj ponovo.";
        return;
    }

    posaljiPrijavu();
});


prikaziMajice();
prikaziDodatke();
prikaziRadioStaze();
prikaziPrijave();
izracunajCenu();
