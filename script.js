// Para trocar o contato, mude o número aqui e nos links do index.html (DDI + DDD + número).
const WHATSAPP = '5535998765277';
const MESSAGE = 'Olá! Quero conhecer o Barber Flow para a minha barbearia.';

for (const link of document.querySelectorAll('[data-whatsapp]')) {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`;
}

// Dados fictícios: [linha inicial, blocos de 30 minutos, cliente, serviço, estado]
const times = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
const barbers = {
  Rafael: [[1, 1, 'Diego', 'Corte', 'done'], [2, 2, 'Marcos', 'Corte e barba', 'done'], [5, 1, 'André', 'Barba', 'booked'], [7, 2, 'Paulo', 'Corte e barba', 'booked']],
  Bruno: [[1, 2, 'Felipe', 'Corte e barba', 'done'], [4, 1, 'Lucas', 'Marcou agora', 'new'], [5, 2, 'Renato', 'Corte e barba', 'booked']],
  Téo: [[2, 1, 'Igor', 'Corte', 'done'], [3, 1, 'Vitor', 'Barba', 'booked'], [6, 2, 'Caio', 'Corte e barba', 'booked']],
};

document.querySelector('#board').innerHTML =
  `<div class="times">${times.map(time => `<span>${time}</span>`).join('')}</div>` +
  Object.entries(barbers).map(([name, bookings]) => `
    <div class="barber"><strong>${name}</strong><div class="slots">${bookings.map(([start, span, client, service, state]) =>
      `<div class="booking ${state}" style="grid-row:${start} / span ${span}"><b>${client}</b><span>${service}</span></div>`).join('')}
    </div></div>`).join('');
