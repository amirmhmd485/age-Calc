// code
const inputDate = document.getElementById("inputDate");
const btn = document.querySelector("button");
const Age = document.getElementById("Age");


function AgeCalculator(e){
    if(inputDate.value != ""){
        const birthDate = new Date(inputDate.value);
        let currentDate = new Date();
        let age  = currentDate - birthDate;
        age = Math.floor(age / (1000 * 60 * 60 * 24 * 365.25));
        Age.innerHTML = age;
        inputDate.value = "";
    }
    else{
        e.preventDefault();
    }
}
btn.addEventListener("click" , AgeCalculator);