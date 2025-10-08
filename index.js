//Assignment Programming Hero
//Problem:01;

function totalFine(fare) {
    if (typeof fare !== `number` || fare === null || fare === "" || fare <= 0) {
        return `invalid`
    }
    else {
        const fine = fare + (fare * 0.20) + 30;
        return fine;
    }
}
const Fine = totalFine(200);
console.log(Fine);


//Problem:02;
function onlyCharacter(str) {
    if (typeof str === `string`) {
        var trimed = str.trim("");
        trimed = trimed.toUpperCase();
        trimed = trimed.replaceAll(" ", "");
        return trimed;
    }
    else {
        return `Invalid`
    }


}
const formated = onlyCharacter(`h e llo wor  ld`);
console.log(formated);


//Problem:03;

var player1 = { name: `Brazil`, foul: 4, cardY: 1, cardR: 0 };
var player2 = { name: `Argentina`, foul: 4, cardY: 1, cardR: 0 };

function bestTeam(player1, player2) {
    if (typeof player1 === `object` && typeof player2 === `object`) {
        if (player1[`name`].toLowerCase() === `brazil`) {
            var Team1 = player1[`foul`] + player1[`cardY`] + player1[`cardR`];
            //console.log(Team1);           
        }
        if (player2[`name`].toLowerCase() === `argentina`) {
            var Team2 = player2[`foul`] + player2[`cardY`] + player2[`cardR`];
            //console.log(Team2);           
        }
        if (Team1 < Team2) {
            return player1[`name`];
        }
        if (Team2 < Team1) {
            return player2[`name`];
        }
        if (Team1 === Team2) {
            return `Tie`
        }
    }
    else {
        return `Invalid`;
    }
}
const team = bestTeam(2, 3);
console.log(team);

//Problem:04;

function isSame(arr1,arr2){
    if(Array.isArray(arr1,arr2)){
    for(let i=0; i<arr1.length;i++){
        if(arr1[i] !== arr2[i]){
            return false;
        }
    }
    return true;
    }
    else{
        return `Invalid`;
    }
}
var arr1=[1,2,3,4,5];
var arr2=[1,2,3,4,5];
var same = isSame(arr1,arr2);
console.log(same);


//console.log(x);

//Problem-05;

function resultReport(arr1){
    if(Array.isArray(arr1) === true){
        let arrpass=[];
        let arrfail=[];
        let count = 0;
        let size = arr1.length;
        for(let x of arr1){
            count = count + x;
            if(30>x){
                arrpass.push(x);
            }
            if(30<x){
                arrfail.push(x);
            }
        }
        var pass_lngth = arrpass.length;
        var fail_lngth = arrfail.length;

        //console.log(pass_lngth);
        //console.log(fail_lngth);

        let avg = count / size;
        avg = Math.round(avg);
        //console.log(avg);

        const status ={
            finalScore: avg,
            pass: pass_lngth,
            fail: fail_lngth,
        };
        return status;        
    }
    else{
        return `Ivalid`
    }
}
var arr1 = [10,20,30,40,60,90];
var result = resultReport(arr1);
console.log(result);