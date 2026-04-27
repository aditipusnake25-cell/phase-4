
let but = document.getElementById("but");
let inp = document.getElementById("que")
let p = document.getElementById("para");

but.addEventListener("click", textShow);

async function textShow() {
  p.innerText = "Generating...";
try{
  let res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=AIzaSyDJkswT4vzdt2US3g9tISWYPNU3NEix8rg",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `
                        Don't use asterisk and backticks and also markdown ,use points,give answer according to the topic ${inp.value} 
                        `,
              },
            ],
          },
        ],
      }),
    },
  );

  let data = await res.json();
  let ans = data.candidates[0]?.content?.parts[0]?.text;
  p.innerText = ans;}
 catch(error) {
   p.innerText = "Server error";
   console.error(error);
}
}
