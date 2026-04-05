homeScore = document.getElementById("home-score");
guestScore = document.getElementById("guest-score");
let Hresult = 0
let Gresult = 0

function Homeadd1(){
    Hresult +=1
    homeScore.innerText = Hresult;
}


function Homeadd3(){
    Hresult +=3
    homeScore.innerText =Hresult;
}


function Homeadd5(){
    Hresult +=5
    homeScore.innerText =Hresult;
}

function Guestadd1(){
    Gresult +=1
    guestScore.innerText = Gresult;
    
}

function Guestadd3(){
    Gresult +=3
    guestScore.innerText = Gresult;
    
}

function Guestadd5(){
    Gresult +=5
    guestScore.innerText = Gresult;
    
}

function newGame(){
    Hresult = 0
    Gresult = 0
    guestScore.innerText = 0;
    homeScore.innerText = 0;
}
// Homeadd1();