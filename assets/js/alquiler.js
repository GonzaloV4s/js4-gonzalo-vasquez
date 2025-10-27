const alquileres = [
  {
    titulo: "Apartamento en el centro de la ciudad",
    descripcion: "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
    direccion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banos: 2,
    precio: 2000,
    fumar: false,
    mascotas: true,
    imagen: "./assets/img/alquiler/1.jpg"
  },
  {
    titulo: "Apartamento luminoso con vista al mar",
    descripcion: "Este hermoso apartamento ofrece una vista impresionante al mar",
    direccion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    banos: 3,
    precio: 2500,
    fumar: true,
    mascotas: true,
    imagen: "./assets/img/alquiler/2.jpg"
  },
  {
    titulo: "Casa moderno en zona residencial",
    descripcion: "Este elegante condominio moderno está ubicado en una tranquila zona residencial",
    direccion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banos: 2,
    precio: 2200,
    fumar: false,
    mascotas: false,
    imagen: "./assets/img/alquiler/3.jpg"
  },
  {
    titulo: "Casa suburbana con jardín",
    descripcion: "Hermosa casa en zona tranquila, ideal para familias",
    direccion: "202 Green Valley, Suburb, CA 20002",
    habitaciones: 3,
    banos: 2,
    precio: 1500,
    fumar: true,
    mascotas: true,
    imagen: "./assets/img/alquiler/4.jpg"
  },
  {
    titulo: "Loft moderno en edificio nuevo",
    descripcion: "Espacio amplio y luminoso, ideal para profesionales",
    direccion: "303 Skyline Blvd, Uptown, CA 30003",
    habitaciones: 1,
    banos: 1,
    precio: 1100,
    fumar: false,
    mascotas: false,
    imagen: "./assets/img/alquiler/5.jpg"
  },
  {
    titulo: "Departamento con vista al mar",
    descripcion: "Increíbles amaneceres desde el balcón, incluye estacionamiento",
    direccion: "404 Ocean Drive, Beach City, CA 40004",
    habitaciones: 2,
    banos: 2,
    precio: 1800,
    fumar: true,
    mascotas: true,
    imagen: "./assets/img/alquiler/6.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenedor-alquiler");
  if (!contenedor) return; // Evita errores si no existe en otra página

  // Detectamos si estamos en index.html
  const esIndex = window.location.pathname.includes("index.html") || window.location.pathname === "/";

  // Mostrar solo 3 en index, todas en alquiler.html
  const propiedadesAMostrar = esIndex ? alquileres.slice(0, 3) : alquileres;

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
