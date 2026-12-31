class PokedexScreen extends Screen{
	constructor(checkArr){
		super("pokedex");
		this.self.classList.add("flex", "vbox");
		
		//create child elements here
		this.checkArr = checkArr;
		this.top_ribbon = this.makeRibbon();
		this.pokedex_grid = this.makeGrid();
		this.self.append(this.top_ribbon, this.pokedex_grid);
		this.init();
	}
	init(){
		//what should happen when this screen appears?
		this.fillDex(makeExpandedDexList(this.checkArr));
		//set rules about what should be enabled or disabled
		this.pokedex_grid.classList.add("three");
	}
	makeRibbon(){
		const ribbon = document.createElement("div");
		ribbon.classList.add("flex", "hbox", "ribbon");

		const viewbtn = document.createElement("button");
		viewbtn.id = "toggle_view_btn";
		viewbtn.style="margin-left:auto;";
		viewbtn.textContent = "five";
		viewbtn.onclick = () => this.toggleView();
		
		const backbtn = document.createElement("button");
		backbtn.textContent = "back";
		backbtn.onclick = () => changeScreens(this, new HomeScreen());
		
		ribbon.append(backbtn, viewbtn);
		
		return ribbon;
	}
	makeGrid(){
		const grid = document.createElement("div");
		grid.classList.add("grid");
		grid.id = "dex_grid";
		return grid;
	}
	fillDex(included_dex_nums){
		for(let i=0; i<included_dex_nums.length; i++){
			const entry = document.createElement('div');
			entry.classList.add("flex", "vbox", "entry");
			
			const spr = document.createElement('div');
			spr.classList.add("sprite_display");
			showSprite(included_dex_nums[i], spr);
			
			const name = document.createElement('div');
			name.classList.add('namebox');
			name.textContent = `#${included_dex_nums[i]}: ${NatDex[included_dex_nums[i]]}`;
			
			entry.appendChild(spr);
			entry.appendChild(name);
			
			this.pokedex_grid.appendChild(entry);
		}
	}
	toggleView(){
		const tvb = document.getElementById("toggle_view_btn");
		if(this.pokedex_grid.classList.contains('three')){
			this.pokedex_grid.classList.replace('three', 'five');
			tvb.textContent = "three";
		}
		else{
			this.pokedex_grid.classList.replace('five', 'three');
			tvb.textContent = "five";
		}
	}
}