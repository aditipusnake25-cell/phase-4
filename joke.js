let par=document.getElementById("par");
let but = document.getElementById("but");
but.addEventListener("click" , textShow)

async function textShow() {
    try{
    par.innerText="Generating..."

    let res = await fetch("https://official-joke-api.appspot.com/random_joke")
    let data =  await res.json()

    par.innerText=data.setup+"🤣 "+data.punchline}
    catch(error) {
   p.innerText = "Server error";
   console.error(error);
}
    
}