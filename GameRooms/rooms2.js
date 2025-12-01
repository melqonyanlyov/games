const letters = document.querySelectorAll(".game .letter");
const banner = document.querySelector(".game .display .banner");
const coin = document.querySelector(".game .coin .block");
const next = document.querySelector(".game .next");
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

let fake = () => {
    for(let i = 2; i < 6; i++) {
        letters[i].style.display = "none";
    }
}
     
letters[2].onclick = () => {
    if(banner.innerHTML == "ԲԱ") {
        banner.innerHTML += letters[2].innerHTML;
        fake();
        coin.innerHTML++;
        next.style.left = `50%`
        soundWord(); 
    } else {
        soundWordfalse();
    }
}
 
letters[3].onclick = () => {
    soundWordfalse();
}

letters[4].onclick = () => {
    soundWordfalse();
}

letters[5].onclick = () => {
    soundWordfalse();
}