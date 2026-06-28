console.log(this);

function ranveerOnAwardStage() {
  return typeof this;
}

console.log(ranveerOnAwardStage());

function ranveerWithNoScript() {
  return this;
}

console.log(ranveerWithNoScript());

const bollywoodFilm = {
  name: "Bajiro Mastani",
  lead: "Ranveer Singh",
  fxn() {
    console.log(this.name, this.lead);
  },
};

bollywoodFilm.fxn();

const filmDiractor = {
  name: "Sanjay leela Bansali",
  cast: ["Ranveer Singh", "Akshay kumar", "Kiara Advani"],

  fxn() {
    this.cast.forEach((name) => {
      console.log(name, this.name);
    });
  },
};

filmDiractor.fxn();

const filmSet = {
  crew: "Spot Boys",

  xyz() {
    console.log(this.crew);
    crew = "mirror boy";
    function abc() {
      console.log(this.crew);
    }
    abc();
  },
};

filmSet.xyz();
const filmSet2 = {
  crew: "Spot Boys",

  xyz() {
    console.log(this.crew);
    crew = "mirror boy";
    function abc() {
      console.log(this.crew);
    }
    abc();
    const asd = () => {
      console.log(this.crew);
    };
    asd();
  },
};

filmSet2.xyz();

// Detach Method

const obj = {
  name: "Ranveer",

  golu() {
    console.log(this.name);
  },
};

let aaa = obj.golu;
aaa();
