
async function loadUsers() {
    try {
        console.log("Fetching users from API...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        users.forEach(user => {
            console.log(`${user.id}. ${user.name} - ${user.email}`);
        });

        console.log("Total users:", users.length);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

loadUsers();
