const enterButton = document.getElementById("enter");
const music = document.getElementById("music");

const petalLayer = document.getElementById("petalLayer");
const sparkleLayer = document.getElementById("sparkleLayer");

const intro = document.querySelector(".intro");
const garden = document.querySelector(".garden");

let started = false;


// ========================================
// 🌸 CREAR PÉTALO
// ========================================

function createPetal(strong = false) {

    const petal = document.createElement("div");
    petal.className = "petal";

    const size = Math.random() * 14 + 9;

    const startX = Math.random() * 100;
    const drift = Math.random() * 300 - 150;

    const duration = strong
        ? Math.random() * 2.5 + 2
        : Math.random() * 5 + 5;

    const rotation = Math.random() * 360;
    const finalRotation = rotation + Math.random() * 600;

    petal.style.left = `${startX}%`;

    petal.style.setProperty("--size", `${size}px`);
    petal.style.setProperty("--duration", `${duration}s`);
    petal.style.setProperty("--drift", `${drift}px`);
    petal.style.setProperty("--rotation", `${rotation}deg`);
    petal.style.setProperty("--endRotation", `${finalRotation}deg`);

    petalLayer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000 + 500);
}


// ========================================
// ✨ DESTELLO
// ========================================

function createSparkle() {

    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";

    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 90}%`;

    sparkleLayer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1800);
}


// ========================================
// 🌹 ENTRAR
// ========================================

enterButton.addEventListener("click", () => {

    if (started) return;

    started = true;

    // La canción comienza aquí
    music.volume = 0.4;
    music.play().catch(() => {});


    // ------------------------------------
    // 0.0s — desaparece suavemente el botón
    // ------------------------------------

    enterButton.style.transition = "1s ease";
    enterButton.style.opacity = "0";
    enterButton.style.transform = "translateY(15px)";


    // ------------------------------------
    // 0.4s — empieza a moverse el jardín
    // ------------------------------------

    setTimeout(() => {

        garden.classList.add("romantic-wind");

    }, 400);


    // ------------------------------------
    // 0.8s — primeros pétalos
    // ------------------------------------

    setTimeout(() => {

        for (let i = 0; i < 12; i++) {

            setTimeout(() => {
                createPetal();
            }, i * 100);

        }

    }, 800);


    // ------------------------------------
    // 1.5s — aparecen pequeñas luces
    // ------------------------------------

    setTimeout(() => {

        for (let i = 0; i < 8; i++) {

            setTimeout(() => {
                createSparkle();
            }, i * 130);

        }

    }, 1500);


    // ------------------------------------
    // 2.0s — comienza la lluvia fuerte
    // ------------------------------------

    setTimeout(() => {

        for (let i = 0; i < 45; i++) {

            setTimeout(() => {
                createPetal(true);
            }, i * 35);

        }

    }, 2000);


    // ------------------------------------
    // 2.8s — ELI desaparece entre pétalos
    // ------------------------------------

    setTimeout(() => {

        intro.style.transition =
            "opacity 1.5s ease, transform 1.5s ease";

        intro.style.opacity = "0";
        intro.style.transform = "scale(1.08)";

    }, 2800);


    // ------------------------------------
    // 3.5s — último remolino
    // ------------------------------------

    setTimeout(() => {

        for (let i = 0; i < 30; i++) {

            setTimeout(() => {
                createPetal(true);
            }, i * 25);

        }

    }, 3500);


    // ------------------------------------
    // 4.5s — transición
    // ------------------------------------

    setTimeout(() => {

        const flash = document.createElement("div");
        flash.className = "romantic-flash";

        document.body.appendChild(flash);

        setTimeout(() => {
            flash.remove();
        }, 1200);

    }, 4500);


    // ------------------------------------
    // 5.2s — SIGUIENTE ESCENA
    // ------------------------------------

    setTimeout(() => {

        showFirstChapter();

    }, 5200);

});


// ========================================
// 📖 PRIMER CAPÍTULO
// ========================================

function showFirstChapter() {

    const chapter = document.createElement("div");

    chapter.className = "first-chapter";

    chapter.innerHTML = `
        <div class="chapter-content">

            <div class="chapter-small">
                P A R A &nbsp; E L I
            </div>

            <div class="chapter-line"></div>

            <h2 class="animated-title">
                <span>Te</span>
                <span>Amo</span>
                <span>3 millones...</span>
            </h2>

            <p class="chapter-subtitle">
               Para la niña que alegra mis dias.
            </p>

            <button class="heart-button" aria-label="Abrir corazón">
                ♡
            </button>

            <div class="hidden-message">

                <div class="message-line"></div>

                <p>
                    eres lo mas bonito de mi dia a dia...
                </p>

                <h3>
                    y me siento tan feliz de estar a tu lado.
                </h3>

                <span class="little-rose">🌹</span>

                <button class="continue-button">
                    CONTINUAR
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(chapter);

    requestAnimationFrame(() => {
        chapter.classList.add("visible");
    });


    // ❤️ CORAZÓN

    const heart = chapter.querySelector(".heart-button");
    const hiddenMessage = chapter.querySelector(".hidden-message");

    heart.addEventListener("click", () => {

        if (heart.classList.contains("opened")) return;

        heart.classList.add("opened");

        for (let i = 0; i < 24; i++) {

            const petal = document.createElement("span");

            petal.className = "heart-petal";

            const angle = Math.random() * 360;
            const distance = Math.random() * 130 + 70;

            petal.style.setProperty("--angle", `${angle}deg`);
            petal.style.setProperty("--distance", `${distance}px`);

            heart.appendChild(petal);
        }

        setTimeout(() => {
            hiddenMessage.classList.add("revealed");
        }, 800);

    });


    // ➜ CONTINUAR

    const continueButton =
        chapter.querySelector(".continue-button");

    continueButton.addEventListener("click", () => {

        chapter.classList.add("leaving");

        setTimeout(() => {

            chapter.remove();

            showMemoryIntro();

        }, 1200);

    });

}
function showMemoryIntro() {

    const memoryIntro = document.createElement("div");

    memoryIntro.className = "memory-intro";

    memoryIntro.innerHTML = `

        <div class="night-stars"></div>

        <div class="memory-intro-content">

            <div class="moon">☾</div>

            <p class="memory-small">
                SIGAMOS
            </p>

            <h2>
                Quiero mostrarte<br>
                algo.
            </h2>

            <p class="memory-description">
                Las cosas pasan por algo dicen...
                <br>
                y tu fuiste lo mejor que me pudo aver pasado
            </p>

            <button class="open-memories">
                ABRIR NUESTROS RECUERDOS
                <span>♡</span>
            </button>

        </div>

    `;

    document.body.appendChild(memoryIntro);

    requestAnimationFrame(() => {
        memoryIntro.classList.add("visible");
    });


    const openButton =
        memoryIntro.querySelector(".open-memories");

    openButton.addEventListener("click", () => {

        memoryIntro.classList.add("closing");

        setTimeout(() => {

            memoryIntro.remove();

            showMemories();

        }, 1200);

    });

}
function showMemories() {

    const memories = [

        {
            foto: "fotos/recuerdo1.jpeg",
            fecha: "NUESTRAS PRIMERAS SALIDAS",
            texto: "Al irte conociendo, me fue mas dificil no enamorarme <br> de ti, y donde quedo lo de solo amigos?"
        },

        {
            foto: "fotos/recuerdo2.jpeg",
            fecha: "LA FIESTA",
            texto: "En este momento supe compleamente que estaba enamorado de ti <br> supe que estaba completamente perdido y rendido hacia ti <br> cuando te di ese beso en el cachete, te saliste del cuarto <br> tan emocionada y me hizo sentir tan feliz "
        },

        {
            foto: "fotos/recuerdo3.jpeg",
            fecha: "PUEDO SER TU NOVIO?",
            texto: "Aqui comenzo nuestra gran historia de amor <br> me senti tan nervioso, queria proponertelo de una forma que jamas lo hubiera hecho <br> y asi fue, me arrodille ante ti y felizmente me dijiste que si <br> con mis ultimos pesitos logre comprarte unas flores  "
        },

        {
            foto: "fotos/recuerdo4.jpeg",
            fecha: "EL GRAN SECRETO",
            texto: "Cuando teniamos que ocultarnos porque los papas no sabian <br> que la niña ya tenia novio, jaja es chistoso ahora porque <br> lo ocultamos y todo pero reaccionaron de la forma mas tranquila recuerdo <br> aunque nunca fuimos nmuy discretos"
        },

        {
            foto: "fotos/recuerdo5.jpeg",
            fecha: "VERGEL",
            texto: "Fuimos al vergel en un dia lluvioso, muriendonos de frio y todo pero que tal el agua? jaja <br> nos arrepentimos al final de aver ido "
        },

        {
            foto: "fotos/recuerdo6.jpeg",
            fecha: "TE AMO",
            texto: "Y sabes algo... te amo como no tienes idea, eres lo mas lindo que me pudo aver pasado <br> y no lo digo a la ligera todo este tiempo de principio hasta hoy me hace muy feliz <br> tenerte conmigo, tus besos, tus abrazos, <br> el simple hecho de que estes conmigo me hace muy feliz"
        },

        {
            foto: "fotos/recuerdo7.jpeg",
            fecha: "JUNTOS",
            texto: "Pasamos la primera navidad juntos, y que tal año nuevo? <br> iniciamos juntos este año y lo terminaremos juntos tambien "
        },

        {
            foto: "fotos/recuerdo8.jpeg",
            fecha: "PARA RECORDAR",
            texto: "Cada salida, cada momento es algo demasiado valioso para mi <br> que atesorare toda la vida "
        },

        {
            foto: "fotos/recuerdo9.jpeg",
            fecha: "UN MOMENTO BONITO",
            texto: "Tu cumpleaños, te veias tan linda, tan bonita, tan perfecta <br> y no me malinterpretes porque se que lo haras <br> siempre estas perfecta, bella, hermosa <br> como te amo"
        },


    ];


    const memoriesPage = document.createElement("div");

    memoriesPage.className = "memories-page";

    memoriesPage.innerHTML = `

        <div class="memory-background"></div>

        <div class="memories-header">

            <p>EL ÁLBUM DE NOSOTROS</p>

            <h2>
                Algunos recuerdos...
            </h2>

            <span>
                Toca una fotografía.
            </span>

        </div>

        <div class="photos-container"></div>

        <div class="memory-counter">
            <span id="openedCount">0</span> / 9
        </div>

        <div class="memory-heart-final">
            ♡
        </div>

    `;

    document.body.appendChild(memoriesPage);


    requestAnimationFrame(() => {
        memoriesPage.classList.add("visible");
    });


    const container =
        memoriesPage.querySelector(".photos-container");

    let opened = 0;


    // Crear las 10 fotografías

    memories.forEach((memory, index) => {

        const photo = document.createElement("button");

        photo.className = "floating-photo";

        photo.style.setProperty(
            "--delay",
            `${index * 0.12}s`
        );

       const heartPositions = [
    { x: 40, y: 32, r: -8 },
    { x: 60, y: 32, r: 8 },

    { x: 33, y: 41, r: -6 },
    { x: 67, y: 41, r: 6 },

    { x: 32, y: 51, r: -8 },
    { x: 68, y: 51, r: 8 },

    { x: 40, y: 58, r: -5 },
    { x: 60, y: 58, r: 5 },

    { x: 50, y: 68, r: 0 }
];

const position = heartPositions[index];

photo.style.setProperty("--x", `${position.x}%`);
photo.style.setProperty("--y", `${position.y}%`);
photo.style.setProperty("--rotation", `${position.r}deg`);


        photo.innerHTML = `

            <img
                src="${memory.foto}"
                alt="Recuerdo ${index + 1}"
            >

            <span class="photo-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

        `;


        container.appendChild(photo);


        photo.addEventListener("click", () => {

            openMemory(
                memory,
                memoriesPage
            );


            if (!photo.classList.contains("visited")) {

                photo.classList.add("visited");

                opened++;
                checkMemoriesComplete();
                heartButton.addEventListener("click", () => {

    if (opened < 9) return;

    heartButton.classList.add("hidden");

    memoriesPage.classList.add("forming-heart");

    const photos =
        memoriesPage.querySelectorAll(".floating-photo");


    // Posiciones exactas para formar el corazón
    const heartPositions = [

        // arriba izquierda
        {
            x: 40,
            y: 30,
            r: -8
        },

        // arriba derecha
        {
            x: 60,
            y: 30,
            r: 8
        },

        // izquierda
        {
            x: 34,
            y: 40,
            r: -5
        },

        // centro izquierda
        {
            x: 44,
            y: 40,
            r: 3
        },

        // centro derecha
        {
            x: 56,
            y: 40,
            r: -3
        },

        // derecha
        {
            x: 66,
            y: 40,
            r: 5
        },

        // abajo izquierda
        {
            x: 42,
            y: 51,
            r: -5
        },

        // abajo derecha
        {
            x: 58,
            y: 51,
            r: 5
        },

        // punta
        {
            x: 50,
            y: 62,
            r: 0
        }

    ];


    photos.forEach((photo, index) => {

        const position =
            heartPositions[index];

        photo.classList.add("heart-photo");

       photo.style.setProperty(
    "--heart-x",
    `${position.x}%`
);

photo.style.setProperty(
    "--heart-y",
    `${position.y}%`
);

        photo.style.setProperty(
            "--heart-rotation",
            `${position.r}deg`
        );

        photo.style.setProperty(
            "--heart-delay",
            `${index * 0.12}s`
        );

    });


    // Mostrar mensaje después de formar el corazón

    setTimeout(() => {

        const message =
            document.createElement("div");

        message.className =
            "heart-message";

        message.innerHTML = `

            <p>
                9 recuerdos...
            </p>

            <h2>
                y todavía nos quedan
                muchos por crear.
            </h2>

            <button class="letter-next">
                CONTINUAR
                <span>→</span>
            </button>

        `;

        memoriesPage.appendChild(message);


        requestAnimationFrame(() => {

            message.classList.add("show");

        });


        // Ir a la carta

        message
            .querySelector(".letter-next")
            .addEventListener("click", () => {

                memoriesPage.classList.add("leaving");

                setTimeout(() => {

                    memoriesPage.remove();

                    showLetter();

                }, 1000);

            });

    }, 3500);

});

                memoriesPage.querySelector(
                    "#openedCount"
                ).textContent = opened;

            }

        });

    });
// ========================================
// ❤️ CORAZÓN DE RECUERDOS
// ========================================

const heartButton = document.createElement("button");

heartButton.className = "memory-heart-final";

heartButton.innerHTML = `
    <span>♡</span>
    <small>ver nuestra historia</small>
`;

memoriesPage.appendChild(heartButton);


// Al principio está bloqueado
heartButton.style.opacity = "0";
heartButton.style.pointerEvents = "none";


// Cuando se abran las 9 fotos
function checkMemoriesComplete() {

    if (opened >= 9) {

        heartButton.classList.add("ready");

        heartButton.style.pointerEvents = "auto";

    }

}

    // ❤️ Corazón final

    const finalHeart =
        memoriesPage.querySelector(".memory-heart-final");

    finalHeart.addEventListener("click", () => {

        if (opened < 9) {

            finalHeart.classList.add("not-ready");

            setTimeout(() => {
                finalHeart.classList.remove("not-ready");
            }, 500);

            return;

        }

        memoriesPage.classList.add("complete");

    });

}
function openMemory(memory, page) {

    const viewer = document.createElement("div");

    viewer.className = "memory-viewer";

    viewer.innerHTML = `

        <button class="close-memory" aria-label="Cerrar">
            ×
        </button>

        <div class="memory-view">

            <div class="memory-photo">

                <img
                    src="${memory.foto}"
                    alt="Fotografía de nuestro recuerdo"
                >

            </div>

            <div class="memory-text">

                <p>
                    ${memory.fecha}
                </p>

                <div class="memory-divider"></div>

                <h3>
                    ${memory.texto}
                </h3>

                <span>♡</span>

                <button class="back-memories">
                    VOLVER A LOS RECUERDOS
                </button>

            </div>

        </div>

    `;

    page.appendChild(viewer);


    // Animación de entrada
    requestAnimationFrame(() => {
        viewer.classList.add("visible");
    });


    // =====================================
    // CERRAR
    // =====================================

    function closeMemory() {

        viewer.classList.remove("visible");

        setTimeout(() => {

            if (viewer.parentNode) {
                viewer.remove();
            }

        }, 600);

    }


    // Botón X
    viewer
        .querySelector(".close-memory")
        .addEventListener("click", closeMemory);


    // Botón volver
    viewer
        .querySelector(".back-memories")
        .addEventListener("click", closeMemory);


    // Tocar fuera de la foto
    viewer.addEventListener("click", (event) => {

        if (event.target === viewer) {
            closeMemory();
        }

    });


    // ESC en computadora
    document.addEventListener(
        "keydown",
        function escapeMemory(event) {

            if (event.key === "Escape") {

                closeMemory();

                document.removeEventListener(
                    "keydown",
                    escapeMemory
                );

            }

        }
    );

}
function showLetter() {

    const letterPage = document.createElement("div");

    letterPage.className = "letter-page";

    letterPage.innerHTML = `

        <div class="letter-stars"></div>

        <!-- INTRO -->

        <div class="letter-intro">

            <p class="letter-kicker">
                PARA TI
            </p>

            <h2>
                Hay algo que<br>
                quiero decirte...
            </h2>

            <div class="envelope">

                <div class="envelope-back"></div>

                <div class="envelope-paper">
                    ♥
                </div>

                <div class="envelope-flap"></div>

            </div>

            <button class="open-letter">
                ABRIR
            </button>

        </div>


        <!-- CARTA -->

        <div class="letter-reading">

            <div class="paper">

                <div class="paper-top">
                    ✦
                </div>

                <h2>Mi niña,</h2>

                <div class="letter-text"></div>

                <div class="letter-signature">

                    <span>Con todo mi amor,</span>

                    <strong>
                        Yerik
                    </strong>

                </div>

                <button class="letter-heart">
                    ♡
                </button>

            </div>

        </div>


        <!-- FINAL -->

        <div class="letter-ending">

            <p>
                Y esto apenas es una pequeña parte
                de todo lo que quiero vivir contigo.
            </p>

            <button class="letter-finish">
                ♥
            </button>

        </div>

    `;

    document.body.appendChild(letterPage);

    requestAnimationFrame(() => {

        letterPage.classList.add("visible");

    });


    const envelope =
        letterPage.querySelector(".envelope");

    const openButton =
        letterPage.querySelector(".open-letter");

    const intro =
        letterPage.querySelector(".letter-intro");

    const reading =
        letterPage.querySelector(".letter-reading");

    const letterText =
        letterPage.querySelector(".letter-text");

    const letterHeart =
        letterPage.querySelector(".letter-heart");

    const ending =
        letterPage.querySelector(".letter-ending");


    // =====================================
    // ✉️ ABRIR CARTA
    // =====================================

    openButton.addEventListener("click", () => {

        envelope.classList.add("opened");

        openButton.classList.add("pressed");

        setTimeout(() => {

            intro.classList.add("hide");

        }, 900);


        setTimeout(() => {

            reading.classList.add("show");

            writeLetter(letterText);

        }, 1500);

    });


    // =====================================
    // ❤️ CORAZÓN DE LA CARTA
    // =====================================

    letterHeart.addEventListener("click", () => {

        letterHeart.classList.add("heart-opened");

        setTimeout(() => {

            ending.classList.add("show");

        }, 900);

    });

}
function writeLetter(element) {

    const carta = `
Mi Niña
No soy mucho de hacer esto pero lo quise hacer por que si
si te soy completamente sincero me tienes bien enamorado
me tiene loco tu sonrisa, esos ojitos tan bellos, esa forma de ser tan linda
adoro el trato que me tienes, siempre cuidandome y apoyandome con todo
mi niña quisiera expresarte todo en una sola carta pero no se puede es demasiado
complicado debido a que las palabras no alcanzan, pero aqui voy...
Hermosa, te quiero agradecer por seguir conmigo despues de tanto tiempo
no lo digo por decir pero quiero una vida a tu lado, quiero permanecer contigo
en las buenas y malas, tengo tantos planes contigo que de verdad no me veo un futuro donde no estes tu, te adoro
me encantas, te amo como no tienes idea, me siento feliz contigo en mi vida y no exagero, ahorita la idea de casarnos
y otras suenan muy alocadas por el momento, pero me gustaria lograrlas en algun momento, quiero poder viajar a tu lado y
al final de cuentas podernos casar algun dia, porque si te soy honesto, estoy completamente seguro con la mujer con la que estoy
y estoy tan seguro que contigo me quiero casar, habran problemas muchas discuciones pero como toda relacion,
pero no te dejare nunca sola, estes mas molesta conmigo ire a tu lado a donde sea y arreglaremos las cosas en algun momento,
tal vez no al instante pero no me rendire, no pienso perder esto lindo que tenemos, porque entre mis prioridades entras tu 
te convertiste en una gran parte de mi mundo, contigo he aprendido tantas cosas lindas,
te amo infinitamente y eso no es un secreto, gracias por estar en mi vida gracias por este año y 4 meses 
me has hecho el mas feliz y espero estar haciendote feliz amor mio, nos falta aun toda una historia por delante
agarrate corazon porque tu y yo vamos para mucho mas que un noviasgo temporal, TE AMO MI AMOR
`
    let index = 0;

    function escribir() {

        if (index >= carta.length) {

            element.classList.add("finished");

            return;

        }

        const character =
            carta[index];

        element.innerHTML =
            carta
                .substring(0, index + 1)
                .replace(/\n/g, "<br>");

        index++;


        let speed = 32;

        // Pausas naturales
        if (character === ",") {
            speed = 180;
        }

        if (character === ".") {
            speed = 350;
        }

        if (character === "\n") {
            speed = 250;
        }

        setTimeout(escribir, speed);

    }

    escribir();

}