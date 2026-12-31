//global assets
const genstr = ["GEN I", "GEN II", "GEN III", "GEN IV", "GEN V"];
const genminmax = [[1,151], [152,251], [252, 386], [387,493], [494,649]];

class Screen{
	constructor(id){this.self = document.createElement("div"); this.self.id = id; this.self.classList.add("container");}
	init(){}
	getSelf(){return this.self;}
	renderScreen(parent){parent.appendChild(this.self);}
	removeScreen(parent){parent.removeChild(this.self);}
}

function changeScreens(currentScreen, screenTo){
	currentScreen.removeScreen(document.getElementById("body"));
	screenTo.renderScreen(document.getElementById("body"));
}

function showSprite(dexno, display){
	const col = (dexno - 1) % 25;
	const row = Math.ceil(dexno/25)-1;
	display.style.backgroundPosition =`${col / 24 * 100}% ${row / 25 * 100}%`;
}

function makeExpandedDexList(checks){
	let expandedArr = [];
	for(let i=0; i<checks.length; i++){
		if(!checks[i]){}//do nothing and skip for unchecked generation
		else{
			let currentgen = genminmax[i];
			let genmin = currentgen[0];
			let genmax = currentgen[1];
			for(let j=genmin; j<=genmax; j++){
				expandedArr.push(j);
			}
		}
	}
	return expandedArr;
}

function shuffleInPlace(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}