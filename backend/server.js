const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const db = require("./db");
const bcrypt = require("bcrypt");


const app = express();
app.use(cors());
app.use(express.json()); 


const PORT = 5000;

let topics = [
  {
    id: 1,
    name: "Java"
  },
  {
    id: 2,
    name: "React"
  },
  {
    id: 3,
    name: "Node.js"
  }
];

//middleware check krega authication and extra chize
const logger = (req, res, next) => {
  console.log("Request received!");

  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Time:", new Date().toLocaleTimeString());

  next();
};

//middleware checks header
const checkApp = (req, res, next) => {
  const appName = req.headers["x-app-name"];

  if (!appName) {
    return res.status(400).json({
      message: "App name header is required"
    });
  }

  next();
};

//authenticateToken middleware
const authenticateToken = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization token missing"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};
//check admin middleware
const checkAdmin = (req, res, next) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied! Admin only."
    });
  }

  next();
};


app.use(logger);
app.use(checkApp);

app.get("/", (req, res) => {
  res.send("Welcome to FlowMind AI Backend!");
});

app.get("/api/topics", (req, res) => {
  try {
    res.json({
      message: "All topics fetched successfully!",
      topics: topics
    });

  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
  }
});
app.get("/api/topics/:id", (req, res) => {
  const topicId = req.params.id;

  res.json({
    message: "Specific topic requested",
    id: topicId
  });
});

app.get(
  "/api/admin",
  authenticateToken,
  checkAdmin,
  (req, res) => {

    res.json({
      message: "Welcome Admin! You have access.",
      user: req.user
    });

  }
);

app.get("/api/profile", authenticateToken, (req, res) => {

  res.json({
    message: "Welcome! You are authenticated.",
    user: req.user
  });

});

app.get("/api/search", (req, res) => {
  const category = req.query.category;

  res.json({
    message: "Category received",
    category: category
  });
});

app.post("/api/topics", (req, res) => {
  try {
    const topicName = req.body.topic;

    if (!topicName || !topicName.trim()) {
      return res.status(400).json({
        message: "Topic name is required"
      });
    }

    const newTopic = {
      id: topics.length + 1,
      name: topicName.trim()
    };

    topics.push(newTopic);

    res.status(201).json({
      message: "New topic created successfully!",
      topic: newTopic
    });

  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
  }
});

app.put("/api/topics/:id", (req, res) => {
  const topicId = Number(req.params.id);
  const topicName = req.body.name;
if (!topicName || !topicName.trim()) {
  return res.status(400).json({
    message: "Topic name is required"
  });
}
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return res.status(404).json({
      message: "Topic not found"
    });
  }

 topic.name = topicName.trim();

  res.json({
    message: "Topic updated successfully!",
    topic: topic
  });
});

app.delete("/api/topics/:id", (req, res) => {
  const topicId = Number(req.params.id);

  const topicIndex = topics.findIndex(
    (item) => item.id === topicId
  );

  if (topicIndex === -1) {
    return res.status(404).json({
      message: "Topic not found"
    });
  }

  const deletedTopic = topics.splice(topicIndex, 1);

  res.json({
    message: "Topic deleted successfully!",
    topic: deletedTopic[0]
  });
});


app.get("/api/verify-token", (req, res) => {

 const authHeader = req.headers.authorization;

if (!authHeader || !authHeader.startsWith("Bearer ")) {
  return res.status(401).json({
    message: "Authorization token missing"
  });
}

const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    res.json({
      message: "Token is valid!",
      user: decoded
    });

  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }

});

//Account creating
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check if email already exists
        const [existingUsers] = await db.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user into database
        const [result] = await db.query(
            "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "Registration successful!",
            userId: result.insertId
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

//login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // 2. Find user by email
        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // 3. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 4. Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // 5. Send response
        res.status(200).json({
            message: "Login successful!",
            token: token
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});