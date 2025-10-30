document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('clientForm');
    const calendarContainer = document.getElementById('calendar-container');
    let reservedDates = [];

    loadCalendar();

    form.addEventListener('submit', e => {
        e.preventDefault();

        const data = {
            nom: document.getElementById('nom').value,
            email: document.getElementById('email').value,
            telephone: document.getElementById('telephone').value,
            centre: document.getElementById('centre').value,
            pays: document.getElementById('pays').value
        };

        fetch('insert_client.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(res => res.text())
        .then(response => {
            alert(response);
            form.reset();
            loadCalendar();
        });
    });

    function loadCalendar() {
        fetch('get_calendar.php')
        .then(res => res.json())
        .then(data => {
            reservedDates = data.map(d => d.date);
            renderCalendar();
        });
    }

    function renderCalendar() {
        calendarContainer.innerHTML = '';
        const today = new Date();

        for (let i = 0; i < 60; i++) {
            const date = new Date();
            date.setDate(today.getDate() + i);

            const isoDate = date.toISOString().split('T')[0];
            const div = document.createElement('div');
            div.classList.add('day');
            if (reservedDates.includes(isoDate)) div.classList.add('reserved');

            div.innerHTML = `${date.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short' })}`;
            calendarContainer.appendChild(div);
        }
    }
});
