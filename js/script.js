// element gula kawar jonee 
let input=document.getElementById("input")
let button=document.getElementById("button")
let title=document.getElementById("title")
 

// addEventListener add korcii 
input.addEventListener('keyup',()=>{
    if(input.value=="Delete"){
       button.removeAttribute('disabled')
    }
    else{
        button.setAttribute('disabled',true)
    }
})
// button a click korle title gaybe 
button.addEventListener('click',()=>{
    title.style.display='none'
    input.value=""
})

// end 

// title update part 
let updatitle=document.getElementById("updatitle")
let addbutton=document.getElementById("addbutton")
let updateinput=document.getElementById("updateinput")
let  upadetebox=document.getElementById("upadetebox")
addbutton.addEventListener('click',()=>{
   let updateinputvalue=updateinput.value;
   if(updateinputvalue==""){
    alert("add your name")
    return
   }
   let newitem=document.createElement('h2')
   newitem.style.backgroundColor='red'
   newitem.style.padding='5px'
   newitem.style.color='green'
   newitem.innerText=updateinputvalue;
  
upadetebox.appendChild(newitem)
updateinput.value="";

//    updatitle.innerText=updateinput.value;

})
// end 
// Number Guessing-Game js 

let startfristinput=document.getElementById("fristinput")
let fristbutton=document.getElementById("fristbutton")
let missingmsg=document.getElementById("missingmsg")
let cardone=document.getElementById("cardone")
fristbutton.addEventListener('click',()=>{
    if(startfristinput.value==""){
        missingmsg.removeAttribute('hidden')

    }
    else{
cardone.style.display='none'
       cardtwo.style.display='block' 
       Playername.innerText=`${startfristinput.value} Enter your number`
    }
})

// cartwo
let cardtwo=document.getElementById('cardtwo')
let Playername=document.getElementById("Playername")
let fristnumber=document.getElementById("fristnumber")
let numbermsg=document.getElementById("numbermsg")
let Playbutton=document.getElementById("Playbutton");

Playbutton.addEventListener('click',()=>{
    if(fristnumber.value==""){
        numbermsg.removeAttribute('hidden')
    }
    else{
        cardtwo.style.display='none'
        cardthree.style.display='block'
    }
})
// three card js 
let cardthree=document.getElementById("cardthree")
let thireeinput=document.getElementById("thireeinput");
let threebutton=document.getElementById("threebutton")
let threemissingmsg=document.getElementById("threemissingmsg")

// addEent 
threebutton.addEventListener('click',()=>{
    if(thireeinput.value==""){
        threemissingmsg.removeAttribute('hidden')
    }
    else{
        cardthree.style.display='none'
        cardfour.style.display='block'
        fourPlayername.innerText=`${thireeinput.value} Gess number`
    }
})




// four
let cardfour=document.getElementById("cardfour")
let fourPlayername=document.getElementById("fourPlayername")
let guessnumber=document.getElementById("guessnumber")
let guessbutton=document.getElementById("guessbutton")
let gusessnumbermsg=document.getElementById("gusessnumbermsg")

// addevent 
guessbutton.addEventListener('click',()=>{
    if(guessnumber.value==""){
gusessnumbermsg.removeAttribute('hidden')
    }
 
    else if( fristnumber.value==guessnumber.value){

  winnermsg.innerText=`${thireeinput.value} is winniner`
         winnermsg.style.backgroundColor='green'
         winnermsg.style.padding='10px'
          winnermsg.style.borderRadius='10px'
          cardfive.style.display='block'
           cardfour.style.display='none'

    }
    else{
        cardfour.style.display='none'
        cardfive.style.display='block'
        winnermsg.innerText=`${fristinput.value} is winniner`
         winnermsg.style.backgroundColor='green'
         winnermsg.style.padding='10px'
         winnermsg.style.borderRadius='10px'
       
    }
})

 let winnermsg=document.getElementById("winnermsg")
 let cardfive =document.getElementById("cardfive")
// fristinput player name
// thireeinput player name

// 
// 


