const inst = Vue.createApp({

    created(){
        this.cargarPersonajes();
    },

    data(){
        return{
            personajes: [],
            personajesFiltrados: [],
            seleccionarCategoria: ''
        }
    },

    computed:{
        razasUnicas(){
            const razas = this.personajes.map(personaje => personaje.race);
            return [...new Set(razas)];
        }
    },

    methods:{

        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=60")
            .then(respuesta =>{
                this.personajes = respuesta.data.items;
                this.personajesFiltrados = this.personajes;
            });
        },

        filtrarPorCategoria(categoria){
            this.seleccionarCategoria = categoria;

            if(!categoria){
                this.personajesFiltrados = this.personajes;
            } else {
                this.personajesFiltrados = this.personajes.filter(personaje =>
                    personaje.race === categoria
                );
            }
        },

        mostrarDetalle(personaje){
            alert(
                "Nombre: " + personaje.name +
                "\nGénero: " + personaje.gender +
                "\n\nDescripción:\n" + personaje.description
            );
        }

    }

});

const app = inst.mount("#contenedor");
