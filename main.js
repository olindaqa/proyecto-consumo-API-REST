console.log("hello, worl");
const URL ="https://api.thecatapi.com/v1/images/search"

const boton = document.getElementById("cargarcat");
boton.addEventListener("click", miFunction);

function miFunction() {
   fetch(URL)
.then(res =>res.json())
.then(data=>{
    const img = document.querySelector('img');
img.src = data[0].url;
})
}

