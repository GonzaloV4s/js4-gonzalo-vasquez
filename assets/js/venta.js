// Archivo: assets/js/venta.js

// Array con propiedades
const departamentos = [
  {
    titulo: "Apartamento de lujo en zona exclusiva",
    descripcion: "Este apartamento de lujo está ubicado en una exclusiva zona residencial",
    direccion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    banos: 4,
    precio: 5000,
    fumar: false,
    mascotas: false,
    imagen: "./assets/img/venta/1.jpg"
  },
  {
    titulo: "Apartamento acogedor en la montaña",
    descripcion: "Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas",
    direccion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    banos: 1,
    precio: 1200,
    fumar: true,
    mascotas: true,
    imagen: "./assets/img/venta/2.jpg"
  },
  {
    titulo: "Penthouse de lujo con terraza panorámica",
    descripcion: "Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares",
    direccion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    banos: 3,
    precio: 4500,
    fumar: false,
    mascotas: true,
    imagen: "./assets/img/venta/3.jpg"
  },
  {
    titulo: "Casa familiar con amplio jardín",
    descripcion: "Ideal para familias, esta casa cuenta con gran patio y piscina privada",
    direccion: "234 Garden St, Green Town, CA 67890",
    habitaciones: 5,
    banos: 3,
    precio: 3800,
    fumar: true,
    mascotas: true,
    imagen: "./assets/img/venta/4.jpg"
  },
  {
    titulo: "Departamento moderno en el centro",
    descripcion: "Ubicado en pleno centro, cerca de tiendas y restaurantes",
    direccion: "456 City Ave, Downtown, CA 12345",
    habitaciones: 2,
    banos: 2,
    precio: 2200,
    fumar: false,
    mascotas: true,
    imagen: "./assets/img/venta/5.jpg"
  },
  {
    titulo: "Loft artístico con estilo industrial",
    descripcion: "Un espacio moderno ideal para artistas y profesionales creativos",
    direccion: "321 Art Street, Design District, CA 67891",
    habitaciones: 1,
    banos: 1,
    precio: 1800,
    fumar: true,
    mascotas: false,
    imagen: "./assets/img/venta/6.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // Detectar en qué página estamos
  const contenedor = document.getElementById("contenedor-venta");
  if (!contenedor) return; // Evita errores si no existe en otra página

  const esIndex = window.location.pathname.includes("index.html") || window.location.pathname === "/";

  // Mostrar 3 o 6 según la página
  const propiedadesAMostrar = esIndex ? departamentos.slice(0, 3) : departamentos;

  for (const depto of propiedadesAMostrar) {
    const card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");

    card.innerHTML = `
      <div class="card">
        <img src="${depto.imagen}" class="card-img-top" alt="${depto.titulo}">
        <div class="card-body">
          <h5 class="card-title">${depto.titulo}</h5>
          <p>${depto.descripcion}</p>
          <p><i class="fas fa-map-marker-alt"></i> ${depto.direccion}</p>
          <p><i class="fas fa-bed"></i> ${depto.habitaciones} Habitaciones |
             <i class="fas fa-bath"></i> ${depto.banos} Baños</p>
          <p><i class="fas fa-dollar-sign"></i> ${depto.precio.toLocaleString()}</p>
          <p class="${depto.fumar ? "text-success" : "text-danger"}">
            <i class="fas ${depto.fumar ? "fa-smoking" : "fa-smoking-ban"}"></i>
            ${depto.fumar ? "Permitido fumar" : "No se permite fumar"}
          </p>
          <p class="${depto.mascotas ? "text-success" : "text-danger"}">
            <i class="fas ${depto.mascotas ? "fa-paw" : "fa-ban"}"></i>
            ${depto.mascotas ? "Mascotas permitidas" : "No se permiten mascotas"}
          </p>
        </div>
      </div>
    `;
    contenedor.appendChild(card);
  }
});
