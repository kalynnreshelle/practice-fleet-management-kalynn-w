class Vehicle{
    constructor(type,make,model,year,mileage = 0, unit='km'){
    this.type = type;
    this.make = make;
    this.model = model;
    this.year =  year;
    this.mileage = mileage; //Use default values for mileage (e.g., 0).
    this.unit = unit;
}
drive(distance){
    this.mileage += distance;
};// increases vehiles mileage by given distance in kilometes or miles
get Details(){
    return `This is a, ${this.year} ${this.make} ${this.model}, Type: ${this.type}, Mileage: ${this.mileage} ${this.unit}`;
};

    
}

const classicCar = new Vehicle ('Car', 'Chevy', 'Astro', 1985,);

const classicMotorcycle = new Vehicle ('Motorcycle', 'Triumph', 'Bonneville', 2002, 5000, 'mi')

const classicTruck = new Vehicle ('Truck', 'Ford', 'F-150', 1998, 120000, 'km');

console.log(classicCar.Details);
console.log(classicMotorcycle.Details);
console.log(classicTruck.Details);

classicCar.drive(150);
console.log(`After driving, the new mileage of the classic car is: ${classicCar.mileage} ${classicCar.unit}`);

classicTruck.drive(300);
console.log(`After driving, the new mileage of the classic truck is: ${classicTruck.mileage} ${classicTruck.unit}`);

console.log(classicTruck.Details);

