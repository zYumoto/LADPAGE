// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

// Toggle do menu mobile
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animações dos links
    links.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Animação do menu hambúrguer para X
    hamburger.classList.toggle('toggle');
});

// Fechar o menu ao clicar em um link
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
        links.forEach(link => {
            link.style.animation = '';
        });
    });
});

// Efeito de scroll suave para links âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Adicionar classe ativa ao menu de navegação durante o scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
    
    // Mostrar/ocultar botão de voltar ao topo
    const backToTop = document.querySelector('.back-to-top');
    if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

// Botão de voltar ao topo
document.querySelector('.back-to-top').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animação de revelação ao rolar a página
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .product-card, .about-content, .testimonial, .contact-container > div');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Adicionar estilos iniciais para a animação
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.service-card, .product-card, .about-content, .testimonial, .contact-container > div');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Iniciar a animação uma vez que a página carregou
    setTimeout(animateOnScroll, 300);
});

// Adicionar evento de scroll para animação
window.addEventListener('scroll', animateOnScroll);

// Validação do formulário de contato
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validação simples
        const name = contactForm.querySelector('input[type="text"]').value.trim();
        const email = contactForm.querySelector('input[type="email"]').value.trim();
        const message = contactForm.querySelector('textarea').value.trim();
        
        if (name === '' || email === '' || message === '') {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Por favor, insira um endereço de e-mail válido.');
            return;
        }
        
        // Aqui você pode adicionar o código para enviar o formulário
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        contactForm.reset();
    });
}

// Função para validar e-mail
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// WhatsApp Menu Toggle
const whatsappButton = document.querySelector('.whatsapp-float');
const whatsappContainer = document.querySelector('.whatsapp-container');

// Toggle WhatsApp menu
whatsappButton.addEventListener('click', (e) => {
    e.stopPropagation();
    whatsappContainer.classList.toggle('show-menu');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!whatsappContainer.contains(e.target)) {
        whatsappContainer.classList.remove('show-menu');
    }
});

// Carrossel de depoimentos (simples)
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const totalTestimonials = testimonials.length;

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.style.display = i === index ? 'block' : 'none';
    });
}

// Iniciar o carrossel
if (totalTestimonials > 0) {
    showTestimonial(0);
    
    // Trocar depoimento a cada 5 segundos
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// Adicionar classe ao header quando rolar a página
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.padding = '15px 0';
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
    }
});
