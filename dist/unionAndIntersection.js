"use strict";
// union |
Object.defineProperty(exports, "__esModule", { value: true });
const getDashboard = (role) => {
    if (role === "admin") {
        return "admin dashboard";
    }
    else if (role === "user") {
        return "user dashboard";
    }
    else {
        return "gest dashboard";
    }
};
getDashboard('user');
const ChowdhuryShaheb = {
    id: "123",
    name: "Chowdhury Shaheb",
    phoneNo: "017",
    designation: "manager",
    teamSize: 20,
};
//# sourceMappingURL=unionAndIntersection.js.map