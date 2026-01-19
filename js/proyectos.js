// ============================================
// proyectos.js - Datos de MIS PROYECTOS REALES
// ============================================

// REEMPLAZA ESTOS DATOS CON TUS PROYECTOS REALES
const misProyectos = [
    {
        id: 1,
        titulo: "Game Sopa de Letras",
        descripcion: "Sitio web responsivo desarrollado con HTML, CSS y JavaScript.",
        descripcionLarga: "Este fue mi primer proyecto completo como desarrollador frontend. Creé un juego web completamente responsivo que se adapta a todos los dispositivos. Implementé un menú hamburguesa para móviles, efectos de hover suaves y un diseño moderno con Flexbox y CSS Grid.",
        categoria: "Web",
        tecnologias: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
        imagen: "assets/images.png",
        imagenesExtra: [],
        enlaceDemo: "https://inquisitive-chimera-494d19.netlify.app/",
        enlaceGithub: "https://github.com/dylandmansilla54-ui/barberiasoft.git",
        fecha: "2024-01-15",
        destacado: true
    },
    {
        id: 2,
        titulo: "App de Clima",
        descripcion: "Aplicación que muestra el clima actual sin usar una API.",
        descripcionLarga: "Aplicación que muestra el estado del clima en tiempo real. Los usuarios pueden buscar por ciudad, ver pronósticos para 7  dias. Implementé manejo de errores para búsquedas inválidas.",
        categoria: "Web App",
        tecnologias: ["JavaScript", "HTML5", "CSS3", "LocalStorage", "Responsive Design"],
        imagen: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
        imagenesExtra: [],
        enlaceDemo: "https://snazzy-bonbon-c037b1.netlify.app/",
        enlaceGithub: "#",
        fecha: "2024-02-20",
        destacado: true
    },
    {
        id: 3,
        titulo: "Barberia Elite",
        descripcion: "Sitio web con funciones básicas y diseño moderno.",
        descripcionLarga: "Sitio web moderno, responsivo con boton para agendar citas directo al whatsapp del babrbero",
        categoria: "Web App",
        tecnologias: ["JavaScript", "CSS", "HTML"],
        imagen: "assets/pngtree-some-pictures-of-an-antique-barber-shop-image_2906288.jpg",
        imagenesExtra: [],
        enlaceDemo: "https://strong-rugelach-8837b6.netlify.app/",
        enlaceGithub: "#",
        fecha: "2024-03-05",
        destacado: false
    },
    {
        id: 4,
        titulo: "Sitio web para una Heladeria",
        descripcion: "Tienda online",
        descripcionLarga: "Diseño responsivo, boton de whatsapp para solicitar pedidos por whatsapp",
        categoria: "Tienda Online",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        imagen: "assets/heladeria.png",
        imagenesExtra: [],
        enlaceDemo: "",
        enlaceGithub: "",
        fecha: "2025-03-15",
        destacado: false
    },
    {
        id: 5,
        titulo: "Sitio Floreria",
        descripcion: "",
        descripcionLarga: "",
        categoria: "",
        tecnologias: [""],
        imagen: "assets/flores.png",
        imagenesExtra: "",
        enlaceDemo: "",
        fecha: "2025-08-23",
        destacado: false
    },
];

// Función para mostrar proyectos en la página
function renderizarProyectos() {
    const container = document.getElementById('projectsContainer');
    
    // Limpiar contenedor
    container.innerHTML = '';
    
    // Crear HTML para cada proyecto
    misProyectos.forEach(proyecto => {
        const proyectoHTML = `
            <div class="project-card">
                <div class="project-img" style="background-image: url('${proyecto.imagen}')">
                    ${proyecto.destacado ? '<span class="project-badge">⭐ Destacado</span>' : ''}
                </div>
                <div class="project-content">
                    <h3>${proyecto.titulo}</h3>
                    <p>${proyecto.descripcion}</p>
                    
                    <div class="project-tech">
                        ${proyecto.tecnologias.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    
                    <div class="project-links">
                        ${proyecto.enlaceDemo && proyecto.enlaceDemo !== '#' 
                            ? `<a href="${proyecto.enlaceDemo}" target="_blank" class="project-link demo">Ver Demo</a>` 
                            : '<span class="project-link demo disabled">Sin Demo</span>'}
                        
                        ${proyecto.enlaceGithub && proyecto.enlaceGithub !== '#' 
                            ? `<a href="${proyecto.enlaceGithub}" target="_blank" class="project-link github">
                                <i class="fab fa-github"></i> Código
                              </a>` 
                            : '<span class="project-link github disabled"><i class="fab fa-github"></i> Privado</span>'}
                        
                        <button class="project-link details" onclick="verDetallesProyecto(${proyecto.id})">
                            <i class="fas fa-info-circle"></i> Detalles
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += proyectoHTML;
    });
}

// Función para mostrar detalles del proyecto en modal
function verDetallesProyecto(id) {
    const proyecto = misProyectos.find(p => p.id === id);
    
    // Crear contenido del modal
    const modalHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="cerrarModal()">&times;</span>
            
            <div class="project-details">
                <h2>${proyecto.titulo}</h2>
                <p class="project-date">Completado: ${proyecto.fecha}</p>
                <span class="project-category">${proyecto.categoria}</span>
                
                <div class="project-full-description">
                    <h3>Descripción Completa</h3>
                    <p>${proyecto.descripcionLarga}</p>
                </div>
                
                <div class="project-tech-detailed">
                    <h3>Tecnologías Utilizadas:</h3>
                    <div class="tech-list">
                        ${proyecto.tecnologias.map(tech => 
                            `<span class="tech-tag-large">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
                
                ${proyecto.imagenesExtra.length > 0 ? `
                <div class="project-gallery">
                    <h3>Capturas de Pantalla</h3>
                    <div class="gallery-grid">
                        ${proyecto.imagenesExtra.map(img => 
                            `<img src="${img}" alt="Captura del proyecto ${proyecto.titulo}">`
                        ).join('')}
                    </div>
                </div>
                ` : ''}
                
                <div class="project-links-detailed">
                    ${proyecto.enlaceDemo && proyecto.enlaceDemo !== '#' 
                        ? `<a href="${proyecto.enlaceDemo}" target="_blank" class="btn">
                            <i class="fas fa-external-link-alt"></i> Ver Proyecto Online
                          </a>` 
                        : ''}
                    
                    ${proyecto.enlaceGithub && proyecto.enlaceGithub !== '#' 
                        ? `<a href="${proyecto.enlaceGithub}" target="_blank" class="btn btn-secondary">
                            <i class="fab fa-github"></i> Ver Código en GitHub
                          </a>` 
                        : ''}
                    
                    <button onclick="cerrarModal()" class="btn btn-outline">Cerrar</button>
                </div>
            </div>
        </div>
    `;
    
    // Crear o actualizar el modal
    let modal = document.getElementById('projectModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'projectModal';
        modal.className = 'project-modal';
        document.body.appendChild(modal);
    }
    
    modal.innerHTML = modalHTML;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el modal
function cerrarModal() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Cerrar modal al hacer clic fuera del contenido
document.addEventListener('click', (event) => {
    const modal = document.getElementById('projectModal');
    if (modal && modal.classList.contains('active') && event.target === modal) {
        cerrarModal();
    }
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        cerrarModal();
    }
});

// Inicializar cuando la página cargue
document.addEventListener('DOMContentLoaded', renderizarProyectos);