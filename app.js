if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => alert('Offline ready'))
    .catch(err => alert('Service worker failed: ' + err));
} else {
  alert('Service workers not supported here');
}

const GEN1 = [1, 151];
const GEN2 = [152, 251];
const GEN3 = [252, 386];
const GEN4 = [387, 493];
const GEN5 = [494, 649];

let gen_list = [GEN1, GEN2, GEN3, GEN4, GEN5];
let dexnums = shuffleInPlace(makeNumberArray(gen_list));
let current = 0;

const prev = document.getElementById("prev_btn");
const nxt = document.getElementById("next_btn");
const namebox = document.getElementById("name_box");
const counter = document.getElementById("flash_counter");
const spritedisp = document.getElementById("sprite_image");

function makeNumberArray(genlist){
	let dexnos = [];
	for(gen of gen_list){
		let genmin = gen[0];
		let genmax = gen[1];
		for(let i = genmin; i <= genmax; i++){
			dexnos.push(i);
		}
	}
	return dexnos;
}

function shuffleInPlace(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}

function showSprite(dex){
	const col = (dex - 1) % 25;
	const row = Math.ceil(dex/25)-1;
	spritedisp.style.backgroundPosition =`${col / 24 * 100}% ${row / 25 * 100}%`;
	namebox.textContent = `#${dex}: ${NatDex[dex]}`;
	counter.textContent = `${current+1}/${dexnums.length}`;
	namebox.style.visibility = 'hidden';
}

function next(){
	current++;
	prev.disabled = false;
	showSprite(dexnums[current]);
	if(current <= 0){nxt.disabled = true;}
}

function previous(){
	current--;
	nxt.disabled = false;
	showSprite(dexnums[current]);
	if(current <= 0){prev.disabled = true;}
}

function toggleName(){
	namebox.style.visibility = (namebox.style.visibility === 'hidden') ? 'visible' : 'hidden';
}

showSprite(dexnums[current]);