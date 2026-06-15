function detalleProductoView(id) {

    return `

    <section class="detalle-producto">

        <div class="detalle-card">

            <div class="detalle-imagen">

                <img
                    src="assets/img/productos/mate.jpg"
                    alt="Producto ${id}"
                    class="producto-img">

            </div>

            <div class="detalle-info">

                <h1>Producto ${id}</h1>

                <p class="detalle-precio">

                    $10.000

                </p>

                <p class="detalle-descripcion">

                    Este producto fue seleccionado por su calidad,
                    diseño y excelente relación precio-beneficio.
                    Ideal para uso diario o para regalar.

                </p>

                <div class="detalle-stock">

                    ✔ Stock disponible

                </div>

                <button
                    class="btn-agregar-carrito">

                    Agregar al carrito

                </button>

                <button
                    class="btn-seguir-comprando">

                    Seguir comprando

                </button>

            </div>

        </div>

    </section>

    `;

}