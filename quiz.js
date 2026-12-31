class QuizScreen extends Screen{
	constructor(checkArr){
		super("quiz");
		this.self.classList.add("flex", "vbox");
		
		this.checkArr = checkArr;
		this.included_dex_nums = makeExpandedDexList(this.checkArr);
		this.questions = [];
		this.correct = [];
		
		this.counter = document.createElement("p");
		this.ribbon = this.makeRibbon();
		this.display = this.makeDisplay()
		this.namebox = document.createElement("div");
		this.namebox.classList.add("namebox");
		this.user_input = document.createElement("input");
		this.user_input.classList.add("text-input");
		this.controls = this.makeControls();
		
		this.self.append(this.ribbon, this.display, this.namebox, this.user_input, this.controls);
		this.init();
	}
	init(){
		this.current = 0
		for(const gen of genstr){
			this.correct.push(0);
			this.questions.push(0);
		}
		this.included_dex_nums = shuffleInPlace(this.included_dex_nums);
		this.initQuestion(this.included_dex_nums[this.current]);
	}
	initQuestion(dex){
		this.checkbtn.disabled = false;
		this.user_input.value = "";
		//prev next disable logic-----------
		if(this.current == this.included_dex_nums.length-1){
			this.nextbtn.disabled = true;
		}
		//----------------------------------
		this.namebox.style.visibility = 'hidden';
		showSprite(dex, this.display);
		this.namebox.textContent = `#${dex}: ${NatDex[dex]}`;
		this.updateCounter();
	}
	updateCounter(){
		this.counter.textContent = `${this.current+1}/${this.included_dex_nums.length}`;
	}
	makeRibbon(){
		const ribbon = document.createElement("div");
		ribbon.classList.add("flex", "hbox", "ribbon");

		const finishbtn = document.createElement("button");
		finishbtn.textContent = "finish";
		finishbtn.onclick = () => changeScreens(this, new ResultsScreen(this.checkArr, this.correct, this.questions));
		
		finishbtn.style = "margin-left:auto;";
		ribbon.append(this.counter, finishbtn);
		
		return ribbon;
	}
	makeDisplay(){
		const display = document.createElement("div");
		display.classList.add("sprite_display");
		return display;
	}
	makeControls(){
		const controls = document.createElement("div");
		controls.classList.add("flex", "vbox");
		
		const btncont = document.createElement("div");
		btncont.classList.add("flex", "hbox");
		
		this.prevbtn = document.createElement("button");
		this.prevbtn.textContent = "prev.";
		this.prevbtn.classList.add("flex-grow-item");
		this.prevbtn.disabled = true;
		
		this.nextbtn = document.createElement("button");
		this.nextbtn.textContent = "next";
		this.nextbtn.classList.add("flex-grow-item");
		this.nextbtn.onclick = () => this.nextPressed();
		
		btncont.append(this.prevbtn, this.nextbtn);
		
		this.checkbtn = document.createElement("button");
		this.checkbtn.textContent = "Check Answer";
		this.checkbtn.onclick = () => this.checkButtonPressed();
		
		controls.append(this.checkbtn, btncont);
		
		return controls;
	}
	checkButtonPressed(){
		const guess = this.user_input.value;
		const dexno = this.included_dex_nums[this.current];
		const answer = NatDex[dexno]; //pokemon name
		const is_correct = this.checkAnswer(answer, guess);
		
		this.checkbtn.disabled = true; //disable check button
		
		this.namebox.style.visibility = 'visible'; //show answer
		this.giveFeedback(is_correct);
		
		this.updateScore(dexno, is_correct);
	}
	nextPressed(){
		const checkDisabled = this.checkbtn.disabled;
		if(!checkDisabled){
			//if enabled count as incorrect
			this.updateScore(this.included_dex_nums[this.current], false);
		}
		this.current++;
		this.initQuestion(this.included_dex_nums[this.current]);
	}
	checkAnswer(answer, guess){
		if(guess === answer){
			return true;
		}
		else{
			return false;
		}
	}
	giveFeedback(is_correct){
		if(is_correct){
			//some vector graphic animation
			console.log("You got it right!");
			
		}
		else{
			//some vector graphic animation
			console.log("Nice Try!");
		}
	}
	updateScore(dexno, is_correct){
		//determine which gen it came from
		let homegen = -1;
		for(const [index, gen] of genminmax.entries()){
			if(dexno >= gen[0] && dexno <= gen[1]){
				homegen = index;
				break;
			}
		}
		//increment question
		this.questions[homegen]++
		//increment correct 
		if(is_correct){
			this.correct[homegen]++;
		}
	}
}