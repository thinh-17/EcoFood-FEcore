export async function testCoreFlow() {
  const response = await fetch("http://localhost:8080/api/test/core");

  if (!response.ok) {
    throw new Error("Failed to call backend");
  }

  return response.text();
}