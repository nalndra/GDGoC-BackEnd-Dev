interface User {
    id: number;
    username: string;
    email: string;
}

class UserAccount implements User {
    id: number;
    username: string;
    email: string;

    constructor(id: number, username: string, email: string) {
        this.id = id;
        this.username = username;
        this.email = email;
    }

    getProfile(): void {
        console.log(`Username: ${this.username}`);
        console.log(`Email: ${this.email}`);
    }
}

const user1 = new UserAccount(1, "fahri123", "jrotty@fmail.com");
console.log("=== Profile User ===");
user1.getProfile();

const user2 = new UserAccount(2, "kesi_cantik", "kesi@kesmail.com");
console.log("\n=== Profile User 2 ===");
user2.getProfile();
