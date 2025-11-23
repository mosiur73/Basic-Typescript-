//array, object
// ts- tuple

let bagar: string[]= ['egs', 'milk', 'sugar', 'vegetable']

bagar.push('apple')
console.log(bagar);
let mixArr: (string| number)[] = ['eggs', 12, 'milk',3]
mixArr.push(33)

let coordinates:[number,number,number]= [23,43,98]

let couple:[string,number]=['Husbend', 3]


//reference type/object
const user:{
    organigation:string,
    firstName:string,
    midleName:string,
    lastName?:string,
    isMarid:boolean
}={
    organigation:'programing hero',
    firstName:'md',
    midleName:'mosiur',
    lastName:'rahman',
    isMarid:false

}
user.firstName='abdul'
user.organigation='programing'
console.log(user);

//Function