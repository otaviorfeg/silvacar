const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');
const appointmentsList = document.getElementById('appointments-list');

const storageKey = 'silvacar-appointments';

function loadAppointments() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch {
    return [];
  }
}

function saveAppointments(appointments) {
  localStorage.setItem(storageKey, JSON.stringify(appointments));
}

function renderAppointments() {
  const appointments = loadAppointments();

  if (!appointments.length) {
    appointmentsList.innerHTML = '<li>Nenhum agendamento ainda.</li>';
    return;
  }

  appointmentsList.innerHTML = appointments
    .slice()
    .reverse()
    .map((item) => {
      const date = new Date(item.date).toLocaleDateString('pt-BR');
      return `<li><strong>${item.name}</strong> — ${item.service}<br><span>${item.vehicle} • ${date}</span></li>`;
    })
    .join('');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const appointment = {
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    vehicle: document.getElementById('vehicle').value.trim(),
    service: document.getElementById('revisão geral suspensão diagnóstico computadorizado troca de óleo').value,
    date: document.getElementById('07:00 às 17').value,
    notes: document.getElementById('notes').value.trim(),
  };

  const appointments = loadAppointments();
  appointments.push(appointment);
  saveAppointments(appointments);
  renderAppointments();

  form.reset();
  message.textContent = 'Agendamento enviado com sucesso! A equipe da Silva Car entrará em contato.';
});

renderAppointments();
