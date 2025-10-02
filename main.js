const chatbotBubble = document.querySelector('.chatbot-article'); 
const chatbotContainer = document.querySelector('.chatbot-container');   
const chatbotMessages = document.querySelector('.chatbot-messages');
const chatbotInput = document.querySelector('.chatbot-input');  
const chatbotSend = document.querySelector('.chatbot-send');
const enviarForm = document.querySelector('.container-contacto');
const responseMessage = document.querySelector('.response-message');
const response = responseMessage.querySelector('p');

const API_BASE = './api';

function showMessage(message, type = 'success', duration = 3000) {
    if (!responseMessage || !response) return;
    
    response.textContent = message;
    response.classList.add(type);
    
    responseMessage.style.display = 'block';
    responseMessage.classList.remove('fade-out');
    setTimeout(() => {
        hideMessageWithAnimation();
    }, duration);
}

function hideMessageWithAnimation() {
    if (!responseMessage) return;
    
    responseMessage.classList.add('fade-out');
    setTimeout(() => {
        responseMessage.style.display = 'none';
        if (response) response.textContent = '';
    }, 500);
}

enviarForm.addEventListener('submit', async  (e) => {
    e.preventDefault(); 
    
    const payload = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        mensaje: document.getElementById('mensaje').value
    }

    if (!payload.nombre || !payload.email || !payload.mensaje) {
        showMessage('❌ Por favor completa todos los campos', 'error', 4000);
        return;
    }
    try {
        const res = await fetch(`${API_BASE}/guardar.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        
        if (data.ok) {
            showMessage('✅ ¡Mensaje enviado con éxito! Gracias por contactarnos.', 'success', 5000);
            enviarForm.reset(); 
        } else {
            showMessage('❌ Error al enviar el mensaje: ' + data.error, 'error', 5000);
        }

    } catch (error) {
        console.error('Error:', error);
        showMessage('❌ Error de conexión. Verifica que XAMPP esté funcionando correctamente.', 'error', 5000);
    }   
});

const responses = {
    'hola': '¡Hola! ¿Cómo puedo ayudarte con nuestros deliciosos productos? 😊',
    'productos': 'Ofrecemos tortas personalizadas, galletas, cuchareables, rollos de canela, brownies y cupcakes. ¿Te interesa alguno en particular?',
    'precios': 'Los precios varían según el producto y personalización. Te recomiendo contactarnos por WhatsApp para una cotización personalizada.',
    'horarios': 'Trabajamos bajo pedido. Contáctanos con al menos 48 horas de anticipación para garantizar disponibilidad.',
    'contacto': 'Puedes contactarnos por WhatsApp en el +57 314 447 3174 o seguirnos en nuestras redes sociales.',
    'tortas': 'Nuestras tortas personalizadas son nuestra especialidad. Podemos crear diseños únicos para cualquier ocasión. ¿Qué celebración tienes en mente?',
    'galletas': 'Nuestras galletas artesanales son crujientes y deliciosas. Perfectas para cualquier momento del día.',
    'pedido': 'Para hacer un pedido, contáctanos por WhatsApp. Necesitamos conocer detalles como tipo de producto, tamaño, diseño y fecha de entrega.',
    'gracias': '¡De nada! Estamos aquí para endulzar tus momentos especiales. ¿Hay algo más en lo que pueda ayudarte?',
    'cupcakes': 'Esponjosos y decorados con crema suave.',
    'brownies': 'Suaves, húmedos y con intenso sabor a chocolate.',
    'rollos de canela': 'Suaves y glaseados con aroma irresistible.',
    'cuchareables': 'Postres cremosos para disfrutar con cuchara.',
    'promociones': 'Promociones exclusivas cada mes. Consulta por WhatsApp.',
    'sobre': 'Somos una pastelería artesanal en Cajicá. Creamos postres con diseño y sabor para celebrar la vida.',
    'nombre': 'La Tortería de María',
    'ubicación': 'Estamos ubicados en Calle 4a #4-35, Cajicá, Cundinamarca, Colombia',
    'teléfono': '+57 314 447 3174',
    'whatsapp': '+57 314 447 3174',
    'redes sociales': 'Síguenos en Instagram y Facebook como @latorteriademaria',
}

chatbotBubble.addEventListener('click', function() {
    console.log('Chatbot bubble clicked');
    if (chatbotContainer.style.display === 'none' || chatbotContainer.style.display === '') {
        chatbotContainer.style.display = 'flex';
        addBotMessage('¡Hola! Bienvenido a La Tortería de María 🍰. ¿En qué puedo ayudarte hoy?');
    } else {
        chatbotContainer.style.display = 'none';
    }
});

function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message bot-message';
    messageDiv.textContent = message;
    chatbotMessages.appendChild(messageDiv);
    scrollToBottom();
} 

chatbotSend.addEventListener('click', sendMessage);
chatbotInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message user-message';
    messageDiv.textContent = message;
    chatbotMessages.appendChild(messageDiv);
    scrollToBottom();
}

function scrollToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function sendMessage() {
    const message = chatbotInput.value.trim();
    if (message === '') return;
    addUserMessage(message);
    chatbotInput.value = ''; 

    setTimeout(() => {       
        const response = responses[message.toLowerCase()] || 'Lo siento, no entendí eso. ¿Podrías reformular tu pregunta?';
        addBotMessage(response);
    }, 1000);  
}