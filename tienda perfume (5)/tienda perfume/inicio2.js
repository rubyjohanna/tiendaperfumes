// mover al catálogo desde el botón principal
window.scrollToCatalogo = window.scrollToCatalogo || function () {
    const catalogo = document.getElementById('catalogo');

    if (catalogo) {
        catalogo.scrollIntoView({ behavior: 'auto' });
    }
};


// esperar a que cargue todo el html
document.addEventListener('DOMContentLoaded', () => {

try {

    // perfumes de diseñador
    const disenador = [
        {
            id: '212',
            nombre: '212 VIP Black',
            img: 'imagenes/diseñador/212 vip black.jpg',
            p5: 100,
            p10: 180,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Una fragancia nocturna, intensa y elegante. Ideal para quienes buscan una presencia sofisticada con carácter moderno.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Especias suaves</li><li>Lavanda</li><li>Ámbar oscuro</li></ul>'
        },
        {
            id: 'adge',
            nombre: 'Acqua Di Gio EDT',
            img: 'imagenes/diseñador/acqua di gio edt.jpg',
            p5: 95,
            p10: 170,
            tipo: 'Eau de Toilette',
            cat: 'Alta Perfumería',
            desc: 'Un clásico fresco, acuático y limpio. Perfecto para uso diario, clima cálido y elegancia sin esfuerzo.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Cítricos</li><li>Notas marinas</li><li>Maderas limpias</li></ul>'
        },
        {
            id: 'adgp',
            nombre: 'Acqua Di Gio Parfum',
            img: 'imagenes/diseñador/acqua di gio parfum.jpg',
            p5: 150,
            p10: 280,
            tipo: 'Parfum',
            cat: 'Alta Perfumería',
            desc: 'Una versión más profunda y refinada del ADN Acqua Di Gio, con carácter marino, elegante y ligeramente ahumado.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Bergamota</li><li>Notas marinas</li><li>Incienso</li></ul>'
        },
        {
            id: 'aet',
            nombre: 'Aether Extrait',
            img: 'imagenes/diseñador/aether extrait.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Extrait de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Una fragancia etérea y moderna, con sensación limpia, elegante y luminosa para quienes buscan algo diferente.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Acordes limpios</li><li>Notas frescas</li><li>Maderas suaves</li></ul>'
        },
        {
            id: 'aqd',
            nombre: 'Aqua Dubai',
            img: 'imagenes/diseñador/aqua dubai.jpg',
            p5: 80,
            p10: 150,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Lujo moderno inspirado en Dubai: fresco en la apertura y sofisticado en el fondo.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Cítricos</li><li>Rosa</li><li>Maderas orientales</li></ul>'
        },
        {
            id: 'aou',
            nombre: 'Art Of Universe',
            img: 'imagenes/diseñador/art of universe.jpg',
            p5: 80,
            p10: 140,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Una composición dramática y envolvente, diseñada para destacar con una estela elegante.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Especias</li><li>Ámbar</li><li>Maderas intensas</li></ul>'
        },
        {
            id: 'bdc',
            nombre: 'Bleu De Chanel Parfum',
            img: 'imagenes/diseñador/bleu de chanel parfum.jpg',
            p5: 210,
            p10: 400,
            tipo: 'Parfum',
            cat: 'Alta Perfumería',
            desc: 'Elegancia masculina atemporal. Una fragancia refinada, limpia y profunda con acabado amaderado premium.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Cítricos</li><li>Jengibre</li><li>Sándalo</li></ul>'
        },
        {
            id: 'cg',
            nombre: 'Coach Green',
            img: 'imagenes/diseñador/coach green.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Eau de Toilette',
            cat: 'Alta Perfumería',
            desc: 'Fresco, verde y casual. Ideal para días activos y una sensación limpia con personalidad.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Notas verdes</li><li>Cítricos</li><li>Vetiver</li></ul>'
        },
        {
            id: 'ive',
            nombre: 'Invictus Victory Elixir',
            img: 'imagenes/diseñador/invictus victory elixir.jpg',
            p5: 150,
            p10: 260,
            tipo: 'Parfum Elixir',
            cat: 'Alta Perfumería',
            desc: 'Una fragancia intensa, dulce y poderosa con presencia nocturna y gran duración.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Vainilla</li><li>Ámbar</li><li>Maderas intensas</li></ul>'
        },
        {
            id: 'lat',
            nombre: 'Khamrah',
            img: 'imagenes/diseñador/khamrah.jpg',
            p5: 80,
            p10: 140,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Dulce, especiado y envolvente. Una opción perfecta para clima fresco y noches especiales.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Canela</li><li>Vainilla</li><li>Ámbar</li></ul>'
        },
        {
            id: 'lbp',
            nombre: 'Le Beau Le Parfum',
            img: 'imagenes/diseñador/le beau le parfum.jpg',
            p5: 200,
            p10: 360,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Tropical, sensual y amaderado. Una fragancia elegante con un toque exótico muy distintivo.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Coco</li><li>Vainilla</li><li>Maderas</li></ul>'
        },
        {
            id: 'lme',
            nombre: 'Le Male Elixir',
            img: 'imagenes/diseñador/le male elixir.jpg',
            p5: 200,
            p10: 360,
            tipo: 'Elixir',
            cat: 'Alta Perfumería',
            desc: 'Intenso, dulce y seductor. Una versión profunda con gran proyección y presencia.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Lavanda</li><li>Miel</li><li>Vainilla</li></ul>'
        },
        {
            id: 'ysl',
            nombre: 'Y Yves Saint Laurent',
            img: 'imagenes/diseñador/y yves saint laurent.jpg',
            p5: 200,
            p10: 360,
            tipo: 'Eau de Parfum',
            cat: 'Alta Perfumería',
            desc: 'Moderno, limpio y versátil. Una fragancia elegante para uso diario y ocasiones especiales.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Manzana</li><li>Jengibre</li><li>Cedro</li></ul>'
        }
    ];

    // perfumes árabes
    const arabes = [
        {
            id: '9amd',
            nombre: '9AM Dive',
            img: 'imagenes/arabes/9am dive.jpg',
            p5: 90,
            p10: 150,
            tipo: 'Eau de Toilette',
            cat: 'Perfumería Árabe',
            desc: 'Fresco, acuático y energético. Ideal para comenzar el día con una fragancia limpia y moderna.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Pomelo</li><li>Notas acuáticas</li><li>Cedro</li></ul>'
        },
        {
            id: '9pmr',
            nombre: '9PM Rebel',
            img: 'imagenes/arabes/9pm rebel.jpg',
            p5: 90,
            p10: 150,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Una fragancia rebelde, dulce y nocturna con personalidad intensa.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Especias</li><li>Frutas dulces</li><li>Maderas</li></ul>'
        },
        {
            id: '9pm',
            nombre: '9PM',
            img: 'imagenes/arabes/9pm.jpg',
            p5: 80,
            p10: 140,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Dulce, juvenil y seductor. Una fragancia ideal para noche, salidas y clima fresco.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Manzana</li><li>Canela</li><li>Vainilla</li></ul>'
        },
        {
            id: 'ha',
            nombre: 'Hawas Atlantis',
            img: 'imagenes/arabes/hawas atlantis.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Acuático, fresco y magnético, con una vibra marina elegante.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Notas marinas</li><li>Bergamota</li><li>Almizcle</li></ul>'
        },
        {
            id: 'hi',
            nombre: 'Hawas Kobra',
            img: 'imagenes/arabes/hawas kobra.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Fresco, helado y vibrante. Ideal para días cálidos y uso diario.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Cítricos fríos</li><li>Acordes acuáticos</li><li>Maderas limpias</li></ul>'
        },
        {
            id: 'nr',
            nombre: 'Nitro Red',
            img: 'imagenes/arabes/nitro red.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Dulce, frutal y potente. Una fragancia llamativa con energía intensa.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Frutas rojas</li><li>Especias</li><li>Ámbar</li></ul>'
        },
        {
            id: 'oh',
            nombre: 'Odyssey Home',
            img: 'imagenes/arabes/odyssey home.jpg',
            p5: 60,
            p10: 100,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Oriental, especiado y elegante. Una fragancia profunda con estilo árabe clásico.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Especias</li><li>Incienso</li><li>Oud suave</li></ul>'
        },
        {
            id: 'oms',
            nombre: 'Odyssey Mandarin Sky',
            img: 'imagenes/arabes/odyssey mandarin sky.jpg',
            p5: 70,
            p10: 120,
            tipo: 'Eau de Parfum',
            cat: 'Perfumería Árabe',
            desc: 'Cítrico, brillante y envolvente. Una fragancia árabe moderna con salida fresca y fondo elegante.',
            notas: '<strong>Perfil olfativo</strong><ul><li>Mandarina</li><li>Néroli</li><li>Sándalo</li></ul>'
        }
    ];

        // perfumes completos
    const completos = [
        {
            id:'full-oms',

            nombre:'Odyssey Mandarin Sky · Frasco Completo',

            img:'imagenes/completos/odyssey mandarin sky.jpg',

            p5:899,

            p10:1299,

            size5:'50 ml',

            size10:'100 ml',

            tipo:'Frasco Completo',

            cat:'Perfumes Completos',

            desc:'Odyssey Mandarin Sky en presentación completa para quienes desean vivir la experiencia completa de una fragancia cítrica, moderna y elegante.',

            notas:`
                <strong>Perfil olfativo</strong>

                <ul>
                    <li>Mandarina</li>
                    <li>Notas florales frescas</li>
                    <li>Sándalo y almizcle</li>
                </ul>
            `
        }
    ];


    // juntar todos los perfumes
    const todos = [
        ...disenador,
        ...arabes,
        ...completos
    ];


    // buscador de perfumes
    function filtrarCatalogo(query = '') {

        const q = query.trim().toLowerCase();

        document.querySelectorAll('.no-results')
            .forEach(el => el.remove());


        ['gridDisenador','gridArabes','gridCompletos']
            .forEach(gridId => {

                const grid = document.getElementById(gridId);

                let visibles = 0;


                grid.querySelectorAll('.card')
                    .forEach(card => {

                        const data = card.dataset.search || '';

                        const match = !q || data.includes(q);

                        card.style.display = match ? '' : 'none';

                        if(match) visibles++;
                    });


                // mensaje cuando no hay resultados
                if(q && visibles === 0){

                    const msg = document.createElement('div');

                    msg.className = 'no-results';

                    msg.textContent = 'Sin resultados en esta sección';

                    grid.appendChild(msg);
                }
            });
    }


    // crear cards de perfumes
    function crearCard(p) {

        const c = document.createElement('article');

        c.className = 'card visible';


        // datos usados por el buscador
        c.dataset.search = `
            ${p.nombre}
            ${p.tipo}
            ${p.cat}
            ${p.desc || ''}
        `.toLowerCase();


        c.innerHTML = `
            <div class="card-img">

                <img 
                    src="${p.img}" 
                    alt="${p.nombre}"
                    onerror="this.style.display='none'"
                >

                <div class="card-overlay">
                    <span class="co-txt">
                        Ver fragancia
                    </span>
                </div>

            </div>

            <div class="card-body">

                <h3 class="card-name">
                    ${p.nombre}
                </h3>

                <div class="card-div"></div>

                <div class="card-prices">

                    <div class="price-item">

                        <span class="price-ml">
                            ${p.size5 || '5 ml'}
                        </span>

                        <span class="price-val">
                            $${p.p5}
                        </span>

                    </div>

                    <div class="price-sep"></div>

                    <div class="price-item">

                        <span class="price-ml">
                            ${p.size10 || '10 ml'}
                        </span>

                        <span class="price-val">
                            $${p.p10}
                        </span>

                    </div>

                </div>

            </div>
        `;


        // abrir detalle del perfume
        c.addEventListener('click', () => abrirDetalle(p, c));

        return c;
    }


    // agregar perfumes de diseñador
    disenador.forEach(p => {

        document
            .getElementById('gridDisenador')
            .appendChild(crearCard(p));

    });


    // agregar perfumes árabes
    arabes.forEach(p => {

        document
            .getElementById('gridArabes')
            .appendChild(crearCard(p));

    });


    // agregar perfumes completos
    completos.forEach(p => {

        document
            .getElementById('gridCompletos')
            .appendChild(crearCard(p));

    });


    // detectar lo que escribe el usuario
    document
        .getElementById('searchInput')

        .addEventListener('input', e => {

            filtrarCatalogo(e.target.value);

        });


    // animación de aparición
    const revealObs = new IntersectionObserver((entries)=>{

        entries.forEach((e,i)=>{

            if(!e.isIntersecting) return;

            e.target.style.animationDelay = (i*.04)+'s';

            e.target.classList.add('visible');

            revealObs.unobserve(e.target);

        });

    },{
        threshold:.08,
        rootMargin:'0px 0px -40px 0px'
    });


    document
        .querySelectorAll('.card')
        .forEach(c => revealObs.observe(c));


    // guardar perfume abierto
    let productoActivo = null;


    // abrir detalle del perfume
    function abrirDetalle(p, cardEl = null) {

        productoActivo = p;


        // quitar selección anterior
        document
            .querySelectorAll('.card.selected')

            .forEach(card => {
                card.classList.remove('selected');
            });


        // marcar perfume actual
        if(cardEl){

            cardEl.classList.add('selected');

        }


        const ov = document.getElementById('detalleOverlay');


        // llenar información
        document.getElementById('detImg').src = p.img;

        document.getElementById('detImg').alt = p.nombre;

        document.getElementById('detNombre').textContent = p.nombre;

        document.getElementById('detCategoria').textContent = p.cat;

        document.getElementById('detTipo').textContent = p.tipo;

        document.getElementById('tp5').textContent = '$'+p.p5;

        document.getElementById('tp10').textContent = '$'+p.p10;

        document.getElementById('tallaLabel5').textContent = p.size5 || '5 ml';

        document.getElementById('tallaLabel10').textContent = p.size10 || '10 ml';

        document.getElementById('detPrecio').textContent = '$'+p.p5;


        // descripción y notas
        document.getElementById('aDescripcion').innerHTML =
            '<p>'+p.desc+'</p>';

        document.getElementById('aNotas').innerHTML = p.notas;


        // resetear tallas
        document
            .querySelectorAll('.talla-btn')
            .forEach(b => b.classList.remove('activo'));


        document
            .querySelector('.talla-btn[data-ml="5"]')
            .classList.add('activo');


        // perfumes recomendados
        const recs = todos
            .filter(x => x.id !== p.id)
            .sort(() => Math.random() - .5)
            .slice(0,4);


        const rg = document.getElementById('recGrid');

        rg.innerHTML = '';


        recs.forEach(r => {

            const div = document.createElement('div');

            div.className = 'rec-card';


            div.innerHTML = `
                <div class="rec-img">

                    <img 
                        src="${r.img}" 
                        alt="${r.nombre}"
                        onerror="this.style.display='none'"
                    >

                </div>

                <div class="rec-body">

                    <p class="rec-name">
                        ${r.nombre}
                    </p>

                    <div class="rec-div"></div>

                    <span class="rec-price">
                        Desde $${r.p5}
                    </span>

                </div>
            `;


            div.addEventListener('click', () => abrirDetalle(r));

            rg.appendChild(div);
        });


        // cerrar acordeones
        document.querySelectorAll('.acord-item')
            .forEach(ai => {

                ai.classList.remove('open');

                ai.querySelector('.acord-body').style.maxHeight = '0';
            });


        ov.scrollTop = 0;

        ov.classList.add('abierto');

        document.body.style.overflow = 'hidden';
    }


    // cerrar detalle
    function cerrarDetalle() {

        document
            .getElementById('detalleOverlay')
            .classList.remove('abierto');

        document.body.style.overflow = '';
    }


    // botón para volver al catálogo
    document
        .getElementById('detBack')
        .addEventListener('click', cerrarDetalle);

        // cerrar ventanas con escape
    document.addEventListener('keydown', e => {

        if(e.key === 'Escape') {

            cerrarDetalle();

            cerrarCarrito();

            purchaseModal.classList.remove('open');

            closeCheckout();
        }
    });


    // cambiar tamaño del perfume
    document.querySelectorAll('.talla-btn').forEach(btn => {

        btn.addEventListener('click', () => {

            document
                .querySelectorAll('.talla-btn')
                .forEach(b => b.classList.remove('activo'));


            btn.classList.add('activo');


            const ml = btn.dataset.ml;


            if(productoActivo){

                document.getElementById('detPrecio').textContent =
                    '$' + (ml === '5' ? productoActivo.p5 : productoActivo.p10);
            }
        });
    });


    // carrito guardado en el navegador
    let carrito = JSON.parse(
        localStorage.getItem('decantCarrito') || '[]'
    );


    // elementos del carrito y checkout
    const cartPanel = document.getElementById('cartPanel');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const toast = document.getElementById('toast');
    const purchaseModal = document.getElementById('purchaseModal');
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    const checkoutClose = document.getElementById('checkoutClose');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    const successBox = document.getElementById('successBox');
    const paymentStatus = document.getElementById('paymentStatus');
    const paymentContainer = document.getElementById('cardPaymentBrick_container');
    let paymentBrick;
    let bricksBuilder;
    let loadingPayment = false;
    let submittingPayment = false;
    let unresolvedPayment = '';

    // guardar carrito
    function guardarCarrito() {

        localStorage.setItem(
            'decantCarrito',
            JSON.stringify(carrito)
        );
    }


    // dar formato de precio mexicano
    function formatoPrecio(n) {

        return '$' + n.toLocaleString('es-MX');
    }


    // abrir carrito
    function abrirCarrito() {

        cartPanel.classList.add('open');

        cartBackdrop.classList.add('open');
    }


    // cerrar carrito
    function cerrarCarrito() {

        cartPanel.classList.remove('open');

        cartBackdrop.classList.remove('open');
    }


    // mostrar mensaje pequeño
    function mostrarToast(txt) {

        toast.textContent = txt;

        toast.classList.add('show');

        clearTimeout(mostrarToast.t);


        mostrarToast.t = setTimeout(() => {

            toast.classList.remove('show');

        }, 1900);
    }


    // actualizar información del carrito
    function actualizarCarrito() {

        guardarCarrito();


        const totalPiezas = carrito.reduce((s,i) => s + i.cantidad, 0);

        const total = carrito.reduce((s,i) => s + (i.precio * i.cantidad), 0);


        cartCount.textContent = totalPiezas;

        cartCount.classList.toggle('show', totalPiezas > 0);

        cartTotal.textContent = formatoPrecio(total);

        checkoutBtn.disabled = carrito.length === 0;


        // mensaje cuando el carrito está vacío
        if(carrito.length === 0) {

            cartItems.innerHTML = `
                <div class="cart-empty">

                    <div class="empty-gem"></div>

                    <p>Tu carrito está vacío</p>

                    <p>Agrega una fragancia para comenzar</p>

                </div>
            `;

            return;
        }


        // productos dentro del carrito
        cartItems.innerHTML = carrito.map(item => `
            <div class="cart-item" data-key="${item.key}">

                <div class="cart-item-img">

                    <img 
                        src="${item.img}" 
                        alt="${item.nombre}" 
                        onerror="this.style.display='none'"
                    >

                </div>

                <div>

                    <p class="cart-item-name">
                        ${item.nombre}
                    </p>

                    <p class="cart-item-meta">
                        ${item.medida || (item.ml + ' ml')} · ${formatoPrecio(item.precio)} c/u
                    </p>

                    <div class="cart-qty">

                        <button class="qty-btn" data-act="menos">
                            −
                        </button>

                        <span>
                            ${item.cantidad}
                        </span>

                        <button class="qty-btn" data-act="mas">
                            +
                        </button>

                    </div>

                </div>

                <div style="text-align:right">

                    <p class="cart-item-price">
                        ${formatoPrecio(item.precio * item.cantidad)}
                    </p>

                    <button 
                        class="remove-item" 
                        data-act="quitar" 
                        title="Quitar"
                    >
                        ×
                    </button>

                </div>

            </div>
        `).join('');
    }


    // animación de la imagen hacia el carrito
    function animarProductoAlCarrito() {

        const img = document.getElementById('detImg');

        const cartBtn = document.getElementById('openCart');


        if(!img || !img.src || !cartBtn) return;


        const start = img.getBoundingClientRect();

        const end = cartBtn.getBoundingClientRect();

        const fly = img.cloneNode(true);


        fly.className = 'fly-img';

        fly.style.left = start.left + 'px';

        fly.style.top = start.top + 'px';


        document.body.appendChild(fly);


        requestAnimationFrame(() => {

            fly.style.left = end.left + 'px';

            fly.style.top = end.top + 'px';

            fly.style.width = '22px';

            fly.style.height = '22px';

            fly.style.opacity = '.15';

            fly.style.transform = 'rotate(18deg) scale(.45)';
        });


        setTimeout(() => {

            fly.remove();

        }, 780);
    }


    // agregar perfume al carrito
    function agregarAlCarrito() {

        if(!productoActivo) return;


        const talla = document.querySelector('.talla-btn.activo')?.dataset.ml || '5';

        const precio = talla === '5' ? productoActivo.p5 : productoActivo.p10;

        const medida = talla === '5'
            ? (productoActivo.size5 || '5 ml')
            : (productoActivo.size10 || '10 ml');

        const key = productoActivo.id + '-' + talla;

        const existente = carrito.find(i => i.key === key);


        // si ya existe, solo sube cantidad
        if(existente) {

            existente.cantidad += 1;

        } else {

            carrito.push({
                key,
                id: productoActivo.id,
                nombre: productoActivo.nombre,
                img: productoActivo.img,
                ml: talla,
                medida,
                precio,
                cantidad: 1
            });
        }


        actualizarCarrito();

        animarProductoAlCarrito();


        document
            .getElementById('addToCartBtn')
            .classList.add('added');


        setTimeout(() => {

            document
                .getElementById('addToCartBtn')
                .classList.remove('added');

        }, 600);


        cartCount.classList.add('bump');


        setTimeout(() => {

            cartCount.classList.remove('bump');

        }, 450);


        mostrarToast('✦ Agregado al carrito');
    }


    // botones de cantidad dentro del carrito
    cartItems.addEventListener('click', e => {

        const btn = e.target.closest('button');

        if(!btn) return;


        const itemEl = btn.closest('.cart-item');

        if(!itemEl) return;


        const item = carrito.find(i => i.key === itemEl.dataset.key);

        if(!item) return;


        if(btn.dataset.act === 'mas') item.cantidad += 1;

        if(btn.dataset.act === 'menos') item.cantidad -= 1;


        if(btn.dataset.act === 'quitar' || item.cantidad <= 0) {

            carrito = carrito.filter(i => i.key !== item.key);
        }


        actualizarCarrito();
    });


    // clic normal agrega al carrito, doble clic abre checkout
    let addClickTimer = null;


    document.getElementById('addToCartBtn')
        .addEventListener('click', e => {

            if(e.detail === 1) {

                addClickTimer = setTimeout(() => {

                    agregarAlCarrito();

                }, 240);
            }


            if(e.detail === 2) {

                clearTimeout(addClickTimer);

                agregarAlCarrito();

                openCheckout();
            }
        });


    // botones principales del carrito
    document
        .getElementById('openCart')
        .addEventListener('click', abrirCarrito);


    document
        .getElementById('closeCart')
        .addEventListener('click', cerrarCarrito);


    cartBackdrop.addEventListener('click', cerrarCarrito);


    document
        .getElementById('clearCartBtn')
        .addEventListener('click', () => {

            carrito = [];

            actualizarCarrito();

            mostrarToast('Carrito vacío');
        });


    // mostrar resumen del checkout
    function renderCheckout() {

        const total = carrito.reduce((s,i) => s + (i.precio * i.cantidad), 0);

        checkoutTotal.textContent = formatoPrecio(total);


        if(carrito.length === 0) {

            checkoutItems.innerHTML = `
                <div class="checkout-line">
                    <span>Sin productos</span>
                    <strong>$0</strong>
                </div>
            `;

            return;
        }


        checkoutItems.innerHTML = carrito.map(item => `
            <div class="checkout-line">

                <span>
                    ${item.nombre} · ${item.medida || item.ml + " ml"} × ${item.cantidad}
                </span>

                <strong>
                    ${formatoPrecio(item.precio * item.cantidad)}
                </strong>

            </div>
        `).join('');
    }


    async function openCheckout() {
        if (checkoutOverlay.classList.contains('active') || loadingPayment) return;

        if (carrito.length === 0) {
            mostrarToast('Agrega una fragancia primero');
            return;
        }

        cerrarCarrito();
        renderCheckout();
        successBox.classList.remove('active');
        checkoutOverlay.classList.add('active');
        checkoutOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        paymentContainer.hidden = Boolean(unresolvedPayment);
        paymentStatus.textContent = unresolvedPayment;

        if (unresolvedPayment) return;

        const amount = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
        const productos = carrito.map(({ id, ml, cantidad }) => ({ id, ml, cantidad }));
        loadingPayment = true;

        try {
            if (!bricksBuilder) {
                const config = await fetch('/checkout/config');
                const { publicKey } = await config.json();
                if (!config.ok || !publicKey) {
                    paymentStatus.textContent = 'Configura MP_PUBLIC_KEY en .env y reinicia el servidor.';
                    return;
                }
                bricksBuilder = new MercadoPago(publicKey, { locale: 'es-MX' }).bricks();
            }
            paymentBrick = await bricksBuilder.create('cardPayment', paymentContainer.id, {
                initialization: { amount },
                callbacks: {
                    onReady: () => {
                        if (window.MP_DEVICE_SESSION_ID || document.getElementById('mpDeviceSecurity')) return;

                        const securityScript = document.createElement('script');
                        securityScript.id = 'mpDeviceSecurity';
                        securityScript.src = 'https://www.mercadopago.com/v2/security.js';
                        securityScript.setAttribute('view', 'checkout');
                        securityScript.addEventListener('error', () => securityScript.remove(), { once: true });
                        document.head.append(securityScript);
                    },
                    onSubmit: (formData, additionalData) => procesarPago(formData, additionalData, productos),
                    onError: () => {
                        if (!paymentStatus.textContent) {
                            paymentStatus.textContent = 'El formulario de pago encontró un error.';
                        }
                    }
                }
            });
        } catch {
            paymentStatus.textContent = 'No se pudo cargar Mercado Pago. Cierra el checkout e inténtalo de nuevo.';
        } finally {
            loadingPayment = false;
        }
    }

    async function procesarPago(formData, additionalData, productos) {
        if (submittingPayment || unresolvedPayment || paymentContainer.hidden) return;
        if (!checkoutForm.reportValidity()) {
            paymentStatus.textContent = 'Completa los datos de envío.';
            throw new Error('Faltan datos de envío');
        }

        submittingPayment = true;
        paymentStatus.textContent = 'Procesando pago…';

        try {
            const respuesta = await fetch('/process_order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productos,
                    importeMostrado: formData.transaction_amount,
                    deviceId: window.MP_DEVICE_SESSION_ID || document.getElementById('deviceId')?.value,
                    envio: {
                        nombre: document.getElementById('checkoutName').value.trim(),
                        apellido: document.getElementById('checkoutLastName').value.trim(),
                        telefono: document.getElementById('checkoutPhone').value.trim(),
                        direccion: document.getElementById('checkoutAddress').value.trim(),
                        ciudad: document.getElementById('checkoutCity').value.trim()
                    },
                    payer: formData.payer,
                    payment_method: {
                        id: formData.payment_method_id,
                        type: additionalData.paymentTypeId,
                        token: formData.token,
                        installments: formData.installments
                    }
                })
            });

            if (respuesta.status === 404 || respuesta.status === 405) {
                paymentStatus.textContent = 'La ruta /process_order no está disponible. Abre la tienda desde tu servidor.';
                return;
            }

            const { estado, error, ordenId, referencia } = await respuesta.json();
            if (respuesta.status === 400) {
                paymentStatus.textContent = error || 'Revisa los datos del pedido.';
                return;
            }
            if (!respuesta.ok) {
                unresolvedPayment = 'No se pudo confirmar el pago. Verifica el pedido antes de volver a pagar.'
                    + (referencia ? ' Referencia: ' + referencia : '');
                paymentStatus.textContent = unresolvedPayment;
                paymentContainer.hidden = true;
                return;
            }

            switch (estado) {
                case 'aprobado':
                    paymentContainer.hidden = true;
                    paymentStatus.textContent = 'Pago aprobado.';
                    successBox.classList.add('active');
                    carrito = [];
                    actualizarCarrito();
                    checkoutForm.reset();
                    break;
                case 'pendiente':
                    unresolvedPayment = 'Tu pago está pendiente de confirmación.' + (ordenId ? ' Orden: ' + ordenId : '');
                    paymentStatus.textContent = unresolvedPayment;
                    paymentContainer.hidden = true;
                    break;
                case 'rechazado':
                    paymentStatus.textContent = 'El pago fue rechazado. Puedes intentar con otra tarjeta.';
                    break;
                default:
                    throw new Error('Estado de pago desconocido');
            }
        } catch {
            unresolvedPayment = 'No se pudo confirmar el pago. Verifica el estado del pedido antes de volver a pagar.';
            paymentStatus.textContent = unresolvedPayment;
            paymentContainer.hidden = true;
        } finally {
            submittingPayment = false;
        }
    }

    async function closeCheckout() {
        if (!checkoutOverlay.classList.contains('active') || loadingPayment || submittingPayment) return;

        if (paymentBrick) {
            loadingPayment = true;
            try {
                await paymentBrick.unmount();
            } finally {
                paymentBrick = null;
                loadingPayment = false;
            }
        }

        checkoutOverlay.classList.remove('active');
        checkoutOverlay.setAttribute('aria-hidden', 'true');

        if (!document.getElementById('detalleOverlay').classList.contains('abierto')) {
            document.body.style.overflow = '';
        }
    }

    checkoutBtn.addEventListener('click', openCheckout);
    checkoutClose.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', e => {
        if (e.target === checkoutOverlay) closeCheckout();
    });
    checkoutForm.addEventListener('submit', e => e.preventDefault());

    // cerrar modal al dar clic afuera
    purchaseModal.addEventListener('click', e => {

        if(e.target === purchaseModal) {

            purchaseModal.classList.remove('open');
        }
    });


    actualizarCarrito();


    // acordeones de información
    document.querySelectorAll('.acord-btn').forEach(btn => {

        btn.addEventListener('click', () => {

            const item = btn.closest('.acord-item');

            const body = item.querySelector('.acord-body');

            const inner = item.querySelector('.acord-inner');

            const isOpen = item.classList.contains('open');


            // cerrar todos
            document.querySelectorAll('.acord-item').forEach(ai => {

                ai.classList.remove('open');

                ai.querySelector('.acord-body').style.maxHeight = '0';
            });


            // abrir seleccionado
            if(!isOpen) {

                item.classList.add('open');

                body.style.maxHeight = inner.scrollHeight + 40 + 'px';
            }
        });
    });


    // brillo que sigue el cursor en el hero
    const hero = document.querySelector('.hero');

    const cGlow = document.getElementById('cGlow');


    hero.addEventListener('mousemove', e => {

        const r = hero.getBoundingClientRect();

        cGlow.style.left = (e.clientX - r.left) + 'px';

        cGlow.style.top = (e.clientY - r.top) + 'px';
    });


    // partículas decorativas del fondo
    const pc = document.getElementById('parts');


    for(let i = 0; i < 32; i++) {

        const p = document.createElement('div');

        p.className = 'particula';

        p.style.cssText = `
            width:${Math.random() < .3 ? 3 : 2}px;
            height:${Math.random() < .3 ? 3 : 2}px;
            left:${(Math.random() * 100).toFixed(1)}%;
            top:${(Math.random() * 100).toFixed(1)}%;
            --d:${(3 + Math.random() * 5).toFixed(1)}s;
            --dl:${(Math.random() * 7).toFixed(1)}s
        `;

        pc.appendChild(p);
    }


    // cambiar navbar al hacer scroll
    window.addEventListener('scroll', () => {

        document
            .getElementById('mainNav')
            .classList.toggle('scrolled', window.scrollY > 60);

    },{
        passive: true
    });


    // función del botón explorar catálogo
    function scrollToCatalogo() {

        document
            .getElementById('catalogo')
            .scrollIntoView({
                behavior:'auto'
            });
    }


    // brillo al pasar el mouse por las cards
    document.querySelectorAll('.card').forEach(c => {

        c.addEventListener('mousemove', e => {

            const r = c.getBoundingClientRect();

            const x = ((e.clientX - r.left) / r.width) * 100;

            const y = ((e.clientY - r.top) / r.height) * 100;


            c.style.background =
                `radial-gradient(circle at ${x}% ${y}%,#131313 0%,#0e0e0e 60%)`;
        });


        c.addEventListener('mouseleave', () => {

            c.style.background = '';
        });
    });


    // permitir usar el botón del hero
    if (typeof scrollToCatalogo === 'function') {

        window.scrollToCatalogo = scrollToCatalogo;
    }


    console.log('3 Hermanos · catálogo cargado correctamente');

}

catch (error) {

    console.error('Error al cargar inicio.js:', error);


    const grids = [
        'gridDisenador',
        'gridArabes',
        'gridCompletos'
    ];


    grids.forEach(id => {

        const grid = document.getElementById(id);


        if (grid && !grid.children.length) {

            grid.innerHTML = `
                <div class="no-results">
                    No se pudo cargar el catálogo.
                </div>
            `;
        }
    });
}

});