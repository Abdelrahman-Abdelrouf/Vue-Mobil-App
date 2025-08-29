const app = Vue.createApp({

    data () {
        return {
            product:' Mobile',
            brand: 'Vivo V50',
            desc : 'Step into the future with the new Vivo V50 5G 12G/256GB',
            inStock: false,
            mandatory :40,
            cart:0,
            note:'Note : when  mandatory === 0 the Add to cart button does not work anymore',
            image : 'images/blue-vivo50.png',
            mobiles:[
                {
                    src:'images/blue-vivo50.png',
                    alt:'Vivo V50 Blue',
                    color:'#002A7A'
                },
                {
                    src:'images/gray-vivo50.png',
                    alt:'Vivo V50 Gray',
                    color:'Gray'
                },
                {
                    src:'images/red-vivo50.png',
                    alt:'Vivo V50 Red',
                    color:'#89525E'
                },
                {
                    src:'images/violet-vivo50.png',
                    alt:'Vivo V50 Violet',
                    color:'#A29FE0'
                }
            ],

            features: ['5G', '12GB RAM', '256GB Storage','3D Curved AMOLED 120Hz Display','50MP ZEISS Camera',' IP69 Certified'],
        }
    },

    methods:{
        updateImage(mobileImage){
            this.mobiles.forEach(mobile => {
                if(mobile.src === mobileImage){
                    this.image = mobile.src
                }
            })
        },
        addToCart(){
            this.cart += 1
        },

    },


    computed:{
        title(){
            return this.brand+ ' - ' + this.product
        },
        

    },


    watch:{

    },
});

app.mount("#app")