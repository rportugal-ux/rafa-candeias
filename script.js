const API = "http://localhost:3000/api/negocios";

const form = document.getElementById("formNegocio");

async function carregarNegocios() {

    const resposta = await fetch(API);

    const negocios = await resposta.json();

    const lista = document.getElementById("listaNegocios");

    lista.innerHTML = "";

    negocios.forEach(negocio => {

        lista.innerHTML += `
        <div class="card">
            <h3>${negocio.nome}</h3>
            <p><strong>Categoria:</strong> ${negocio.categoria}</p>
            <p>${negocio.descricao}</p>
        </div>
        `;
    });
}

if(form){

form.addEventListener("submit", async (e)=>{

e.preventDefault();

const negocio = {

nome: document.getElementById("nome").value,
categoria: document.getElementById("categoria").value,
descricao: document.getElementById("descricao").value

};

await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(negocio)

});

form.reset();

carregarNegocios();

});

carregarNegocios();

}