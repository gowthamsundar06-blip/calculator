let input = document.querySelector("input")
 function add (a){
    input.value+=a
 }

 function clr(){
   input.value="0"
 }

 function del(){
   input.value= input.value.slice(0,input.value.length-1)
 }

 function total(){
   input.value= eval(input.value)
 }