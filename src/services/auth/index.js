const prisma = require("../../configs/database");
const bcrypt = require("bcryptjs");

async function findUserByEmail(email) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    return existingUser;
  } catch (error) {
    console.log("Error finding user by email:", error);
    throw new Error("Error finding user by email. Try again later.");
  }
}

async function createUser(data) {
  try {
    const hashedPassword = await bcrypt.hash(data.password, 8);
    /*     const isExistingUser = await findUserByEmail(data.email);

    if (isExistingUser) {
      throw new Error("This email is already registered.");
    } */

    const newUser = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
        address: data.address,
      },
    });
    return newUser;
  } catch (error) {
    console.log("Error creating user:", error);
    throw new Error("Error creating user. Try again later.");
  }
}

function verifyPassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

module.exports = {
  findUserByEmail,
  createUser,
  verifyPassword,
};
