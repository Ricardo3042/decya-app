// USUARIO
function getUser() {
    return localStorage.getItem("usuarioActual");
}
// LOGIN
let modoRegistro = false;
function mostrarRegistro() {
    modoRegistro = !modoRegistro;
    const registro = document.getElementById("registroCampos");
    const titulo = document.getElementById("tituloForm");
    const boton = document.getElementById("btnPrincipal");
    const texto = document.getElementById("textoCambio");
    if (modoRegistro) {
        registro.style.display = "block";
        titulo.innerText = "Crear cuenta";
        boton.innerText = "Registrarse";
        boton.setAttribute("onclick", "registrarUsuario()");
        texto.innerText = "¿Ya tienes cuenta?";
    } else {
        registro.style.display = "none";
        titulo.innerText = "Iniciar sesión";
        boton.innerText = "Iniciar sesión";
        boton.setAttribute("onclick", "entrar()");
        texto.innerText = "¿No tienes cuenta?";
    }
}
function registrarUsuario() {
    const nombre =
        document.getElementById("nombre").value.trim();
    const apellido =
        document.getElementById("apellido").value.trim();
    const edad =
        document.getElementById("edad").value.trim();
    const usuario =
        document.getElementById("nuevoUsuario").value.trim();
    const correo =
        document.getElementById("correo").value.trim().toLowerCase();
    const password =
        document.getElementById("password").value.trim();
    if (
        !nombre ||
        !apellido ||
        !edad ||
        !usuario ||
        !correo ||
        !password
    ) {
        alert("Completa todos los campos");
        return;
    }
    let existe = localStorage.getItem(
        "usuario_" + correo
    );
    if (existe) {
        alert("Ese correo ya existe");
        return;
    }
    let datos = {
        nombre,
        apellido,
        edad,
        usuario,
        correo,
        password
    };
    localStorage.setItem(
        "usuario_" + correo,
        JSON.stringify(datos)
    );
    localStorage.setItem(
        "usuarioActual",
        correo
    );
    alert("Cuenta creada 🎉");
    window.location.href = "app.html";
}
function entrar() {
    const correo =
        document.getElementById("correo")
        .value
        .trim()
        .toLowerCase();
    const password =
        document.getElementById("password")
        .value
        .trim();
    let usuario = JSON.parse(
        localStorage.getItem("usuario_" + correo)
    );
    if (
        usuario &&
        usuario.password === password
    ) {
        localStorage.setItem(
            "usuarioActual",
            usuario.correo
        );
        window.location.href = "app.html";
    } else {
        alert("Correo o contraseña incorrectos");
    }
}
function verPassword() {
    let input = document.getElementById("password");
    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}
