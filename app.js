const lamp = document.getElementById('lamp');
const btnlampOn = document.getElementById('lampOn');
const btnlampOff = document.getElementById('lampOff');

function ligarLampada (){
    lamp.src='./img/lampadaacessa.png';
}

function desligarLampada(){
    lamp.src='./img/lampadaapagada.png';
}

btnlampOn.addEventListener('click', ligarLampada);
btnlampOff.addEventListener('click', desligarLampada);