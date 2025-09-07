document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ script.js cargado correctamente");
  
    // Validación del formulario
    const formulario = document.getElementById('formulario-contacto');
  
    if (formulario) {
      formulario.addEventListener('submit', function (e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
  
        if (!nombre || !correo || !mensaje) {
          mostrarAlerta('Por favor, complete todos los campos.', 'warning');
          return;
        }
  
        // Validación básica de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
          mostrarAlerta('Por favor, ingrese un correo electrónico válido.', 'warning');
          return;
        }
  
        mostrarAlerta(`¡Gracias por tu mensaje, ${nombre}! Me pondré en contacto pronto.`, 'success');
        formulario.reset();
      });
    }
  
    // Función para mostrar alertas personalizadas
    function mostrarAlerta(mensaje, tipo) {
      // Eliminar alertas anteriores
      const alertaAnterior = document.querySelector('.custom-alert');
      if (alertaAnterior) {
        alertaAnterior.remove();
      }
  
      // Crear la alerta
      const alertaDiv = document.createElement('div');
      alertaDiv.className = `custom-alert alert alert-${tipo} d-flex align-items-center`;
      alertaDiv.setAttribute('role', 'alert');
      
      // Contenido de la alerta con el SVG
      alertaDiv.innerHTML = `
        <svg class="bi flex-shrink-0 me-2" width="24" height="24" role="img" aria-label="${tipo === 'success' ? 'Éxito' : 'Advertencia'}">
          <use xlink:href="#info-fill"/>
        </svg>
        <div>${mensaje}</div>
        <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      `;
  
      // Posicionar y mostrar la alerta
      alertaDiv.style.position = 'fixed';
      alertaDiv.style.top = '20px';
      alertaDiv.style.right = '20px';
      alertaDiv.style.zIndex = '1050';
      alertaDiv.style.minWidth = '300px';
      alertaDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
  
      document.body.appendChild(alertaDiv);
  
      // Auto-eliminar después de 5 segundos
      setTimeout(() => {
        if (alertaDiv.parentNode) {
          alertaDiv.remove();
        }
      }, 5000);
    }
  
    // Animación al hacer scroll
    const secciones = document.querySelectorAll('section');
  
    const mostrarSeccionesVisibles = () => {
      secciones.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          sec.classList.add('mostrar');
        }
      });
    };
  
    // Mostrar al cargar
    mostrarSeccionesVisibles();
  
    // Mostrar al hacer scroll
    window.addEventListener('scroll', mostrarSeccionesVisibles);
  
    // Efectos para las tarjetas de habilidades
    const cards = document.querySelectorAll('.card');
    
    if (cards.length > 0) {
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-5px)';
          card.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0)';
        });
      });
    }
  
    // Animación para los iconos de redes sociales
    const socialIcons = document.querySelectorAll('.icono-red');
    
    if (socialIcons.length > 0) {
      socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
          icon.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        icon.addEventListener('mouseleave', () => {
          icon.style.transform = 'scale(1) rotate(0)';
        });
      });
    }
  
    // Carga inicial de animaciones
    setTimeout(() => {
      document.body.classList.add('loaded');
    }, 500);
  });