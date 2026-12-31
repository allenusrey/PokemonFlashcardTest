class ResultsScreen extends Screen{
	constructor(checkArr, correct, questions){
		super("results");
		this.self.classList.add("flex", "vbox");
		
		this.checkArr = checkArr;
		this.correct = correct;
		this.questions = questions;
		//create child elements here
		this.ribbon = this.makeRibbon();
		this.self.append(this.ribbon, this.makeTable());		
	}
	makeTable(){
		//what should happen when this screen appears?
		const table = document.createElement("table");
		const genCol = document.createElement("th");
		genCol.textContent = "Generation";
		const scoreCol = document.createElement("th");
		scoreCol.textContent = "Score";
		table.append(genCol, scoreCol);
		
		for(const [index, gen] of this.checkArr.entries()){
			if(!gen){}
			else{
				const tr = document.createElement("tr");
				const tdg = document.createElement("td");
				const tds = document.createElement("td");
				
				tdg.textContent = genstr[index];
				tds.textContent = `${this.correct[index]}/${this.questions[index]}`;
				
				tr.append(tdg, tds);
				table.append(tr);
			}
		}
		const ttr = document.createElement("tr");
		ttr.style = "font-weight:bold;"
		const t = document.createElement("td");
		const ts = document.createElement("td");
				
		t.textContent = "TOTAL";
		ts.textContent = `${this.correct.reduce((sum, num) => sum + num, 0)}/${this.questions.reduce((sum, num) => sum + num, 0)}`;
				
		ttr.append(t, ts);
		table.append(ttr);
		return table;
		//set rules about what should be enabled or disabled
		
	}
	makeRibbon(){
		const ribbon = document.createElement("div");
		ribbon.classList.add("flex", "hbox", "ribbon");

		const homebtn = document.createElement("button");
		homebtn.textContent = "Home";
		homebtn.onclick = () => changeScreens(this, new HomeScreen());
		
		ribbon.append(homebtn);
		
		return ribbon;
	}	
	getResults(){
		for(const [index, gen] of this.checkArr.entries()){
			if(!gen){}
			else{
				console.log(`${genstr[index]}->${this.correct[index]}/${this.questions[index]}`);
			}
		}
		console.log(`total->${this.correct.reduce((sum, num) => sum + num, 0)}/${this.questions.reduce((sum, num) => sum + num, 0)}`);
	}
}