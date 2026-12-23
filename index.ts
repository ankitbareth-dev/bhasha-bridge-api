
const PORT = Number(process.env.PORT) || 5000;

Bun.serve({
  port: PORT,

  fetch() {
    return new Response("BhashaBridge API is running/");
  },
});

console.log(`Server running at http://localhost:${PORT}`);