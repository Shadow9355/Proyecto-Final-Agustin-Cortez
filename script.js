let carrito = [];
let total = Number(0);


// IMPORTAR PRODUCTOS DEL JSON
fetch("productos.json")
    .then(res => res.json())
    .then(data => mostrarProductos(data))
    .catch(() => {
        Swal.fire("Error", "No se pudieron cargar los productos", "error");
    });


// MOSTRAR LOS PRODUCTOS EN EL HTML
function mostrarProductos(productos) {
    const contenedor = document.querySelector(".cards-container")
    productos.forEach(producto => {
        const card = document.createElement("div")
        card.innerHTML = `
            <div class="card" style="width: 16rem;">
                <img src="${producto.imagen}" class="card-img-top img-fluid" alt="${producto.nombre}"  style="height:300px; object-fit:cover;">
                <div class="card-body">
                    <h5 class="card-title">${producto.nombre} - ${producto.precio}</h5>
                    <button class="btn btn-primary btn-sm">Agregar al carrito</button>
                </div>
            </div>
        `;

        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
            agregarAlCarrito(producto.id, producto.nombre, producto.precio);
        });

        contenedor.appendChild(card);
    });
}




// AGREGAR EL PRODUCTO AL CARRITO
function agregarAlCarrito(id, nombre, precio) {
    carrito.push({ id, nombre, precio});
    total += Number(precio);
    actualizarCarrito();
    Swal.fire("Agregado", `${nombre} se añadio al carrito`, "success");
}


// ACTUALIZAR LA LISTA DEL CARRITO
function actualizarCarrito() {
    const lista = document.querySelector("#carrito");
    lista.innerHTML = "";
    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        li.classList.add("list-group-item");
        li.textContent = `${item.nombre} - $${item.precio}`;
        li.style.backgroundColor = "#1d2f3f";
        li.style.color = "#fff";
        li.style.border = "none";

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btn", "btn-danger", "btn-sm", "ms-2");
        btnEliminar.addEventListener("click", () => {
            total -= Number(item.precio);          
            carrito.splice(index,1);       
            actualizarCarrito();            
        });

        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });
    document.querySelector("#total").textContent = total;
}


// FINALIZAR LA COMPRA
document.querySelector("#finalizar").addEventListener("click", () => {
    if (carrito.length === 0) {
        Swal.fire("Carrito Vacio", "Agrega productos antes de finalizar", "warning");
        return;
    }
    Swal.fire("Compra realizada", `Total: $${total}`, "success");
    carrito = [];
    total = 0;
    actualizarCarrito()
});