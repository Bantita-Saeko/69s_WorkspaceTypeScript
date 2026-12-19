// IF with Object
type User = {
    name:string,
    isAdmin: boolean
};

const user:User = {name: "Mr.Cha", isAdmin: true}

if (user.isAdmin) {
    console.log(user.name)
} else {
    console.log("No name")
}

let isNull: string|null = null;


isNull = 'Cha';
if (isNull == null) {
    console.log("Null data")
} else {
    console.log('ข้อมูลคือ', user)
}