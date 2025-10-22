class car {
    constructor(type, year, color) {
        this.type = type;
        this.year = year;
        this.newcar = year >= 2010;
        this.color = color;
    }

    ReadNames() {
        console.log(this.type);
    }

    ReadAdults() {
        if (this.newcar) {
            console.log("new car: " + this.type);
        }
    }
}

const bmw = new car("sedan", 2015, "blue");
const audi = new car("combi", 1999, "red");

bmw.ReadNames();
audi.ReadNames();

bmw.ReadAdults();
audi.ReadAdults();