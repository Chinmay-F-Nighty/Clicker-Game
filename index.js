let frag = document.querySelector('.frag-amount')
let click_strength = document.querySelector('.upgrade')
let click_strength1 = document.querySelector('.upgrade1')

let click_value = 1;
let owned = 0;
let owned1 = 0;

let buffbuttons = document.querySelectorAll('.buff')
let upgbtn = buffbuttons[0]
let upgbtn1 = buffbuttons[1]

let cost = 100

function buttons() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (upgbtn) upgbtn.disabled = currentFrags < cost;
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
    click_value += 10;
    owned1 += 1;
    click_strength1.innerHTML = owned1;
}