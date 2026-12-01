
const tienda = {
    // Propiedades
    nombre: "Tienda Musical Asturiana",

    ubicacion: {
        ciudad: "Mieres",
        provincia: "Asturias"
    },

    instrumentos: {
        instrumento1: {
            nombre: "Gaita asturiana",
            tipo: "Viento",
            precio: 350
        },

        instrumento2: {
            nombre: "Tambor asturiano",
            tipo: "Percusión",
            precio: 120
        },

        instrumento3: {
            nombre: "Pandereta",
            tipo: "Percusión",
            precio: 35
        }
    },

    // Métodos

    // Mostrar información de un instrumento
    listarInstrumentos: function(nombre) {
        for (let instrumento in this.instrumentos) {
            if (this.instrumentos[instrumento].nombre === nombre) {
                console.log(this.instrumentos[instrumento]);
                return;
            }
        }

        console.log("Instrumento no encontrado");
    },

    // Cambiar el precio de un instrumento
    cambiarPrecio: function(nombre, nuevoPrecio) {
        for (let instrumento in this.instrumentos) {
            if (this.instrumentos[instrumento].nombre === nombre) {
                this.instrumentos[instrumento].precio = nuevoPrecio;
                console.log("Precio actualizado correctamente");
                return;
            }
        }

        console.log("Instrumento no encontrado");
    },

    // Mostrar todos los instrumentos y sus precios
    mostrarInstrumentos: function() {
        for (let instrumento in this.instrumentos) {
            let actual = this.instrumentos[instrumento];

            console.log(
                actual.nombre + " - " + actual.precio + " €"
            );
        }
    },

    // Mostrar ubicación de la tienda
    mostrarUbicacion: function() {
        console.log(
            "La tienda está en " + this.ubicacion.ciudad +
            ", " + this.ubicacion.provincia
        );
    },

    // Agregar un nuevo instrumento
    agregarInstrumento: function(nombre, tipo, precio) {
        let nuevoInstrumento = "instrumento" +
            (Object.keys(this.instrumentos).length + 1);

        this.instrumentos[nuevoInstrumento] = {
            nombre: nombre,
            tipo: tipo,
            precio: precio
        };

        console.log("Instrumento agregado correctamente");
    }
};


// PRUEBAS DE LOS MÉTODOS

tienda.listarInstrumentos("Gaita asturiana");

tienda.cambiarPrecio("Pandereta", 40);

tienda.listarInstrumentos();

tienda.mostrarUbicacion();

tienda.agregarInstrumento("Rabel asturiano", "Cuerda", 180);

tienda.listarInstrumentos();
