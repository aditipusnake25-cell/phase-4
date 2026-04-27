let but = document.getElementById("but")

let p = document.getElementById("par")
let API_KEY = "8rAW5stuKUjjmwyOCQilVouBiDfRRoQQgOYzeOq4";

but.addEventListener("click", buttonClick);

async function buttonClick() {
    try{
    p.innerText="Generating..."
    let res = await fetch("https://api.api-ninjas.com/v2/randomquotes?categories=success", {
        headers:{
                "X-Api-Key": `${API_KEY}`
        }
    });
    
    let data = await res.json();

    p.innerText = data[0].quote + " — " + data[0].author;
}catch(error) {
   p.innerText = "Server error";
   console.error(error);
}
}


