let date=document.querySelector("#date");
let desc=document.querySelector("#desc");
let price=document.querySelector("#price");
let add=document.querySelector("#adds");
let divadd=document.querySelector("#expensehead");
add.addEventListener("click",function(){
    let newPdate=document.createElement("p");
    let newPdesc=document.createElement("p");
    let newPprice=document.createElement("p");
    let newPactionbtn=document.createElement("p");
    if(date.value==""||date.value==undefined||desc.value==""||desc.value==undefined||price.value==""||price.value==undefined){
        alert("Can't added please fill all the requirment.");
    }else{
        let para=document.createElement("p");
        para.innerHTML=`<h2>${date.value}</h2> <h2> ${desc.value} </h2> <h2> ${price.value}</h2>  <button class="remove">Delete</button>`;
        divadd.append(para);
      date.value="";
      desc.value="";
      price.value="";}
})
divadd.addEventListener("click",(event)=>{
     if(event.target.nodeName=="BUTTON"){
       event.target.parentElement.remove();
        console.log("element has removed");
     }
})
