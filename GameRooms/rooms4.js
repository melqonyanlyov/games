const letters = document.querySelectorAll(".game .letter");
const banner = document.querySelector(".game .display .banner4");
const coin = document.querySelector(".game .coin .block");
const next = document.querySelector(".game .next4");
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
    if(banner.innerHTML == "Ա") {
        banner.innerHTML += letters[1].innerHTML;
        letters[1].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
 
letters[2].onclick = () => {
    if(banner.innerHTML == "ԱՐ") {
        banner.innerHTML += letters[2].innerHTML;
        letters[2].style.display = "none";
        person.style.display = "block"
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[3].onclick = () => {
    if(banner.innerHTML == "ԱՐՔ") {
        banner.innerHTML += letters[3].innerHTML;
        letters[3].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[4].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱ") {
        banner.innerHTML += letters[4].innerHTML;
        letters[4].style.display = "none";
        person.style.right = "0";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[5].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅ") {
        banner.innerHTML += letters[5].innerHTML;
        letters[5].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[6].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅԱ") {
        banner.innerHTML += letters[6].innerHTML;
        letters[6].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[7].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅԱԽ") {
        banner.innerHTML += letters[7].innerHTML;
        letters[7].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[8].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅԱԽՆ") {
        banner.innerHTML += letters[8].innerHTML;
        letters[8].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[9].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅԱԽՆՁ") {
        banner.innerHTML += letters[9].innerHTML;
        letters[9].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[10].onclick = () => {
    if(banner.innerHTML == "ԱՐՔԱՅԱԽՆՁՈ") {
        banner.innerHTML += letters[10].innerHTML;
        letters[10].style.display = "none";
        next.style.left = `50%`;
        coin.innerHTML++;
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

person.onclick = () => {
    if(banner.innerHTML == "ԱՐՔ") {
        letters[3].style.display = "block";
    } else if(banner.innerHTML == "ԱՐՔԱՅ") {
        letters[5].style.display = "block";
    } else if(banner.innerHTML == "ԱՐՔԱՅԱԽՆՁՈ") {
        letters[10].style.display = "block";
        person.style.display = "none";
    }
}