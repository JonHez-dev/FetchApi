document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  // --- Mostrar contactos (GET) ---
  function mostrarContactos() {
    fetch("http://localhost:3000/contactos")
      .then(response => response.json())
      .then(data => {
        const tbody = document.getElementById("tablaContactos");
        tbody.innerHTML = "";
        data.data.forEach(contacto => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td>${contacto.id}</td>
            <td>${contacto.nombre}</td>
            <td>${contacto.telefono}</td>
            <td>
              <button class="btn btn-sm btn-danger delete-btn">Eliminar</button>
            </td>
          `;
          tr.querySelector(".delete-btn").addEventListener("click", () => {
            eliminarContacto(contacto.id);
          });
          tbody.appendChild(tr);
        });
      })
      .catch(err => console.error("Error al mostrar contactos:", err));
  }

  // --- Agregar contacto (POST) ---
  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !telefono) {
      alert("Por favor llena todos los campos");
      return;
    }

    fetch("http://localhost:3000/contactos", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({nombre, telefono})
    })
    .then(response => response.json())
    .then(() => {
      alert("Contacto agregado correctamente");
      mostrarContactos();
      form.reset();
    })
    .catch(err => console.error("Error al agregar contacto:", err));
  });

  // --- Eliminar contacto (DELETE) ---
  function eliminarContacto(id) {
    if (confirm("¿Seguro que deseas eliminar este contacto?")) {
      fetch(`http://localhost:3000/contactos/${id}`, {
        method: "DELETE",
        headers: {"Content-Type": "application/json"}
      })
      .then(response => response.json())
      .then(data => {
        alert(data.message);
        mostrarContactos();
      })
      .catch(err => console.error("Error al eliminar contacto:", err));
    }
  }

  // Mostrar contactos al cargar la página
  mostrarContactos();
});
