// --- Objeto de Donaciones ---
const donation = {
  target: 1000,
  current: 0,
  donate: function(amount) {
    if (amount > 0) {
      this.current += amount;
      this.updateProgress();
      this.notify("¡Gracias por tu donación de $" + amount + "!");
    }
  },
  updateProgress: function() {
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.getElementById('current-amount');
    const percentage = (this.current / this.target) * 100;
    progressBar.style.width = percentage + '%';
    progressText.textContent = this.current;
    if (this.current >= this.target) {
      this.notify("¡Meta de donación alcanzada!");
    }
  },
  notify: function(message) {
    const container = document.getElementById('notification-container');
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    container.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 5000);
  }
};

// --- Array de Proyectos ---
const projects = [
  { id: 1, name: "Construcción de escuelas", description: "Construimos escuelas en comunidades de bajos recursos.", image: "https://via.placeholder.com/300" },
  { id: 2, name: "Acceso a agua potable", description: "Llevamos sistemas de filtración de agua a zonas rurales.", image: "https://via.placeholder.com/300" },
  { id: 3, name: "Reforestación de bosques", description: "Plantamos árboles para combatir el cambio climático.", image: "https://via.placeholder.com/300" }
];

// --- Array de Eventos ---
const events = [
  { id: 1, name: "Jornada de limpieza de playas", date: "2025-11-15", location: "Playa El Sol", description: "Únete a nosotros para limpiar nuestras costas." },
  { id: 2, name: "Taller de reciclaje", date: "2025-11-20", location: "Centro Comunitario", description: "Aprende a reciclar y reducir tu huella de carbono." },
  { id: 3, name: "Conferencia sobre sostenibilidad", date: "2025-12-05", location: "Auditorio Central", description: "Expertos discutirán el futuro de la sostenibilidad." }
];

// Función para mostrar proyectos
function displayProjects() {
  const container = document.getElementById('projects-container');
  container.innerHTML = '';
  projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'card';
    projectCard.innerHTML = `
      <img src="${project.image}" alt="${project.name}" style="width:100%; border-radius: 5px;">
      <h3>${project.name}</h3>
      <p>${project.description}</p>
    `;
    container.appendChild(projectCard);
  });
}

// Función para mostrar eventos
function displayEvents(filteredEvents) {
  const container = document.getElementById('results-container');
  container.innerHTML = '';
  const eventsToShow = filteredEvents || events;
  if (eventsToShow.length === 0) {
    container.innerHTML = '<p>No se encontraron eventos.</p>';
  } else {
    eventsToShow.forEach(event => {
      const eventCard = document.createElement('div');
      eventCard.className = 'card';
      eventCard.innerHTML = `
        <h3>${event.name}</h3>
        <p><strong>Fecha:</strong> ${event.date}</p>
        <p><strong>Lugar:</strong> ${event.location}</p>
        <p>${event.description}</p>
      `;
      container.appendChild(eventCard);
    });
  }
}

// Cargar proyectos y eventos al iniciar la página
document.addEventListener('DOMContentLoaded', () => {
  displayProjects();
  displayEvents();
  donation.updateProgress(); // Inicializar el progreso de donación
});

// Implementación del evento de búsqueda
function filterEvents() {
  const searchTerm = document.getElementById('events').value.toLowerCase();
  const filtered = events.filter(event => event.name.toLowerCase().includes(searchTerm));
  displayEvents(filtered);
}

// --- Evento de Donación ---
const donationForm = document.getElementById('donation-form');
donationForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Previene el envío del formulario tradicional
  const amountInput = document.getElementById('amount');
  const amount = parseInt(amountInput.value);
  donation.donate(amount);
  amountInput.value = ''; // Limpiar el campo
});

// --- Evento de Logros ---
function checkAndNotifyAchievements() {
  // Ejemplo: Lógica para verificar un logro
  if (donation.current >= 500 && donation.current < 550) {
    donation.notify("¡Hemos superado los $500 en donaciones! 🎉");
  }
}
// Se podría llamar a esta función en cada donación
const originalDonate = donation.donate;
donation.donate = function(amount) {
  originalDonate.call(this, amount);
  checkAndNotifyAchievements();
};

// --- Notificaciones sobre campañas en curso ---
// Notificación inicial al cargar la página
window.addEventListener('load', () => {
  setTimeout(() => {
    donation.notify("¡Campaña de recaudación en curso: Ayuda a construir una escuela! 🏫");
  }, 2000);
});