import { Request, Response } from "express";
import { User } from "../models/user.model";
import bycrpt from "bcrypt";
import { generateToken } from "../utils/token";

export const register = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  // TODO: read name, email, password from req.body
  // TODO: missing fields -> 400
  // TODO: email already exists -> 400
  // TODO: hash password with bcrypt (10 rounds)
  // TODO: User.create(...)
  // TODO: 201 { message: "User registered successfully" }
  // TODO: wrap in try/catch -> 500
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json("All fields required.");
    }

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "Email Already Exists." });
    }

    const hash = await bycrpt.hash(
      password,
      process.env.BYCRYPT_SALT as string,
    );

    await User.create({ name, email, password: hash });

    return res.status(201).json({ message: "User created successfully." });
  } catch (eror) {
    return res.status(500).json({ message: "Server error." });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  // TODO: find user by email; not found -> 401 "Invalid credentials"
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  // TODO: generateToken({ id, email, role })
  // TODO: 200 { token }
  // TODO: wrap in try/catch -> 500

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ message: "Invalid Credentials." });

    const match = bycrpt.compare(password, user.password);

    if (!match)
      return res.status(401).json({ message: "Invalid Credentials." });

    const token = generateToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};
