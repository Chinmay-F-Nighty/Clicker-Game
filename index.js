let frag = document.querySelector('.frag-amount')
let click_strength = document.querySelector('.upgrade')
let click_strength1 = document.querySelector('.upgrade1')

let click_value = 1;
let owned = 0;
let owned1 = 0;



function incrementFrag() {
    frag.innerHTML = parseFloat(frag.innerHTML) + click_value
}

function upgradeClick() {
    click_value += 1;
    owned += 1;
    click_strength.innerHTML = owned;
}
function upgradeClick1() {
    click_value += 10;
    owned1 += 1;
    click_strength1.innerHTML = owned1;
}