const {
  findUserByEmail,
  createUser,
  verifyPassword,
} = require("../../services/auth");

function verifySession(req, res) {
  if (req.session.userId) {
    return res.redirect("/tasks");
  }
}

function getLogin(req, res) {
  verifySession(req, res);
  res.render("main", { title: "login", body: "content/login" });
}

async function postLogin(req, res) {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (user && (await verifyPassword(password, user.password))) {
      req.session.userId = user.id;
      req.session.userName = user.name;
      res.redirect("/tasks");
    } else {
      res.redirect("/login?error=invalid");
    }
  } catch (error) {
    console.log("Error at login:", error);
    res.redirect("/login?error=server");
  }
}

function getRegister(req, res) {
  verifySession(req, res);
  /*   if (req.session.userId) {
    return res.redirect("/tasks");
  } */
  res.render("main", { title: "Registrar-se", body: "content/register" });
}

async function postRegister(req, res) {
  const { name, email, password, phone, address } = req.body;
  try {
    const isExistingUser = await findUserByEmail(email);
    if (isExistingUser) {
      return res.redirect("/register?error=email_exists");
    }
    await createUser({ name, email, password, phone, address });
    res.redirect("/login?isRegister=true");
  } catch (error) {
    console.error("Error signing up", error);
    res.redirect("/register?error=unknown");
  }
}

function logout(req, res) {
  req.session.destroy();
  res.redirect("/login");
}

module.exports = {
  getLogin,
  getRegister,
  postLogin,
  postRegister,
  logout,
};
