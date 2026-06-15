const app = document.getElementById("app");

function render(view, data = null) {

    app.innerHTML = view(data);

    eventos();

}

render(homeView);

function eventos() {

    const btnCategorias =
        document.getElementById("btnCategorias");

    if(btnCategorias){

        btnCategorias.addEventListener("click", () => {

            render(categoriasView);

        });

    }

    document
    .querySelectorAll('.categoria-btn')
    .forEach(btn => {

        btn.addEventListener('click', () => {

            render(
                categoriaView,
                btn.dataset.slug
            );

        });

    });

    document
    .querySelectorAll('.producto-card')
    .forEach(card => {

        card.addEventListener('click', () => {

            render(
                detalleProductoView,
                card.dataset.id
            );

        });

    });

}