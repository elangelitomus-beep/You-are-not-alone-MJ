window.onload = function() {
    const btn = document.getElementById('boton-play');
    const musica = document.getElementById('musica-mj');
    const inicio = document.getElementById('pantalla-inicio');
    const escena = document.getElementById('escena-principal');
    const cajaTexto = document.getElementById('texto-animado');

    const mensaje = "Mi amor, hoy quería dedicarte estas palabras porque a veces el día a día no me permite decirte todo lo que siento. Eres la persona que ilumina mis días, mi apoyo incondicional y mi razón para sonreír. Como dice esta canción, quiero que sepas que nunca estarás sola, porque yo estoy aquí contigo para cuidarte y amarte. Eres lo más bonito que me ha pasado y quiero que este sea solo uno de los miles de detalles que quiero tener contigo. Eres mi estrella, mi luna y todo mi mundo. Estoy aquí para quedarme a tu lado por siempre. Te amo con todo mi corazón.";

    btn.onclick = function() {
        inicio.classList.add('oculto');
        escena.classList.remove('oculto');
        
        // Activar música
        musica.play().catch(e => console.log("Audio bloqueado"));

        // Efecto escribir
        let i = 0;
        cajaTexto.innerHTML = "";
        function escribir() {
            if (i < mensaje.length) {
                cajaTexto.innerHTML += mensaje.charAt(i);
                i++;
                setTimeout(escribir, 60);
            }
        }
        escribir();
    };
};

