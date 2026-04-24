// getting the html element
const decrementbtn=document.getElementById("decrementbtn");
const incrementbtn=document.getElementById("incrementbtn");
const resetbtn=document.getElementById("resetbtn");
const value =document.getElementById("value");

// for decrement button
decrementbtn.addEventListener("click",()=>{
    const valuee=Number(value.innerText);
    if (valuee >0){
        value.innerText=valuee-1;

    }
    else{
        alert("nagative values are not allowed");

    }
});

// for increment button click
incrementbtn.addEventListener("click",() =>{
    const  valuee=Number(value.innerText);
    if(valuee>=10){
        alert("10+ values are not allowed");

    }else{
        value.innerText= valuee+1;
    }
});
resetbtn.addEventListener("click",()=>{
    value.innerText=0;

});
