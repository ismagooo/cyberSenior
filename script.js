
    // Menu mobile
    const menuHamburguer = document.querySelector('.botao-menu-mobile');
    const menuLista = document.querySelector('.menu-principal');

    menuHamburguer.addEventListener('click', function() {
        const estaAberto = menuHamburguer.getAttribute('aria-expanded') === 'true';
        menuHamburguer.setAttribute('aria-expanded', !estaAberto);
        menuLista.classList.toggle('ativo');
    });


    //validação formulário
document.addEventListener('DOMContentLoaded', function() {

    emailjs.init("QZMVDmDFa5_51MQCC");

    const menuHamburguer = document.querySelector('.botao-menu-mobile');
    const menuLista = document.querySelector('.menu-principal');

    if (menuHamburguer) {
        menuHamburguer.addEventListener('click', function() {
            const estaAberto = menuHamburguer.getAttribute('aria-expanded') === 'true';
            menuHamburguer.setAttribute('aria-expanded', !estaAberto);
            menuLista.classList.toggle('ativo');
        });
    }
            
    const formularioContato = document.getElementById("formularioContato");

    if (formularioContato) {
        formularioContato.addEventListener('submit', function(e) {
            e.preventDefault();
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;

            emailjs.send("service_zv7lwz8", "template_eovt49u", {
                nome: nome,
                to_email: email,
                mensagem: mensagem
            })
            .then(function() {
                alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
                formularioContato.reset();

            })
            .catch(function(error) {
                console.log("ERRO:", error);
            });
        });
    }

});