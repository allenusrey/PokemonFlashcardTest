class HomeScreen extends Screen{
	constructor(){
		super("home");
		//create child elements here
		this.checkboxList = this.makeCheckboxes();
		this.buttonList = this.makeButtonList(this.checkboxList);
		
		this.self.append(this.checkboxList, this.buttonList);
		//this.self.appendChild(this.buttonList);
	}
	init(){
		//what should happen when this screen appears?
		
		//set rules about what should be enabled or disabled
		
	}
	makeCheckboxes(){
		const checkdiv = document.createElement("div");
		checkdiv.classList.add("flex", "vbox");
		//use global gen list 
		for(const gen of genstr){
			const label = document.createElement("label");
			const checkbx = document.createElement("input");
			checkbx.type = "checkbox";
			label.append(checkbx, document.createTextNode(gen));
			//label.appendChild(document.createTextNode(gen));
			checkdiv.appendChild(label);
		}
		return checkdiv;
	}
	makeButtonList(checkList){
		const buttonDiv = document.createElement("div");
		buttonDiv.classList.add("flex", "vbox");
		buttonDiv.inert = true;
		
		
		checkList.addEventListener("change", () => {
			const anyChecked = checkList.querySelector("input:checked") !== null;
			buttonDiv.inert = !anyChecked;
		});
		
		const dexbtn = document.createElement("button");
		dexbtn.textContent = "Pokedex";
		dexbtn.addEventListener('click', e => {
				const checks = this.parseChecks();
				changeScreens(this, new PokedexScreen(checks));
		});
		const flashbtn = document.createElement("button");
		flashbtn.textContent = "Flashcards";
		flashbtn.addEventListener('click', e => {
				const checks = this.parseChecks();
				changeScreens(this, new FlashScreen(checks));
		});
		const quizbtn = document.createElement("button");
		quizbtn.textContent = "Quiz";
		quizbtn.addEventListener('click', e => {
				const checks = this.parseChecks();
				changeScreens(this, new QuizScreen(checks));
		});
		
		buttonDiv.append(dexbtn, flashbtn, quizbtn);
		return buttonDiv;
	}
	parseChecks(){
		const checkboxes = this.checkboxList.querySelectorAll('input[type="checkbox"]');
		const checkArr = Array.from(checkboxes, (cb) => cb.checked);
		return checkArr;
	}
}