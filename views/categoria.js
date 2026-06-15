function categoriaView(slug) {

    const categorias = {

        tecnologia: {
            nombre: "Tecnología"
        },

        hogar: {
            nombre: "Hogar"
        },

        deportes: {
            nombre: "Deportes"
        },

        moda: {
            nombre: "Moda"
        }

    };

    const categoria = categorias[slug];

    return `

   <section>

   <span style="display:none;"><h1>${categoria.nombre}</h1></span>

    <div class="productos-destacados">

        <div
            class="card producto-card"
            data-id="1">

            <img
                src="assets/img/productos/bota.jpg"
                alt="Producto 1"
                class="producto-img">

            <h2>Bota mujer cuero</h2>

            <p>$10.000  - + detalles → </p>

         

        </div>

        <div
            class="card producto-card"
            data-id="2">

            <img
                src="assets/img/productos/gorro.jpg"
                alt="Producto 2"
                class="producto-img">

            <h2>Sombrero elegante</h2>

            <p>$15.000  - + detalles → </p>



        </div>

        <div
            class="card producto-card"
            data-id="3">

            <img
                src="assets/img/productos/mochila.jpg"
                alt="Producto 3"
                class="producto-img">

            <h2>mochila ecologica</h2>

            <p>$20.000  - + detalles → </p>


        </div>

    </div>

</section>

    `;

}