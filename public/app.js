function mostrarAdd() {
    document.getElementById("homeScreen").classList.remove("active");
    document.getElementById("addScreen").classList.add("active");
}

function tornarHome() {
    document.getElementById("addScreen").classList.remove("active");
    document.getElementById("homeScreen").classList.add("active");
}

async function guardar() {

    const name = document.getElementById("name").value;
    const time = document.getElementById("time").value;
    const container = document.getElementById("container").value;

    await fetch('/add-pill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, time, container })
    });

    carregarHoraris();
    tornarHome();
}

async function sincronitzar() {
    await fetch('/sync-time', { method: 'POST' });
}

async function carregarHoraris() {
    const res = await fetch('/schedules');
    const data = await res.json();

    const list = document.getElementById("scheduleList");
    list.innerHTML = "";

    data.forEach(item => {
        list.innerHTML += `
            <div class="card">
                ${item.name} <br>
                Hora: ${item.time} <br>
                Contenidor: ${item.container}
            </div>
        `;
    });
}

carregarHoraris();
