const numeroSecreto = Math.floor(Math.ramdom()*100) + 1;
console.log("Adivina el numero")
function preguntar(){
    rl.question("ingresa tu numero",(respuesta)=>)
        
}
const intento = parseInt(respuesta);
if (isNaN(intento)){
    console.log("ingresa un numero valido")
    preguntar();
    return;
}
 if(intento === numeroSecreto){
    console.log("Adivinaste el numero");
    rl.close();

 } else{
    const diferencia = Math.abs(intento - numeroSecreto);
    if(diferencia <= 5 ){
        console.log("casi, muy caliente");
    } else if (diferencia <= 15){
        console.log("caliente");
    } else if (diferencia <= 30){
        console.log("Frio")
    }else{
        console.log("MUY FRIO");
    } 
    preguntar();
 }
