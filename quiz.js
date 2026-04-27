let but = document.getElementById("but");

let inp = document.getElementById("inp");

let p = document.getElementById("para");

but.addEventListener("click", textShow);

async function textShow() {
  try{
  p.innerText = "Generating...";

  let res = await fetch("", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: ` fetch a simple question and its answer about the topic ${inp.value}`,
            },
          ],
        },
      ],
    }),
  })
  let data = await res.json()

  let ans = data.candidates[0]?.content?.parts[0]?.text

p.innerText=ans}
catch(error) {
   p.innerText = "Server error";
   console.error(error);
}
}
