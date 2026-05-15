//object familiarization
let person={
    name:"george",
    age:19,
    address:{
        city:"kochi",
        state:"kerala",
        country:"india"
    }
}
console.log(person["name"]);
console.log(person.age);
person.name="vijin"
console.log(person.name);
console.log(person.name,person.age);
console.log(`name : ${person.name}`)
console.log(person.address);
console.log(person.address.city);