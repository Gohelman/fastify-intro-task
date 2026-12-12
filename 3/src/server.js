import _ from "lodash";
import fastify from "fastify";
import getUsers from "./utils.js";

export default () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  app.get("/users", async ({ query }) => {
    const page = Math.max(1, _.toInteger(query.page) || 1);
    const per = Math.max(1, _.toInteger(query.per) || 5);
    const offset = (page - 1) * per;
    return users.slice(offset, offset + per);
  });
  // END

  return app;
};
