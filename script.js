document.addEventListener('DOMContentLoaded', function() {

    // Inicializa EmailJS apenas se disponível
    if (typeof emailjs !== 'undefined') {
        emailjs.init("QZMVDmDFa5_51MQCC");
    }

    // Menu mobile
    var menuHamburguer = document.querySelector('.botao-menu-mobile');
    var menuLista = document.querySelector('.menu-principal');
    var overlay = document.getElementById('overlay-menu');
    var linksNavegacao = document.querySelectorAll('.link-navegacao');

    function abrirMenu() {
        menuLista.classList.add('ativo');
        overlay.classList.add('ativo');
        menuHamburguer.setAttribute('aria-expanded', 'true');
        menuHamburguer.setAttribute('aria-label', 'Fechar menu');
        menuHamburguer.querySelector('i').classList.remove('fa-bars');
        menuHamburguer.querySelector('i').classList.add('fa-times');
        document.body.style.overflow = 'hidden';
    }

    function fecharMenu() {
        menuLista.classList.remove('ativo');
        overlay.classList.remove('ativo');
        menuHamburguer.setAttribute('aria-expanded', 'false');
        menuHamburguer.setAttribute('aria-label', 'Abrir menu');
        menuHamburguer.querySelector('i').classList.remove('fa-times');
        menuHamburguer.querySelector('i').classList.add('fa-bars');
        document.body.style.overflow = '';
    }

    if (menuHamburguer) {
        menuHamburguer.addEventListener('click', function() {
            var estaAberto = menuLista.classList.contains('ativo');
            if (estaAberto) {
                fecharMenu();
            } else {
                abrirMenu();
            }
        });
    }

    // Fecha o menu ao clicar no overlay
    if (overlay) {
        overlay.addEventListener('click', fecharMenu);
    }

    // Fecha o menu ao clicar em um link de navegação
    linksNavegacao.forEach(function(link) {
        link.addEventListener('click', fecharMenu);
    });

    // Fecha o menu ao pressionar Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && menuLista.classList.contains('ativo')) {
            fecharMenu();
        }
    });

    // Validação formulário de contato
    var formularioContato = document.getElementById("formularioContato");

    if (formularioContato) {
        formularioContato.addEventListener('submit', function(e) {
            e.preventDefault();
            var nome = document.getElementById('nome').value;
            var email = document.getElementById('email').value;
            var mensagem = document.getElementById('mensagem').value;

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
