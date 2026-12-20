let frag = document.querySelector('.frag-amount')
let click_strength = document.querySelector('.upgrade')
let click_strength1 = document.querySelector('.upgrade1')
let auto_strength = document.querySelector('.upgrade2')
let auto_strength1 = document.querySelector('.upgrade3')

let click_value = 1;
let auto_value = 0;

let owned = 0;
let owned1 = 0;
let owned2 = 0;
let owned3 = 0;

let buffbuttons = document.querySelectorAll('.buff')
let upgbtn = buffbuttons[0]
let upgbtn1 = buffbuttons[1]
let upgbtn2 = buffbuttons[2]
let upgbtn3 = buffbuttons[3]

let cost = 100
let cost1 = 500
let cost2 = 1000
let cost3 = 5000


function buttons() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (upgbtn) upgbtn.disabled = currentFrags < cost;
    if (upgbtn1) upgbtn1.disabled = currentFrags < cost1;
    if (upgbtn2) upgbtn2.disabled = currentFrags < cost2;
    if (upgbtn3) upgbtn3.disabled = currentFrags < cost3;
}


function incrementFrag() {
    frag.innerHTML = parseFloat(frag.innerHTML) + click_value
    buttons();
}

function upgradeClick() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost) {
        frag.innerHTML = currentFrags - cost;
        click_value += 1;
        owned += 1;
        click_strength.innerHTML = owned;
        buttons();
    }
}
function upgradeClick1() {
    let currentFrags = parseFloat(frag.innerHTML);
    
    if (currentFrags >= cost1) {
        frag.innerHTML = currentFrags - cost1;
        click_value += 10;
        owned1 += 1;
        click_strength1.innerHTML = owned1;
        buttons();
    }
}

function upgradeAuto() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost2) {
        frag.innerHTML = currentFrags - cost2;
        auto_value += 1;
        owned2 += 1;    
        auto_strength.innerHTML = owned2;
        buttons();
    }
}
function upgradeAuto1() {
    let currentFrags = parseFloat(frag.innerHTML);
    
    if (currentFrags >= cost3) {
        frag.innerHTML = currentFrags - cost3;
        auto_value += 10;
        owned3 += 1;
        auto_strength.innerHTML = owned3;
        buttons();
    }
}
setInterval(function() {
    if (auto_value > 0) {
        frag.innerHTML = parseFloat(frag.innerHTML) + auto_value;
        buttons();
    }
}, 250);

buttons();