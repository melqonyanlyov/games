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
    if(banner.innerHTML == "Խ") {
        banner.innerHTML += letters[1].innerHTML;
        letters[1].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
     
letters[2].onclick = () => {
    if(banner.innerHTML == "ԽՆ") {
        banner.innerHTML += letters[2].innerHTML;
        letters[2].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
     
letters[3].onclick = () => {
    if(banner.innerHTML == "ԽՆՁ"){
        banner.innerHTML += letters[3].innerHTML;
        letters[3].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
     
letters[4].onclick = () => {
    if(banner.innerHTML == "ԽՆՁՈ") {
        banner.innerHTML += letters[4].innerHTML;
        letters[4].style.display = "none";
        coin.innerHTML++;
        next.style.left = `50%`
        soundWord();
    } else {
        soundWordfalse();
    }
}
     