let but = document.getElementById("but");
let inp = document.getElementById("inp");
let p = document.getElementById("para")


but.addEventListener("click" , textShow)

async function textShow() {
    try{
    p.innerText="Generating.."
    let res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=AIzaSyBAnKBOrPsYvafei7OKCnhzwwP9BReS-6U",{
        method:"POST",
        headers:{
            "Content-Type" : "application/json"
        },
        body:JSON.stringify({
            contents:[
                {
                    parts:[
                        {
                            text:`Don't use asterisk and backticks and also markdown ,use points , give a quick summary according to the ${inp.value}`
                        }
                    ]
                }
            ]
        })
    })
    let data = await res.json();

    let ans = data.candidates[0]?.content?.parts[0]?.text

    p.innerText=ans}
    catch(error) {
   p.innerText = "Server error";
   console.error(error);
}
    
}