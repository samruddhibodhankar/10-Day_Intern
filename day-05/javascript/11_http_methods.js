
const API_URL = "https://jsonplaceholder.typicode.com/users";

async function testHTTPMethods() {
    try {
        // POST: Create a new employee
        const postResponse = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: "Samruddhi Bodhankar",
                email: "samruddhi@example.com"
            })
        });

        const newEmployee = await postResponse.json();
        console.log("POST - Created:", newEmployee);

        // PUT: Update an existing employee
        const putResponse = await fetch(`${API_URL}/1`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: 1,
                name: "Updated Employee",
                email: "updated@example.com"
            })
        });

        const updatedEmployee = await putResponse.json();
        console.log("PUT - Updated:", updatedEmployee);

        // DELETE: Delete an employee
        const deleteResponse = await fetch(`${API_URL}/1`, {
            method: "DELETE"
        });

        console.log("DELETE - Status:", deleteResponse.status);
        console.log("All requests completed!");
    } catch (error) {
        console.log("API request failed:", error.message);
    }
}

testHTTPMethods();
