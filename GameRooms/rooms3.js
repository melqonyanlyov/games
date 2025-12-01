const letters = document.querySelectorAll(".game .letter");
const banner = document.querySelector(".game .display .banner");
const coin = document.querySelector(".game .coin .block");
const next = document.querySelector(".game .next3");

const person = document.querySelector(".game .person");


const soundTrue = new Audio(`../music/clickWord.mp3`);
let soundWord = () => {
    soundTrue.play();
    soundTrue.currentTime = 0;
}

const soundFalse = new Audio(`../music/clickWordfalse.mp3`);
let soundWordfalse = () => {
    soundFalse.play();
    soundFalse.currentTime = 0;
}

letters[0].onclick = () => {    
    if(banner.innerHTML == "") {
        banner.innerHTML += letters[0].innerHTML;
        letters[0].style.display = "none";
        soundWord();
    }
}
     
letters[1].onclick = () => {
    if(banner.innerHTML == "Բ") {
        banner.innerHTML += letters[1].innerHTML;
        letters[1].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
 
letters[2].onclick = () => {
    if(banner.innerHTML == "ԲԱ") {
        banner.innerHTML += letters[2].innerHTML;
        letters[2].style.display = "none";
        person.style.display = "block"
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[3].onclick = () => {
    if(banner.innerHTML == "ԲԱՆ") {
        banner.innerHTML += letters[3].innerHTML;
        letters[3].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[4].onclick = () => {
    if(banner.innerHTML == "ԲԱՆԱ") {
        banner.innerHTML += letters[4].innerHTML;
        letters[4].style.display = "none";
        letters[5].style.display = "none";
        letters[6].style.display = "none";
        coin.innerHTML++;
        next.style.left = `50%`
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[5].onclick = () => {
    soundWordfalse(); 
}
letters[6].onclick = () => {
    soundWordfalse(); 
}

person.onclick = () => {
    if(banner.innerHTML == "ԲԱՆ") {
        letters[3].style.display = "block";
    } else {
        letters[4].style.display = "block";
        person.style.display = "none"
    }
}