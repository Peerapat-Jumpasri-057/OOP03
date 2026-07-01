enum Role {
    Admin,
    Editor,
    Viewer
}

interface User {
    username: string;
    email: string;
    role: Role;
}

function checkAccess(user: User): void {
    if (user.role === Role.Admin) {
        console.log(`${user.username} เป็นแอดมิน ได้สิทธิ์แก้ไขทุกอย่าง`);
    } else if (user.role === Role.Editor) {
        console.log(`${user.username} เป็นอีดิเตอร์ ได้สิทธิ์ดูและแก้ไขข้อมูล`);
    } else {
        console.log(`${user.username} เป็นวิวเวอร์ ได้สิทธิ์ดูข้อมูลเพียงอย่างเดียว`);
    }
}

const user1: User = {
    username: "Suvimol",
    email: "Suvimol@npru.ac.th",
    role: Role.Admin
};

const user2: User = {
    username: "Krisada",
    email: "Krisada@npru.ac.th",
    role: Role.Viewer
};

checkAccess(user1);
checkAccess(user2);