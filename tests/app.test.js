
const request = require("supertest");
const app = require("../src/server");

describe("Node DevOps API Tests", () => {

  test("GET / should return welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message)
      .toBe("Node DevOps Project is running!");
  });

  test("GET /health should return healthy", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("healthy");
  });

  test("GET /products should return products", async () => {
    const response = await request(app).get("/products");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test("GET /error should return 500", async () => {
    const response = await request(app).get("/error");

    expect(response.statusCode).toBe(500);
  });

});
