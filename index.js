let frag = document.querySelector('.frag-amount')
let click_strength = document.querySelector('.upgrade')
let click_strength1 = document.querySelector('.upgrade1')
let auto_strength = document.querySelector('.upgrade2')
let auto_strength1 = document.querySelector('.upgrade3')
let auto_strength2 = document.querySelector('.upgrade4')
let auto_strength3 = document.querySelector('.upgrade5')

let cost_value = document.querySelector(".cost")
let cost_value1 = document.querySelector('.cost1')
let cost_value2 = document.querySelector('.cost2')
let cost_value3 = document. querySelector('.cost3')
let cost_value4 = document.querySelector('.cost4')
let cost_value5 = document.querySelector('.cost5')

let click_value = 1;
let auto_value = 0;
let thirdhand_value = 0;
let thirdhand_multi = 1;
let agent_value = 0;
let agent_multi = 1;


let owned = 0;
let owned1 = 0;
let owned2 = 0;
let owned3 = 0;
let owned4 = 0;
let owned5 = 0;

let buffbuttons = document.querySelectorAll('.buff')
let upgbtn = buffbuttons[0]
let upgbtn1 = buffbuttons[1]
let upgbtn2 = buffbuttons[2]
let upgbtn3 = buffbuttons[3]
let upgbtn4 = buffbuttons[4]
let upgbtn5 = buffbuttons[5]

let cost = 100
let cost1 = 50
let cost2 = 1000
let cost3 = 5000      
let cost4 = 10000
let cost5 = 50000

let price = 1.1;


/* Perma Buttons */
let locked = false;
let locked1 = false;

let perm_buff = document.querySelectorAll('.permanentbuff')
let perm_buff1 = document.querySelectorAll('.permanentbuff1')

let buff1 = perm_buff[0]
let buff2 = perm_buff1[0]

let permcost = 10
let permcost1 = 10

function permbuttons() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (buff1) buff1.disabled = locked || currentFrags < permcost;
    if (buff2) buff2.disabled = locked1 || currentFrags < permcost1;
}
function permUpgrade1() {
    let currentFrags = parseFloat(frag.innerHTML);
    if (locked === false) {
        if (currentFrags >= permcost) {
            frag.innerHTML = currentFrags - permcost;
            thirdhand_multi *= 2;
            locked = true;
            permbuttons();
        }
    }
}
function permUpgrade2() {
    let currentFrags = parseFloat(frag.innerHTML);
    if (locked1 === false) {
        if (currentFrags >= permcost1) {
            frag.innerHTML = currentFrags - permcost1;
            agent_multi *= 1.5;
            locked1 = true;
            permbuttons();
        }
    }
}

/*Normal Buttons */


function buttons() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (upgbtn) upgbtn.disabled = currentFrags < cost;
    if (upgbtn1) upgbtn1.disabled = currentFrags < cost1;
    if (upgbtn2) upgbtn2.disabled = currentFrags < cost2;
    if (upgbtn3) upgbtn3.disabled = currentFrags < cost3;
    if (upgbtn4) upgbtn4.disabled= currentFrags < cost4;
    if (upgbtn5) upgbtn5.disabled = currentFrags < cost5;
    
    
}


function incrementFrag() {
    frag.innerHTML = parseFloat(frag.innerHTML) + click_value + (thirdhand_value * thirdhand_multi);
    buttons();
    permbuttons();
}

function upgradeClick() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost) {
        frag.innerHTML = currentFrags - cost;
        click_value += 1;
        owned += 1;
        click_strength.innerHTML = owned;
        cost *= price;
        cost_value.innerHTML = Math.round(parseFloat(cost_value.innerHTML) * price)
        buttons();
    }
}
function upgradeClick1() {
    let currentFrags = parseFloat(frag.innerHTML);
    
    if (currentFrags >= cost1) {
        frag.innerHTML = currentFrags - cost1;
        thirdhand_value += 10;    
        owned1 += 1;
        click_strength1.innerHTML = owned1;
        cost1 *= price;
        cost_value1.innerHTML = Math.round(parseFloat(cost_value1.innerHTML) * price)
        buttons();
    }
}

function upgradeAuto() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost2) {
        frag.innerHTML = currentFrags - cost2;
        agent_value += 5;
        owned2 += 1;    
        auto_strength.innerHTML = owned2;
        cost2 = Math.ceil(cost2 * price)
        cost_value2.innerHTML = cost2;
        buttons();
    }
}
function upgradeAuto1() {
    let currentFrags = parseFloat(frag.innerHTML);
    
    if (currentFrags >= cost3) {
        frag.innerHTML = currentFrags - cost3;
        auto_value += 10;
        owned3 += 1;
        auto_strength1.innerHTML = owned3;
        cost3 = Math.ceil(cost3 * price)
        cost_value3.innerHTML = cost3;
        buttons();
    }
}
function upgradeAuto2() {      
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost4) {
        frag.innerHTML = currentFrags - cost4;
        auto_value += 25;
        owned4 += 1;
        auto_strength2.innerHTML = owned4;
        cost4 = Math.ceil(cost4 * price)
        cost_value4.innerHTML = cost4;  
        buttons();
    }   
}
function upgradeAuto3() {
    let currentFrags = parseFloat(frag.innerHTML);

    if (currentFrags >= cost5) {
        frag.innerHTML = currentFrags - cost5;
        auto_value += 50;
        owned5 += 1;
        auto_strength3.innerHTML = owned5;
        cost5 = Math.ceil(cost5 * price)
        cost_value5.innerHTML = cost5;
        buttons();
    }
}
setInterval(function() {
    if (auto_value > 0 || agent_value > 0) {
        frag.innerHTML = parseFloat(frag.innerHTML) + auto_value + (agent_value * agent_multi);
        buttons();
        permbuttons();
    }
}, 250);

buttons();
permbuttons();