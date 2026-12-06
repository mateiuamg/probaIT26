import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";

const app = express();
const PORT = 5500;
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://mateiugeorgealexandru_db_user:REK1OBhxUciEXkdL@ws.eivqkfo.mongodb.net/";

app.use(cors());
app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Bravo Ba !!"))
  .catch((err) => console.error("Eroare :", err));

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    telephone: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

const vlogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    tags: { type: [String], default: [] },
    views: { type: String, default: "0 views" },
    timeAgo: { type: String, default: "Just now" },
    turtles: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Vlog = mongoose.model("Vlog", vlogSchema);

app.post("/api/signup", async (req, res) => {
  try {
    const { fullName, telephone, email, password, confirmPassword } = req.body;

    if (!fullName || !telephone || !email || !password) {
      return res.status(400).json({ message: "Completează toate câmpurile obligatorii." });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ message: "Parolele nu coincid." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Există deja un cont cu acest email." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      telephone,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Cont creat cu succes!",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Eroare la signup:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Completează emailul și parola." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Email sau parolă incorectă." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Email sau parolă incorectă." });
    }

    return res.status(200).json({
      message: "Autentificare reușită!",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Eroare la login:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.get("/api/profile/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select(
      "_id fullName email createdAt"
    );

    if (!user) {
      return res.status(404).json({ message: "Utilizatorul nu a fost găsit." });
    }

    const vlogs = await Vlog.find({ userId: user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      user: {
        id: user._id,
        username: user.fullName,
        email: user.email,
        subscribers: 0,
      },
      vlogs: vlogs.map((v) => ({
        id: v._id,
        title: v.title,
        description: v.description,
        tags: v.tags,
        views: v.views,
        timeAgo: v.timeAgo,
        turtles: v.turtles,
      })),
    });
  } catch (error) {
    console.error("Eroare la profil:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.post("/api/vlogs", async (req, res) => {
  try {
    const { userId, title, description, tags } = req.body;

    if (!userId || !title) {
      return res.status(400).json({ message: "Lipsesc userId sau title." });
    }

    const created = await Vlog.create({
      userId,
      title,
      description: description || "",
      tags: Array.isArray(tags) ? tags : [],
    });

    return res.status(201).json({
      id: created._id,
      title: created.title,
      description: created.description,
      tags: created.tags,
      views: created.views,
      timeAgo: created.timeAgo,
      turtles: created.turtles,
    });
  } catch (error) {
    console.error("Eroare la creare vlog:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.delete("/api/vlogs/:id", async (req, res) => {
  try {
    const deleted = await Vlog.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }
    return res.status(200).json({ message: "Vlog șters." });
  } catch (error) {
    console.error("Eroare la ștergere vlog:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.post("/api/vlogs/:id/turtle", async (req, res) => {
  try {
    const updated = await Vlog.findByIdAndUpdate(
      req.params.id,
      { $inc: { turtles: 1 } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    return res.status(200).json({ turtles: updated.turtles });
  } catch (error) {
    console.error("Eroare la reacție:", error);
    return res.status(500).json({ message: "Eroare internă de server." });
  }
});

app.listen(PORT, () => {
  console.log(`Hai ca poti!!!`);
});