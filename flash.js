class FlashScreen extends Screen{
	constructor(checkArr){
		super("flash");
		this.self.classList.add("flex", "vbox");
		
		this.checkArr = checkArr;
		this.included_dex_nums = makeExpandedDexList(this.checkArr);
		
		this.counter = document.createElement("p");
		this.ribbon = this.makeRibbon();
		this.display = this.makeDisplay()
		this.namebox = document.createElement("div");
		this.namebox.classList.add("namebox");
		this.controls = this.makeControls();
		
		this.self.append(this.ribbon, this.display, this.namebox, this.controls);
		this.init();
	}
	init(){
		this.current = 0
		this.included_dex_nums = shuffleInPlace(this.included_dex_nums);
		this.initQuestion(this.included_dex_nums[this.current]);
	}
	initQuestion(dex){
		this.checkbtn.disabled = false;
		//prev next disable logic-----------
		if(this.current <= 0){
			this.prevbtn.disabled = true;
			this.nextbtn.disabled = false;
		}
		else if(this.current > 0 && this.current < this.included_dex_nums.length-1){
			this.nextbtn.disabled = false;
			this.prevbtn.disabled = false;
		}
		else{
			this.nextbtn.disabled = true;
			this.prevbtn.disabled = false;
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

		const backbtn = document.createElement("button");
		backbtn.textContent = "back";
		backbtn.onclick = () => changeScreens(this, new HomeScreen());
		
		this.counter.style = "margin-left:auto;";
		ribbon.append(backbtn, this.counter);
		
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
		this.prevbtn.addEventListener('click', e => {
			this.current--;
			this.initQuestion(this.included_dex_nums[this.current]);
		});
		
		this.nextbtn = document.createElement("button");
		this.nextbtn.textContent = "next";
		this.nextbtn.classList.add("flex-grow-item");
		this.nextbtn.addEventListener('click', e => {
			this.current++;
			this.initQuestion(this.included_dex_nums[this.current]);
		});
		
		btncont.append(this.prevbtn, this.nextbtn);
		
		this.checkbtn = document.createElement("button");
		this.checkbtn.textContent = "Check Answer";
		this.checkbtn.addEventListener('click', e => {
			this.namebox.style.visibility = (this.namebox.style.visibility === 'hidden') ? 'visible' : 'hidden';
		});
		
		controls.append(this.checkbtn, btncont);
		
		return controls;
	}
}