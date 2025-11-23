// union |

type UserRole = "admin" | "user";

const getDashboard =(role:UserRole)=>{
    if(role==="admin"){
        return "admin dashboard"
    }else if(role==="user"){
        return "user dashboard"
    }else{
        return "gest dashboard"
    }
}
getDashboard('user')


// intersection &

type Employee = {
  id: string;
  name: string;
  phoneNo: string;
};

type Manager = {
  designation: string;
  teamSize: number;
};

type EmployeeManager = Employee & Manager;

const ChowdhuryShaheb: EmployeeManager = {
  id: "123",
  name: "Chowdhury Shaheb",
  phoneNo: "017",
  designation: "manager",
  teamSize: 20,
};