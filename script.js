const folhearBtn = document.getElementById('folhearBtn');
const btnFotos = document.getElementById('btnFotos');
const container = document.querySelector('.Container');
const container2 = document.querySelector('.Container2');
const container3 = document.querySelector('.Container3');
const fotoEmoji = document.getElementById('fotoEmoji');
const foto1 = document.querySelector('.foto1');
const foto2 = document.querySelector('.foto2');
const foto3 = document.querySelector('.foto3');
const foto4 = document.querySelector('.foto4');
const foto5 = document.querySelector('.foto5');
const btnJogar = document.getElementById('btnJogar');


function folhear() {
	if (!container) return;
	folhearBtn.disabled = true;

	const leaf = document.createElement('div');
	leaf.className = 'leaf';
	document.body.appendChild(leaf);

	leaf.addEventListener('animationend', () => {
		container.classList.add('faded');

		if (container2) container2.classList.add('visible');

		setTimeout(() => {
			leaf.remove();
			folhearBtn.disabled = false;
		}, 200);
	}, { once: true });
}

function mostrarFotos() {
	if (!container2 || !fotoEmoji || !foto1) return;
	container2.classList.remove('visible');
	fotoEmoji.classList.add('visible');
	foto1.classList.add('visible');
    	foto2.classList.add('visible');
        	foto3.classList.add('visible');
            	foto4.classList.add('visible');
                if (foto5) foto5.classList.add('visible');
	if (btnJogar) btnJogar.classList.add('visible');
}

function jogar() {
	window.location.href = 'game/game.html';
}

if (folhearBtn) folhearBtn.addEventListener('click', folhear);
if (btnFotos) btnFotos.addEventListener('click', mostrarFotos);
if (btnJogar) btnJogar.addEventListener('click', jogar);