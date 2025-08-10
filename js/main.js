/* ===== In The Name of God ===== */


// Function to show the submenu
function showSubmenu(event) {
    const submenu = event.target.querySelector('.submenu');
    if (submenu) {
        submenu.style.display = 'block';
    }
}

// Function to hide the submenu
function hideSubmenu(event) {
    const submenu = event.target.querySelector('.submenu');
    if (submenu) {
        submenu.style.display = 'none';
    }
}


const menus = document.querySelectorAll('.services-link');
menus.forEach(menu => {
    menu.addEventListener('mouseover', showSubmenu);
    menu.addEventListener('mouseout', hideSubmenu);
});



// window.addEventListener("scroll", function(){
//     if ((window.innerHeight + window.scrollY) >= chooseUs.offsetHeight){
//         happyCustomersNumberFunc();
//         yearsOfExperienceNumberFunc();
//         satisfactionNumberFunc();
//     };
// })

function counterFunc(){
    const chooseUs = document.getElementById('chooseUs');
    let hasExecuted = false;
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasExecuted){
                happyCustomersNumberFunc();
                yearsOfExperienceNumberFunc();
                satisfactionNumberFunc();
                hasExecuted = true;
                observer.unobserve(chooseUs);
            }
        })
    }, {threshold: 1.0});

    observer.observe(chooseUs);
}
counterFunc();

function happyCustomersNumberFunc(){
    var happyCustomersNumber = document.getElementById('happyCustomers-number');
    let addnm = setInterval(addanumber, 2100)
    let number = 0;
    happyCustomersNumber.innerHTML = 0;
    function addanumber() {
        number++;
        happyCustomersNumber.innerHTML = number;
        if (number == 3) {
            clearInterval(addnm);
        }
    }
}

function yearsOfExperienceNumberFunc(){
    var yearsOfExperienceNumber = document.getElementById('yearsOfExperience-number');
    let addnm = setInterval(addanumber, 900)
    let number = 0;
    yearsOfExperienceNumber.innerHTML = 0;
    function addanumber() {
        number++;
        yearsOfExperienceNumber.innerHTML = number;
        if (number == 7) {
            clearInterval(addnm);
        }
    }
}

function satisfactionNumberFunc(){
    var satisfactionNumber = document.getElementById('satisfaction-number');
    let addnm = setInterval(addanumber, 50)
    let number = 0;
    satisfactionNumber.innerHTML = 0;
    function addanumber() {
        number++;
        satisfactionNumber.innerHTML = number;
        if (number == 100) {
            clearInterval(addnm);
        }
    }
}



function animateSequence() {
    var a = document.getElementsByClassName('sequence');
    for (var i = 0; i < a.length; i++) {
        var $this = a[i];
        var letter = $this.innerHTML;
        letter = letter.trim();
        var str = '';
        var delay = 100;
        for (l = 0; l < letter.length; l++) {
            if (letter[l] != ' ') {
                str += '<span style="animation-delay:' + delay + 'ms; -moz-animation-delay:' + delay + 'ms; -webkit-animation-delay:' + delay + 'ms; ">' + letter[l] + '</span>';
                delay += 150;
            } else
                str += letter[l];
        }
        $this.innerHTML = str;
    }
}

function animateRandom() {
    var a = document.getElementsByClassName('random');
    for (var i = 0; i < a.length; i++) {
        var $this = a[i];
        var letter = $this.innerHTML;
        letter = letter.trim();
        var delay = 70;
        var delayArray = new Array;
        var randLetter = new Array;
        for (j = 0; j < letter.length; j++) {
            while (1) {
                var random = getRandomInt(0, (letter.length - 1));
                if (delayArray.indexOf(random) == -1)
                    break;
            }
            delayArray[j] = random;
        }
        for (l = 0; l < delayArray.length; l++) {
            var str = '';
            var index = delayArray[l];
            if (letter[index] != ' ') {
                str = '<span style="animation-delay:' + delay + 'ms; -moz-animation-delay:' + delay + 'ms; -webkit-animation-delay:' + delay + 'ms; ">' + letter[index] + '</span>';
                randLetter[index] = str;
            } else
                randLetter[index] = letter[index];
            delay += 80;
        }
        randLetter = randLetter.join("");
        $this.innerHTML = randLetter;
    }
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}



function footerEfectFunc(){
    const footerEfect = document.getElementById('footer-madeBy');
    let hasExecuted = false;
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasExecuted){
                animateSequence()
                animateRandom()
                hasExecuted = true;
                observer.unobserve(footerEfect);
            }
        })
    }, {threshold: 1.0});

    observer.observe(footerEfect);
}
footerEfectFunc();






