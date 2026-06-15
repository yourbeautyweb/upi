function homeView() {

    return `
    
    <section class="home">

        <h1>Destacados..</h1>

        <div class="productos-destacados">

            <div
    class="card producto-card"
    data-id="1">

    <img
                    src="assets/img/productos/mate.jpg"
                    alt="Producto 1"
                    class="producto-img">

                <h2>Mate artesanal</h2>

                <p>$10.000  -  + detalles →</p>


            </div>

            <div
    class="card producto-card"
    data-id="2">

    <img
                    src="assets/img/productos/gorro.jpg"
                    alt="Producto 2"
                    class="producto-img">

                <h2>Sombrero elegante</h2>

                <p>$15.000  -   + detalles →</p>


            </div>

        </div>

        <button id="btnCategorias">

            más productos

        </button>

    </section>

    `;

}