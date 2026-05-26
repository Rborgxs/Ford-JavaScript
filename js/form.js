//Feito por Ronyel Borges

class Contato {
    constructor(nome, email, telefone, contato, mensagem){
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.contato = contato;
        this.mensagem = mensagem;
    }
}

function Post(form) {
    event.preventDefault();
    let data = new Contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("email").value, 
        form.elements.namedItem("telefone").value, 
        form.elements.namedItem("contato").value,
        form.elements.namedItem("mensagem").value
    );
    Enviar(data.nome);
    console.log("DADOS DO USUÁRIO"); 
    console.log(`- Nome : ${data.nome}`); 
    console.log(`- Email : ${data.email}`); 
    console.log(`- Telefone : ${data.telefone}`); 
    console.log(`- Tipo de Contato : ${data.contato}`); 
    console.log(`- Mensagem : ${data.mensagem}`); 
}

function Enviar(nome) {
    if (nome != "") {
        alert(`Obrigado sr(a) ${nome}, os seus dados foram encaminhados com sucesso!`);
    }
}