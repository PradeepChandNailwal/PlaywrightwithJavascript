import { test, expect } from "@playwright/test";

test("Get API test with Parameter", async ({ request }) => {
    const response = await request.get(`${process.env.apiUrl}/7`);
    let statusCode = response.status();
    console.log("Status code: " + statusCode);    
    let responseBody = await response.json();
    console.log("Response body: " + JSON.stringify(responseBody));
});

test("Get API test without Parameter", async ({ request }) => {
    const response = await request.get(`${process.env.apiUrl}`);
    let statusCode = response.status();
    console.log("Pradeep status code: " + statusCode);
    let responseBody = await response.json();
    console.log("Pradeep response body: " + responseBody);
});

test("POST API test", async ({ request }) => {

    const requestBody = {
        name: "Santosh Apple MacBook Pro 16",
        data: {
            year: 2019,
            price: 1849.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB"
        }
    };

    const response = await request.post(`${process.env.apiUrl}`, {
        data: requestBody
    });

    let statusCode = response.status();
    console.log(statusCode);
    let responseBody = await response.json();
    console.log(responseBody);
});

test("PUT API test", async ({ request }) => {

    const requestBody = {
        "name": "Anchal MacBook Pro 16",
        "data": {
            "year": 2019,
            "price": 2049.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB",
            "color": "silver"
        }
    };

    const response = await request.put(`${process.env.apiUrl}/ff8081819d62221a019d666a2fc10783`, {
        data: requestBody
    });

    let statusCode = response.status();
    console.log(statusCode);
    let responseBody = await response.json();
    console.log(responseBody);
});

test("Basic Auth verification using Postman Echo", async ({ request }) => {
    const authHeader = `Basic ${Buffer.from("postman:password").toString("base64")}`;
    const response = await request.get("https://postman-echo.com/basic-auth", {
        headers: {
            authorization: authHeader
        }
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log("Basic Auth response:", responseBody);

    expect(responseBody.authenticated).toBe(true);
    
});

