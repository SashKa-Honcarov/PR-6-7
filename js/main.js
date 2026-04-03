var app = new Vue({
    el: '#app',
    data: {
        products: [
            { 
                id: 1, 
                title: "Ананас MD-2", 
                short_text: "Солодкий та соковитий", 
                image: "ananas_0.jpg", 
                desc: "Найпопулярніший сорт у світі з відмінною транспортабельністю." 
            },
            { 
                id: 2, 
                title: "Ананас Cayenne", 
                short_text: "Ідеально для соку", 
                image: "ananas_1.jpg", 
                desc: "Високий вміст соку та приємна кислинка." 
            },
            { 
                id: 3, 
                title: "Ананас Queen", 
                short_text: "Хрусткий та ароматний", 
                image: "ananas_2.jpg", 
                desc: "Менший розмір, насичений солодкий смак." 
            },
            { 
                id: 4, 
                title: "Ананас Red Spanish", 
                short_text: "Стійкий до хвороб", 
                image: "ananas_3.jpg", 
                desc: "Міцна шкірка, світла м'якоть." 
            },
            { 
                id: 5, 
                title: "Ананас Sugarloaf", 
                short_text: "Дуже солодкий", 
                image: "ananas_4.jpg", 
                desc: "Має білу м'якоть та їстівну серцевину. Вирізняється видовженою формою." 
            }
        ],
        product: {},
        btnVisible: 0,
        cart: [],
        contactFields: {
            name: '',
            company: '',
            position: '',
            city: '',
            country: '',
            phone: '',
            email: '',
            type: 'seed-producer',
            specify: '',
            interest: ''
        },
        orderSubmitted: false
    },
    mounted: function() {
        console.log(window.localStorage.getItem('prod'));
        this.getProduct();
        this.checkInCart();
        this.getCart();
    },
    methods: {
        getProduct: function() {
            if (window.location.hash) {
                var id = window.location.hash.replace('#', '');
                if (this.products && this.products.length > 0) {
                    for (var i in this.products) {
                        if (this.products[i] && this.products[i].id && id == this.products[i].id) {
                            this.product = this.products[i];
                        }
                    }
                }
            }
        },
        addToCart: function(id) {
            var cart = [];
            if (window.localStorage.getItem('cart')) {
                cart = window.localStorage.getItem('cart').split(',');
            }
            if (cart.indexOf(String(id)) == -1) {
                cart.push(id);
                window.localStorage.setItem('cart', cart.join(','));
                this.btnVisible = 1;
            }
            window.localStorage.setItem('prod', id);
        },
        checkInCart: function() {
            if (this.product && this.product.id && window.localStorage.getItem('cart')) {
                if (window.localStorage.getItem('cart').split(',').indexOf(String(this.product.id)) != -1) {
                    this.btnVisible = 1;
                }
            }
        },
        getCart: function() {
            var savedCart = window.localStorage.getItem('cart');
            if (savedCart) {
                var cartIds = savedCart.split(',');
                var tempCart = []; // Створюємо тимчасовий масив

                for (var i = 0; i < cartIds.length; i++) {
                    for (var j = 0; j < this.products.length; j++) {
                        // Використовуємо String() та trim() для 100% надійного порівняння
                        if (String(cartIds[i]).trim() === String(this.products[j].id)) {
                            tempCart.push(this.products[j]);
                        }
                    }
                }

                // Присвоюємо готовий масив. Це гарантовано тригерить реактивність Vue!
                this.cart = tempCart; 
                console.log("Товари в кошику:", this.cart); // Виводимо в консоль для перевірки
            }
        },
        removeFromCart: function(id) {
            var cartIds = window.localStorage.getItem('cart').split(',');
            var index = cartIds.indexOf(String(id));
            if (index !== -1) {
                cartIds.splice(index, 1);
                if (cartIds.length > 0) {
                    window.localStorage.setItem('cart', cartIds.join(','));
                } else {
                    window.localStorage.removeItem('cart');
                }
            }
            for (var i = 0; i < this.cart.length; i++) {
                if (this.cart[i].id == id) {
                    this.cart.splice(i, 1);
                    break;
                }
            }
        },
        makeOrder: function() {
            this.orderSubmitted = true;
            this.cart = [];
            window.localStorage.removeItem('cart');
            window.localStorage.removeItem('prod');
        }
    }
});