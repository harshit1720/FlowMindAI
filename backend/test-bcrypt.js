const bcrypt = require("bcrypt");

async function testPassword() {

  const password = "DemoPass123";

  // Register: Password hash
  const hashedPassword = await bcrypt.hash(password, 10);

  console.log("Hashed Password:", hashedPassword);

  // Login: Password check
  const isMatch = await bcrypt.compare(
    "wwwPass123",
    hashedPassword
  );

  console.log("Password Match:", isMatch);

}

testPassword();