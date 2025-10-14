let bildNr = 0;

let frageNr = 0;
let div2 = document.getElementById("Ende");
let span1 = document.getElementById("span1");
let span2 = document.getElementById("span2");
let grat = document.getElementById("grat");

let richtige = 0;

let div1 = document.getElementById("Start");

let spielStart = document.getElementById("spielStart");

let nameAndern = document.getElementById("nameAndern");

let bumbelot = document.getElementById("bumbelot");

let fragen = document.getElementById("fragen");

let frage = document.getElementById("frage");

let A = document.getElementById("A");
let B = document.getElementById("B");
let C = document.getElementById("C");
let D = document.getElementById("D");
let neustart = document.getElementById("neustart");


let fragenKatalog = [
    {
        fragge: "Was ist Dünnschissbumbis Lieblingsessen?",
        antworten: ["Nichts", "Dünnschiss", "Bananen", "Bambus"],
        richtig: 1
    }, 
    {
        fragge: "Wer ist Handwerksbumbis bestester Freund?",
        antworten: ["Christian", "Dünnschissbumbi", "Philipp", "Bürobumbi"],
        richtig: 0
    },
    {
        fragge: "Was hasst Dünnschissbumbi am aller meisten?",
        antworten: ["Gemüse", "Bambus", "Klopapier", "Fotographen"],
        richtig: 3
    },
    {
        fragge: "Wie heißt Handwerksbumbis Onkel?",
        antworten: ["Onkel Christian", "Onkel Wolfgang", "Onkel Bumbert", "Onkel Florian"],
        richtig: 2
    },
    {
        fragge: "Wie hoch ist Handwerksbumbis Stundenlohn?",
        antworten: ["1 Cents", "7 Cents", "50 Cents", "1 Euro"],
        richtig: 1
    },
    {
        fragge: "Wie genießt Dünnschissbumbi sein Lieblingsessen am liebsten?",
        antworten: ["Ihm egal", "Körpertemperatur", "WTF?!?", "Brühwarm"],
        richtig: 3
    },
    {
        fragge: "Wessen größter Fan ist Handwerksbumbi?",
        antworten: ["Christian", "Dünnschissbumbi", "Philipp", "Bürobumbi"],
        richtig: 2
    },
    {
        fragge: "Wer ist der Bossbumbi von Hoodybumbi?",
        antworten: ["Handwerksbumbi", "Christian", "Dünnschissbumbi", "Bürobumbi"],
        richtig: 1
    }
    
];

function Vorname() {
    let preName = prompt("Bitte Vornamen eingeben: ");
    let corPreName = preName.slice(0,1).toUpperCase() + preName.slice(1,preName.length).toLowerCase();
    return corPreName
}   

function Nachname() {
    let surName = prompt("Bitte Nachnamen eingeben: ");
    let corSurName = surName.slice(0,1).toUpperCase() + surName.slice(1,surName.length).toLowerCase();
    return corSurName
}   

function GanzerNamer() {
    let name = Vorname() + " " + Nachname();
    return name
}

let namo ;

function nameAnpassen() {
    let FeldName = document.getElementById("Spielername");
    namo = GanzerNamer();
    FeldName.textContent = "Spielername: " + namo;
}

nameAnpassen();

window.onload = function() {
    halloSagen();
}



function bildwechsel(){
    let bilder = ["Bumbi2.jpeg","Bumbi1.jpeg","Bumbi3.jpeg","Bumbi4.jpeg","Bumbi5.jpeg","Bumbi6.jpeg","Bumbi7.jpeg","Bumbi8.jpeg",];
    let a = bilder.length
    document.getElementById("bild1").src = bilder[bildNr%a];
    bildNr = bildNr + 1 ;
}

function quizStart(){
    bildwechsel();
    
    Start.style.display ="none";
    bumbelot.style.display="none";
    fragen.style.display="block";
    antwortGeben();

}

function antwortGeben(){
    
    frage.textContent = fragenKatalog[frageNr].fragge;
    A.textContent = fragenKatalog[frageNr].antworten[0];
    B.textContent = fragenKatalog[frageNr].antworten[1];
    C.textContent = fragenKatalog[frageNr].antworten[2];
    D.textContent = fragenKatalog[frageNr].antworten[3];
}


function nachsteFrageA(){
    if(fragenKatalog[frageNr].richtig == 0){
        richtige = richtige +1;
    }
    frageNr = frageNr + 1;
    if(frageNr<fragenKatalog.length){
        antwortGeben();
        bildwechsel();
    } else {
        fragen.style.display="none";
        bildwechsel();
        ergebnis();
    }
}

function nachsteFrageB(){
    if(fragenKatalog[frageNr].richtig == 1){
        richtige = richtige +1;
    }
    frageNr = (frageNr + 1);
    if(frageNr<fragenKatalog.length){
        antwortGeben();
        bildwechsel();
    } else {
        fragen.style.display="none";
        bildwechsel();
        ergebnis();
    }
}

function nachsteFrageC(){
    if(fragenKatalog[frageNr].richtig == 2){
        richtige = richtige +1;
    }
    frageNr = (frageNr + 1);
    if(frageNr<fragenKatalog.length){
        antwortGeben();
        bildwechsel();
    } else {
        fragen.style.display="none";
        bildwechsel();
        ergebnis();
    }

}

function nachsteFrageD(){
    if(fragenKatalog[frageNr].richtig == 3){
        richtige = richtige +1;
    }
    frageNr = (frageNr + 1);
    if(frageNr<fragenKatalog.length){
        antwortGeben();
        bildwechsel();
    } else {
        fragen.style.display="none";
        bildwechsel();
        ergebnis();
    }
}



function ergebnis(){
    div2.style.display = "block";
    span1.textContent = richtige;
    span2.textContent = fragenKatalog.length;
    if(richtige==fragenKatalog.length){
        document.getElementById("bild1").style.display = "none";
        document.getElementById("vid").style.display = "block";
        grat.textContent = `Herzlichen Glückwunsch!!! Du bist ein richtiger Bumbifan und hast den geheimen Preis gewonnen!
        Ich werde mich bei dir melden :) ! `;
        emailjs.init("RFnyMN_vqkasdxkn_");
        emailjs.send("service_79rhlff", "template_3e1pnsg", {
            from_name : `${namo}`,
            from_email : "quakooquakstar@gmail.com",
            to_email : "fabian.cryns@outlook.de",
            message : `Der Gewinner heißt: ${namo}`

        }
        );

    } else {
        document.getElementById("bild1").src = "BumbiVerloren.jpeg";
        grat.textContent = `Schade, dein Bumbiwissen hat noch Lücken. 
        Probiere es erneut, erreiche die volle Punktzahl und gewinne den geheimen Preis!`;
        neustart.style.display = "block";
        
    }

}

function restart(){
    frageNr = 0;
    bildNr = 0;
    richtige = 0;
    document.getElementById("bild1").src = "Bumbi.jpeg";
    div2.style.display ="none";
    div1.style.display = "block";
    neustart.style.display = "none";
    
}

nameAndern.addEventListener("click",nameAnpassen);

spielStart.addEventListener("click", quizStart);
A.addEventListener("click",nachsteFrageA);
B.addEventListener("click",nachsteFrageB);
C.addEventListener("click",nachsteFrageC);
D.addEventListener("click",nachsteFrageD);
neustart.addEventListener("click",restart);