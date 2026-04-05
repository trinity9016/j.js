let name =document.getElementById('name')
let price =document.getElementById('price')
let url =document.getElementById('url')
let tv =document.getElementById('tv')
let sc =document.getElementById('sc')
function create(){
    tv.innerHTML =
    `<div class="card">
    <h1>${name.value} </h1>
    <p class="o">${sc.value}</p>
    <img class="d" src="${url.value} " alt="">
    <p>${price.value} </p>
<button>купить</button>
</div>`
}