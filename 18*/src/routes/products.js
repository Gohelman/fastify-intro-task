export default (app, db) => {
  app.get("/products/new", (req, res) => {
    res.view("src/views/products/new");
  });

  // BEGIN (write your solution here)
  app.get("/products", (req, reply) => {
    db.all("SELECT * FROM products ORDER BY id", (error, products) => {
      if (error) return reply.send(error);
      return reply.view("src/views/products/index", { products });
    });
  });

  app.get("/products/:id", ({ params }, reply) => {
    db.get("SELECT * FROM products WHERE id = ?", [params.id], (error, product) => {
      if (error) return reply.send(error);
      if (!product) return reply.code(404).send("Product not found");
      return reply.view("src/views/products/show", { product });
    });
  });

  app.post("/products", ({ body }, reply) => {
    const { title, description, price } = body;
    if (!title || price == null || price === "" || !Number.isFinite(Number(price))) {
      return reply.code(400).send("Invalid product");
    }
    db.run(
      "INSERT INTO products (title, description, price) VALUES (?, ?, ?)",
      [title, description, Number(price)],
      (error) => {
        if (error) return reply.send(error);
        return reply.redirect("/products");
      }
    );
  });
  // END
};