// JUEGOS
const JUEGOS_POR_CATEGORIA = {
    accion: [
        { nombre: "Grand Theft Auto V", precio: 600, img: "img/accion/gta.webp" },
        { nombre: "God of War Ragnarök", precio: 450, img: "img/accion/god_of_war.jpg" },
        { nombre: "Red Dead Redemption 2", precio: 370, img: "img/accion/red_dead_redemption_2.avif" },
        { nombre: "Devil May Cry 5", precio: 800, img: "img/accion/devil_way_cry_5.jpg" },
        { nombre: "Halo Infinite", precio: 1000, img: "img/accion/halo.jpg" },
        { nombre: "Doom Eternal", precio: 1200, img: "img/accion/doom_eternal.webp" },
        { nombre: "Uncharted 4: A Thief's End", precio: 750, img: "img/accion/uncharted_4.jpg" },
        { nombre: "Metal Gear Solid V: The Phantom Pain", precio: 290, img: "img/accion/metl_gear_solid_5.jpg" },
        { nombre: "Batman: Arkham City", precio: 850, img: "img/accion/batman_city.webp" },
        { nombre: "Marvel's Spider-Man 2", precio: 760, img: "img/accion/marvel_spiderman_2.webp" },
        { nombre: "Sekiro: Shadows Die Twice", precio: 890, img: "img/accion/sekiro-shadows-die-twice.jpg" },
        { nombre: "Cyberpunk 2077", precio: 1100, img: "img/accion/cyberpunk.jpg" }
    ],
    rpg: [
        { nombre: "Lies of P", precio: 500, img: "img/rpg/Lies_of_P.jpg" },
        { nombre: "Elden Ring", precio: 1030, img: "img/rpg/elden_ring.jpg" },
        { nombre: "The Witcher 3: Wild Hunt", precio: 1100, img: "img/rpg/the_witcher_3.jpg" },
        { nombre: "Baldur’s Gate 3", precio: 230, img: "img/rpg/baldur´s_gate_3.webp" },
        { nombre: "Final Fantasy VII Rebirth", precio: 400, img: "img/rpg/final_fantasy_Vll.webp" },
        { nombre: "The Elder Scrolls V: Skyrim", precio: 470, img: "img/rpg/the_elder_scrolls_V.jpg" },
        { nombre: "Persona 5 Royal", precio: 950, img: "img/rpg/persona_5_royal.jpg" },
        { nombre: "Mass Effect Legendary Edition", precio: 660, img: "img/rpg/mass_effect.webp" },
        { nombre: "Diablo IV", precio: 799, img: "img/rpg/diablo_lV.webp" },
        { nombre: "Starfield", precio: 570, img: "img/rpg/starfield_game.webp" },
        { nombre: "Dragon Age: Inquisition", precio: 1350, img: "img/rpg/dragon_age_inquisition.webp" },
        { nombre: "Fallout 4", precio: 1299, img: "img/rpg/fallout_4.jpg" }
    ],
    terror: [
        { nombre: "Resident Evil 4 (Remake)", precio: 850, img: "img/terror/resident_evil_4.webp" },
        { nombre: "Silent Hill 2 (Remake)", precio: 780, img: "img/terror/silent_hill_2.webp" },
        { nombre: "Dead Space (Remake)", precio: 650, img: "img/terror/dead_space.webp" },
        { nombre: "Amnesia: The Bunker", precio: 300, img: "img/terror/amnesia.webp" },
        { nombre: "Outlast 2", precio: 420, img: "img/terror/outlast_2.webp" },
        { nombre: "Alien: Isolation", precio: 360, img: "img/terror/alien.jpg" },
        { nombre: "Phasmophobia", precio: 680, img: "img/terror/phasmofobia.jpg" },
        { nombre: "Alan Wake 2", precio: 750, img: "img/terror/alan_wake_2.jpg" },
        { nombre: "The Evil Within 2", precio: 400, img: "img/terror/the_evil_within_2.jpg" },
        { nombre: "Layers of Fear", precio: 500, img: "img/terror/layers_of_fear_2.webp" },
        { nombre: "The Mortuary Assistant", precio: 1360, img: "img/terror/the_mortuary_assistant.avif" },
        { nombre: "Madison", precio: 570, img: "img/terror/madison.png" }
    ],
    aventura: [
        { nombre: "Horizon Forbidden West", precio: 1250, img: "img/aventura/horizon_forbidden_west.webp" },
        { nombre: "The Last of Us Part II", precio: 760, img: "img/aventura/the_last_of_us.jpg" },
        { nombre: "Ghost of Tsushima", precio: 650, img: "img/aventura/ghost_of_tsushima.webp" },
        { nombre: "Tomb Raider (Shadow of the Tomb Raider)", precio: 830, img: "img/aventura/shadow_of_th_tomb_raider.jpg" },
        { nombre: "Assassin's Creed Valhalla", precio: 429, img: "img/aventura/resolution_assasins_creed.webp" },
        { nombre: "Stray", precio: 990, img: "img/aventura/stray.webp" },
        { nombre: "A Plague Tale: Requiem", precio: 1099, img: "img/aventura/resolution_a_plague_tale.jpg" },
        { nombre: "It Takes Two", precio: 560, img: "img/aventura/it_take_two.webp" },
        { nombre: "Star Wars Jedi: Survivor", precio: 850, img: "img/aventura/star-wars-jedi_fallen_older_2.webp" },
        { nombre: "Kena: Bridge of Spirits", precio: 530, img: "img/aventura/kena.jpg" },
        { nombre: "Journey", precio: 670, img: "img/aventura/journey_game.png" },
        { nombre: "No Man's Sky", precio: 1260, img: "img/aventura/no_mans_sky.webp" }
    ],
    estrategia: [
        { nombre: "Age of Empires IV", precio: 280, img: "img/estrategia/age_of_empires_4.webp" },
        { nombre: "Civilization VI", precio: 550, img: "img/estrategia/civilization.webp" },
        { nombre: "StarCraft II", precio: 880, img: "img/estrategia/starcraft_2.jpg" },
        { nombre: "Total War: Warhammer III", precio: 620, img: "img/estrategia/total_war_warhammer_III.webp" },
        { nombre: "XCOM 2", precio: 1100, img: "img/estrategia/xcom2.jpg" },
        { nombre: "Company of Heroes 3", precio: 460, img: "img/estrategia/company_of_heroes_3.webp" },
        { nombre: "Crusader Kings III", precio: 490, img: "img/estrategia/crusader_kings_3.webp" },
        { nombre: "Stellaris", precio: 560, img: "img/estrategia/stallaris.jpg" },
        { nombre: "Manor Lords", precio: 590, img: "img/estrategia/manor_lords.jpg" },
        { nombre: "Hearts of Iron IV", precio: 420, img: "img/estrategia/hearts_of_iron_4.jpg" },
        { nombre: "Slay the Spiret", precio: 440, img: "img/estrategia/slay_the_spire.webp" },
        { nombre: "Frostpunk", precio: 840, img: "img/estrategia/frostpunk.jpg" }
    ],
    zombies: [
        { nombre: "Left 4 Dead 2", precio: 300, img: "img/zombies/left_4_dead_2.webp" },
        { nombre: "Dying Light 2 Stay Human", precio: 820, img: "img/zombies/dying_light_2.webp" },
        { nombre: "Days Gone", precio: 890, img: "img/zombies/days_gone.jpg " },
        { nombre: "Project Zomboid", precio: 550, img: "img/zombies/project_zomboid.webp" },
        { nombre: "Dead Island", precio: 590, img: "img/zombies/dead_island.webp" },
        { nombre: "State of Decay 2", precio: 400, img: "img/zombies/state_of_decay_2.jpeg" },
        { nombre: "The Walking Dead (Telltale)", precio: 350, img: "img/zombies/the_walking_dead.jpg" },
        { nombre: "World War Z", precio: 725, img: "img/zombies/world_war_z.jpg" },
        { nombre: "7 Days to Die", precio: 650, img: "img/zombies/7_days_to_die.jpg" },
        { nombre: "Back 4 Blood", precio: 760, img: "img/zombies/back_4_blood.webp" },
        { nombre: "Resident Evil Requiem", precio: 1700, img: "img/zombies/resident_evil_requiem.jpg" },
        { nombre: "Killing Floor 2", precio: 699, img: "img/zombies/killing_floor_2.jpg" }
    ],
    deportes: [
        { nombre: "EA Sports FC 26", precio: 1380, img: "img/deportes/FC_26.webp" },
        { nombre: "NBA 2K24", precio: 1200, img: "img/deportes/NBA.webp" },
        { nombre: "Rocket League", precio: 360, img: "img/deportes/rocket_league.webp" },
        { nombre: "Madden NFL 24", precio: 740, img: "img/deportes/NFL.webp" },
        { nombre: "WWE 2K24", precio: 720, img: "img/deportes/WWE.webp" },
        { nombre: "UFC 5", precio: 670, img: "img/deportes/UFC_5.jpg" },
        { nombre: "F1 23", precio: 1400, img: "img/deportes/F1_23.webp" },
        { nombre: "Riders Republic", precio: 560, img: "img/deportes/riders_republic.jpg" },
        { nombre: "MLB The Show 24", precio: 680, img: "img/deportes/the_show_24.webp" },
        { nombre: "TopSpin 2K25", precio: 940, img: "img/deportes/topspon.webp" },
        { nombre: "PGA Tour 2K23", precio: 710, img: "img/deportes/2k23.jpg" },
        { nombre: "Skate 3", precio: 470, img: "img/deportes/stake_3.webp" }
    ],
    peleas: [
        { nombre: "Street Fighter 6", precio: 1200, img: "img/peleas/streeet_fighter_6.jpg" },
        { nombre: "Tekken 8", precio: 860, img: "img/peleas/tekken_8.jpg" },
        { nombre: "Mortal Kombat 11", precio: 1300, img: "img/peleas/mortal_kombat_11.jpg" },
        { nombre: "Guilty Gear Strive", precio: 680, img: "img/peleas/resolution_guilty_gear.webp" },
        { nombre: "Dragon Ball FighterZ", precio: 970, img: "img/peleas/dragon_ball.png" },
        { nombre: "Injustice 2", precio: 1000, img: "img/peleas/injustice_2.webp" },
        { nombre: "MultiVersus", precio: 200, img: "img/peleas/multiversus.webp" },
        { nombre: "SoulCalibur VI", precio: 680, img: "img/peleas/soulcalibur.jpg" },
        { nombre: "The King of Fighters XV", precio: 1360, img: "img/peleas/the_king_of_fighters_XV.png" },
        { nombre: "Killer Instinct", precio: 840, img: "img/peleas/killer_instinct.webp" },
        { nombre: "BlazBlue: Central Fiction", precio: 600, img: "img/peleas/central_blazblue.webp" },
        { nombre: "Skullgirls", precio: 640, img: "img/peleas/skullgirls.jpg" }
    ],
    carreras: [
        { nombre: "Forza Horizon 5", precio: 1160, img: "img/carreras/forza_horizon_5.webp" },
        { nombre: "Gran Turismo 7", precio: 1500, img: "img/carreras/gran_turismo_7.webp" },
        { nombre: "Need for Speed Unbound", precio: 890, img: "img/carreras/top_free_ned_for_speed.webp" },
        { nombre: "Assetto Corsa Competizione", precio: 780, img: "img/carreras/asetto_corsa_competizione.jpg" },
        { nombre: "Burnout Paradise Remastered", precio: 950, img: "img/carreras/burnout_paradise.webp" },
        { nombre: "The Crew Motorfest", precio: 840, img: "img/carreras/the_crew_motorfest.webp" },
        { nombre: "Hot Wheels Unleashed 2", precio: 1060, img: "img/carreras/hot_wheels_unleashed_2.webp" },
        { nombre: "Crash Team Racing Nitro-Fueled", precio: 900, img: "img/carreras/crash_team_racing_nitro_fueled.webp" },
        { nombre: "Dirt 5", precio: 780, img: "img/carreras/dirt_5.jpg" },
        { nombre: "Grid Legends", precio: 677, img: "img/carreras/the_grid.webp" },
        { nombre: "Wreckfest", precio: 920, img: "img/carreras/wreckfest.webp" },
        { nombre: "Blur", precio: 400, img: "img/carreras/blur.jpg" }
    ],
    infantil: [
        { nombre: "Minecraft", precio: 320, img: "img/infantil/minecraft.webp" },
        { nombre: "Roblox", precio: 100, img: "img/infantil/roblox.jpg" },
        { nombre: "Ratchet & Clank: Rift Apart", precio: 450, img: "img/infantil/ratchet_clank.webp" },
        { nombre: "Fall Guys", precio: 80, img: "img/infantil/fall_guys.webp" },
        { nombre: "LEGO Star Wars: The Skywalker Saga", precio: 550, img: "img/infantil/lego_star_wars.webp" },
        { nombre: "Sackboy: A Big Adventure", precio: 340, img: "img/infantil/sackboy.webp" },
        { nombre: "Spyro Reignited Trilogy", precio: 400, img: "img/infantil/spyro.webp" },
        { nombre: "Crash Bandicoot 4: It's About Time", precio: 870, img: "img/infantil/crash_bandicoot_4.webp" },
        { nombre: "Sonic Frontiers", precio: 460, img: "img/infantil/sonic.webp" },
        { nombre: "Bugsnax", precio: 230, img: "img/infantil/bugsnax.webp" },
        { nombre: "Bluey: El Videojuego", precio: 270, img: "img/infantil/bluey.webp" },
        { nombre: "Subnautica (para adolescentes)", precio: 740, img: "img/infantil/subnautica.webp" }
    ],
    simulador: [
        { nombre: "Microsoft Flight Simulator", precio: 780, img: "img/simulador/microsoft_flight_simulator.webp" },
        { nombre: "The Sims 4", precio: 340, img: "img/simulador/sims_4.webp" },
        { nombre: "Euro Truck Simulator 2", precio: 780, img: "img/simulador/euro_truck_simulator_2.webp" },
        { nombre: "Farming Simulator 22", precio: 580, img: "img/simulador/farming_simulator_22.webp" },
        { nombre: "Cities: Skylines II", precio: 670, img: "img/simulador/cities.webp" },
        { nombre: "PowerWash Simulator 2", precio: 420, img: "img/simulador/powerwash_simulator_2.webp" },
        { nombre: "Kerbal Space Program 2", precio: 730, img: "img/simulador/kerbal_space.webp" },
        { nombre: "Stardew Valley", precio: 400, img: "img/simulador/stardew_valley.webp" },
        { nombre: "Goat Simulator 3", precio: 670, img: "img/simulador/goat_simulator_3.webp" },
        { nombre: "House Flipper 2", precio: 350, img: "img/simulador/house_flipper_2.webp" },
        { nombre: "Planet Coaster", precio: 400, img: "img/simulador/planet_coaster.jpg" },
        { nombre: "American Truck Simulator", precio: 600, img: "img/simulador/ATS.png" }
    ],
    multijugador: [
        { nombre: "Fortnite Pass", precio: 150, img: "img/multijugador/fornite.webp" },
        { nombre: "League of Legends Pass", precio: 200, img: "img/multijugador/lol.webp" },
        { nombre: "Call of Duty: Warzone Pass", precio: 1000, img: "img/multijugador/call_of_duty.webp" },
        { nombre: "Valorant Pass", precio: 740, img: "img/multijugador/valorant.jpg" },
        { nombre: "Counter-Strike 2 Pass", precio: 500, img: "img/multijugador/counter_strike_2.jpg" },
        { nombre: "Apex Legends", precio: 600, img: "img/multijugador/apex.webp" },
        { nombre: "Overwatch 2", precio: 780, img: "img/multijugador/overwatch_2.jpg" },
        { nombre: "Dota 2", precio: 680, img: "img/multijugador/best_dota_2.jpg" },
        { nombre: "Helldivers 2", precio: 850, img: "img/multijugador/helldivers_2.webp" },
        { nombre: "Destiny 2", precio: 650, img: "img/multijugador/destiny_2.jpg" },
        { nombre: "BattleField 6", precio: 880, img: "img/multijugador/battlefield6.jpg" },
        { nombre: "Rainbow Six Siege", precio: 700, img: "img/multijugador/tom_clanycs_rainbow.jpg" }
    ],
    solitario: [
        { nombre: "Hollow Knight", precio: 990, img: "img/solitario/hollow_knight.jpg" },
        { nombre: "Hades", precio: 530, img: "img/solitario/hades.webp" },
        { nombre: "Portal 2", precio: 630, img: "img/solitario/portal_2.webp" },
        { nombre: "Inside", precio: 320, img: "img/solitario/inside.webp" },
        { nombre: "Celeste", precio: 470, img: "img/solitario/celeste.webp" },
        { nombre: "BioShock Infinite", precio: 790, img: "img/solitario/bioshock_infinite.jpg" },
        { nombre: "Detroit: Become Human", precio: 870, img: "img/solitario/detroit.webp" },
        { nombre: "Control", precio: 670, img: "img/solitario/control.webp" },
        { nombre: "Dishonored 2", precio: 340, img: "img/solitario/dishonored_2.jpg" },
        { nombre: "Outer Wilds", precio: 560, img: "img/solitario/outer_wilds.webp" },
        { nombre: "Ghostrunner 2", precio: 760, img: "img/solitario/ghostrunner_2022.webp" },
        { nombre: "Hitman 3", precio: 360, img: "img/solitario/hitman_3.webp" }
    ],
    musical: [
        { nombre: "Just Dance 2024", precio: 860, img: "img/musical/just_dance.webp" },
        { nombre: "Beat Saber", precio: 650, img: "img/musical/beat_saber.webp" },
        { nombre: "Hi-Fi RUSH", precio: 470, img: "img/musical/hi-fi_rush.webp" },
        { nombre: "Metal: Hellsinger", precio: 650, img: "img/musical/metal_hellsinger.jpg" },
        { nombre: "Osu!", precio: 450, img: "img/musical/osu.webp" },
        { nombre: "Geometry Dash", precio: 250, img: "img/musical/geometry_dash.jpg" },
        { nombre: "Rock Band 4", precio: 750, img: "img/musical/rock_band_4.webp" },
        { nombre: "Hatsune Miku: Project DIVA Future Tone", precio: 870, img: "img/musical/hatsume_miku.webp" },
        { nombre: "Crypt of the NecroDancer", precio: 700, img: "img/musical/the_crypt_of_necrodancer.webp" },
        { nombre: "Friday Night Funkin", precio: 470, img: "img/musical/friday_night.webp" },
        { nombre: "DJMAX RESPECT V", precio: 670, img: "img/musical/djmax.webp" },
        { nombre: "Guitar Hero 5'", precio: 500, img: "img/musical/guitar_hero_5.webp" }
    ]
};
// OFERTAS
const OFERTAS = [
    { nombre: "Grand Theft Auto V", precio: 400, img: "img/accion/gta.webp" },
    { nombre: "Devil May Cry 5", precio: 650, img: "img/accion/devil_way_cry_5.jpg" },
    { nombre: "Elden Ring", precio: 900, img: "img//rpg/elden_ring.jpg" },
    { nombre: "Starfield", precio: 380, img: "img/rpg/starfield_game.webp" },
    { nombre: "Phasmophobia", precio: 400, img: "img/terror/phasmofobia.jpg" },
    { nombre: "Alan Wake 2", precio: 620, img: "img//terror/alan_wake_2.jpg" },
    { nombre: "Assassin's Creed Valhalla", precio: 350, img: "img/aventura/resolution_assasins_creed.webp" },
    { nombre: "Ghost of Tsushima", precio: 590, img: "img/aventura/ghost_of_tsushima.webp" },
    { nombre: "StarCraft II", precio: 800, img: "img/estrategia/starcraft_2.jpg" },
    { nombre: "Manor Lords", precio: 450, img: "img/estrategia/manor_lords.jpg" },
    { nombre: "Left 4 Dead 2", precio: 120, img: "img/zombies/left_4_dead_2.webp" },
    { nombre: "Resident Evil Requiem", precio: 1300, img: "img/zombies/resident_evil_requiem.jpg" },
    { nombre: "Riders Republic", precio: 425, img: "img/deportes/riders_republic.jpg" },
    { nombre: "EA Sports FC 24", precio: 1150, img: "img/deportes/FC_26.webp" },
    { nombre: "Street Fighter 6", precio: 740, img: "img/peleas/streeet_fighter_6.jpg" },
    { nombre: "Injustice 2", precio: 600, img: "img/peleas/injustice_2.webp" },
    { nombre: "Gran Turismo 7", precio: 1380, img: "img/carreras/gran_turismo_7.webp" },
    { nombre: "Crash Team Racing Nitro-Fueled", precio: 6750, img: "img/carreras/crash_team_racing_nitro_fueled.webp" },
    { nombre: "Roblox", precio: 50, img: "img/infantil/roblox.jpg" },
    { nombre: "LEGO Star Wars: The Skywalker Saga", precio: 380, img: "img/infantil/lego_star_wars.webp" },
    { nombre: "Euro Truck Simulator 2", precio: 560, img: "img/simulador/euro_truck_simulator_2.webp" },
    { nombre: "American Truck Simulator", precio: 470, img: "img/simulador/ATS.png" },
    { nombre: "Call of Duty: Warzone Pass", precio: 850, img: "img/multijugador/call_of_duty.webp" },
    { nombre: "BattleField 6", precio: 720, img: "img/multijugador/battlefield6.jpg" },
    { nombre: "Hollow Knight", precio: 810, img: "img/solitario/hollow_knight.jpg" },
    { nombre: "Hitman 3", precio: 80, img: "img/solitario/hitman_3.webp" },
    { nombre: "Geometry Dash", precio: 140, img: "img/musical/geometry_dash.jpg" },
    { nombre: "Guitar Hero 5", precio: 260, img: "img/musical/guitar_hero_5.webp" }
];
function cargarOfertas() {
    let contenedor = document.getElementById("listaOfertas");
    contenedor.innerHTML = "";
    OFERTAS.forEach((j) => {
        contenedor.innerHTML += `
        <div class="producto">
            <img src="${j.img}">
            <h3>${j.nombre}</h3>
            <p>$${j.precio}</p>
            <button onclick="agregar('${j.nombre}', ${j.precio}, '${j.img}')">
                Agregar al Carrito
            </button>
            <button onclick="agregarFavorito('${j.nombre}', ${j.precio}, '${j.img}')">
                Agregar a Favoritos❤️
            </button>
        </div>
        `;
    });
}
function verOfertas() {
    window.location.href = "ofertas.html";
}
// CATEGORIAS
function verCategoria(cat) {
    localStorage.setItem("categoriaActual", cat);
    window.location.href = "categoria.html";
}
function cargarCategoria() {
    let categoria = localStorage.getItem("categoriaActual");
    document.getElementById("tituloCategoria").innerText = categoria.toUpperCase();
    let contenedor = document.getElementById("productosCategoria");
    let juegos = JUEGOS_POR_CATEGORIA[categoria];
    contenedor.innerHTML = "";
    juegos.forEach((j) => {
        contenedor.innerHTML += `
        <div class="producto">
            <img src="${j.img}">
            <h3>${j.nombre}</h3>
            <p>$${j.precio}</p>
            <button onclick="agregar('${j.nombre}', ${j.precio}, '${j.img}')">
                Agregar al Carrito
            </button>
            <button onclick="agregarFavorito('${j.nombre}', ${j.precio}, '${j.img}')">
                Agregar a Favoritos❤️
            </button>
        </div>
        `;
    });
}
// BUSCADOR DE SOLO CATEGORIAS
function buscarCategoria() {
    let input = document.getElementById("buscador").value.toLowerCase();
    let categorias = document.querySelectorAll(".categoria");
    categorias.forEach((categoria) => {
        let texto = categoria.querySelector("span").innerText.toLowerCase();
        if (texto.includes(input)) {
            categoria.style.display = "block";
        } else {
            categoria.style.display = "none";
        }
    });
}
// CARRITO
function getCarrito() {
    return JSON.parse(localStorage.getItem("carrito_" + getUser())) || [];
}
function setCarrito(data) {
    localStorage.setItem("carrito_" + getUser(), JSON.stringify(data));
}
function agregar(nombre, precio, img) {
    let carrito = getCarrito();
    if (carrito.some((j) => j.nombre === nombre)) {
        alert("Este juego ya está en el carrito");
        return;
    }
    let comprados = getComprados();
    if (comprados.some((j) => j.nombre === nombre)) {
        alert("Ya compraste este juego");
        return;
    }
    carrito.push({
        nombre,
        precio,
        img
    });
    setCarrito(carrito);
    alert("Agregado al carrito 🛒");
}
function eliminarDelCarrito(i) {
    let carrito = getCarrito();
    carrito.splice(i, 1);
    setCarrito(carrito);
    mostrarCarritoPagina();
}
function mostrarCarritoPagina() {
    let contenedor = document.getElementById("listaCarrito");
    let carrito = getCarrito();
    contenedor.innerHTML = "";
    let total = 0;
    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío</p>";
        return;
    }
    carrito.forEach((juego, i) => {
        total += juego.precio;
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${juego.img}">
                <h3>${juego.nombre}</h3>
                <p>$${juego.precio}</p>
                <button onclick="eliminarDelCarrito(${i})">
                    ❌ Eliminar Juego
                </button>
            </div>
            `;
    });
    if (document.getElementById("totalCarrito")) {
        document.getElementById("totalCarrito").innerText = "$" + total;
    }
}
function irPago() {
    let carrito = getCarrito();
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }
    window.location.href = "pago.html";
}
// BUSCADOR EN BUSCADOR DE JUEGOS
function buscarJuego() {
    let input = document.getElementById("buscadorProductos").value.toLowerCase();
    let productos = document.querySelectorAll(".producto");
    productos.forEach((producto) => {
        let titulo = producto.querySelector("h3");
        if (!titulo) return;
        let texto = titulo.innerText.toLowerCase();
        if (texto.includes(input)) {
            producto.style.display = "block";
        } else {
            producto.style.display = "none";
        }
    });
}
// COMPRADOS
function getComprados() {
    return JSON.parse(localStorage.getItem("comprados_" + getUser())) || [];
}
function setComprados(data) {
    localStorage.setItem("comprados_" + getUser(), JSON.stringify(data));
}
function comprarJuego(nombre, precio, img) {
    let comprados = getComprados();
    if (comprados.some((j) => j.nombre === nombre)) {
        return;
    }
    comprados.push({
        nombre,
        precio,
        img
    });
    setComprados(comprados);
}
function mostrarComprados() {
    let contenedor = document.getElementById("listaComprados");
    let comprados =
        getComprados(); 
        contenedor.innerHTML = "";
    // TOTAL GASTADO
    let total = 0;
    if (comprados.length === 0) {
        contenedor.innerHTML = "<p>No has comprado nada</p>";
        return;
    }
    comprados.forEach((j) => {
        total += j.precio;
        contenedor.innerHTML += `
        <div class="producto">
            <img src="${j.img}">
            <h3>${j.nombre}</h3>
            <p>$${j.precio}</p>
            <p style="color:lightgreen;">
                Se ha comprado exitosamente 
            </p>
        </div>
        `;
    });
    // MOSTRAR TOTAL
    contenedor.innerHTML += `
        <div class="totalComprado">
            <h2>
                Total gastado: $${total}
            </h2>
        </div>
    `;
}
// FAVORITOS
function agregarFavorito(nombre, precio, img) {
    let fav = JSON.parse(localStorage.getItem("fav_" + getUser())) || [];
    if (fav.some((j) => j.nombre === nombre)) {
        alert("Ya está en favoritos");
        return;
    }
    fav.push({
        nombre,
        precio,
        img
    });
    localStorage.setItem("fav_" + getUser(), JSON.stringify(fav));
    alert("Agregado");
}
function mostrarFavoritos() {
    let contenedor = document.getElementById("listaFavoritos");
    let fav = JSON.parse(localStorage.getItem("fav_" + getUser())) || [];
    contenedor.innerHTML = "";
    fav.forEach((j, i) => {
        contenedor.innerHTML += `
        <div class="producto">
            <img src="${j.img}">
            <h3>${j.nombre}</h3>
            <p>$${j.precio}</p>
            <button onclick="eliminarFavorito(${i})">
                ❌ Quitar de Favoritos
            </button>
        </div>
        `;
    });
}
function eliminarFavorito(i) {
    let fav = JSON.parse(localStorage.getItem("fav_" + getUser())) || [];
    fav.splice(i, 1);
    localStorage.setItem("fav_" + getUser(), JSON.stringify(fav));
    mostrarFavoritos();
}
// PERFIL
function mostrarAvatares() {
    let lista = document.getElementById("listaAvatares");
    if (lista.style.display === "none" || lista.style.display === "") {
        lista.style.display = "flex";
    } else {
        lista.style.display = "none";
    }
}
function elegirAvatar(img) {
    let foto = document.getElementById("fotoPerfil");
    foto.src = img.src;
    localStorage.setItem("avatar_" + getUser(), img.src);
}
function cargarPerfil() {
    let correoActual = localStorage.getItem("usuarioActual");
    // OBTENER EL USUARIO DIRECTAMENTE
    let datos = JSON.parse(
        localStorage.getItem("usuario_" + correoActual)
    );
    if (!datos) return;
    // MOSTRAR DATOS
    document.getElementById("nombreUsuario").innerText =
        datos.usuario;
    document.getElementById("correo").value =
        datos.correo;
    document.getElementById("edad").value =
        datos.edad;
    // AVATAR
    let avatar =
        localStorage.getItem("avatar_" + correoActual);
    if (avatar) {
        document.getElementById("fotoPerfil").src = avatar;
    }
    // JUEGOS COMPRADOS
    let comprados =
        JSON.parse(
            localStorage.getItem("comprados_" + correoActual)
        ) || [];

    document.getElementById("comprados").innerText =
        "Juegos comprados: " + comprados.length;
}
function guardarPerfil() {
    let correoActual = getUser();
    let datos = JSON.parse(
        localStorage.getItem("usuario_" + correoActual)
    );
    if (!datos) return;
    // GUARDAR EDAD
    datos.edad =
        document.getElementById("edad").value;
    // GUARDAR NUEVAMENTE
    localStorage.setItem(
        "usuario_" + correoActual,
        JSON.stringify(datos)
    );
    // EFECTO VISUAL
    let boton =
        document.querySelector(".guardarPerfil");
    boton.innerText = "Guardando...";
    boton.disabled = true;
    setTimeout(() => {
        boton.innerText = "Datos guardados ✅";
        boton.disabled = false;
    }, 1500);
}
// MENU USUARIO
function verUsuario() {
    let menu = document.getElementById("menuUsuario");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}
function irPerfil() {
    window.location.href = "perfil.html";
}
function cerrarSesion() {
    localStorage.removeItem("usuarioActual");
    window.location.href = "index.html";
}
// NAVEGACION
function volver() {
    window.location.href = "app.html";
}
function irComprados() {
    window.location.href = "comprados.html";
}
// PAGO
function calcularTotal() {
    let carrito = getCarrito();
    let total = 0;
    carrito.forEach((j) => {
        total += j.precio;
    });
    document.getElementById("totalPago").innerText = "Total: $" + total;
}
function confirmarPago() {
    let nombre = document.getElementById("nombreTarjeta").value;
    let numero = document.getElementById("numeroTarjeta").value;
    let fecha = document.getElementById("fechaTarjeta").value;
    let cvv = document.getElementById("cvvTarjeta").value;
    if (!nombre || !numero || !fecha || !cvv) {
        alert("Completa todos los campos");
        return;
    }
    let carrito = getCarrito();
    carrito.forEach((juego) => {
        comprarJuego(juego.nombre, juego.precio, juego.img);
    });
    setCarrito([]);
    alert("Pago realizado ✅");
    window.location.href = "comprados.html";
}
function guardarTarjeta() {
    const checkGuardar = document.getElementById("guardarDatos");
    if (!checkGuardar || !checkGuardar.checked) {
        return;
    }
    let tarjeta = {
        nombre: document.getElementById("nombreTarjeta").value,
        numero: document.getElementById("numeroTarjeta").value,
        fecha: document.getElementById("fechaTarjeta").value
    };
    localStorage.setItem(
        "tarjeta_" + getUser(),
        JSON.stringify(tarjeta)
    );
    alert("Tarjeta guardada");
}
function cargarTarjeta() {
    let tarjeta = JSON.parse(localStorage.getItem("tarjeta_" + getUser()));
    if (!tarjeta) return;
    document.getElementById("nombreTarjeta").value = tarjeta.nombre;
    document.getElementById("numeroTarjeta").value = tarjeta.numero;
    document.getElementById("fechaTarjeta").value = tarjeta.fecha;
}
// AUTO
window.addEventListener("DOMContentLoaded", () => {
    if (location.pathname.includes("perfil.html")) {
        cargarPerfil();
    }
    if (location.pathname.includes("favoritos.html")) {
        mostrarFavoritos();
    }
    if (location.pathname.includes("comprados.html")) {
        mostrarComprados();
    }
    if (location.pathname.includes("carrito.html")) {
        mostrarCarritoPagina();
    }
    if (location.pathname.includes("categoria.html")) {
        cargarCategoria();
    }
    if (location.pathname.includes("pago.html")) {
        calcularTotal();
        cargarTarjeta();
    }
    if (window.location.pathname.includes("ofertas.html")) {
        cargarOfertas();
    }
});
