
const express = require("express");
const router = express.Router();
const supabase = require("../db");
const { checkItem } = require("../validate");

// GET all books
router.get("/", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("books")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw error;
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
});

// GET one book
router.get("/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("books")
      .select("*")
      .eq("id", req.params.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Book not found" });

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
});

// CREATE book
router.post("/", async (req, res, next) => {
  try {
    const message = checkItem(req.body);
    if (message) return res.status(400).json({ message });

    const { data, error } = await supabase
      .from("books")
      .insert([req.body])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
});

// UPDATE book
router.patch("/:id", async (req, res, next) => {
  try {
    const message = checkItem(req.body, true);
    if (message) return res.status(400).json({ message });

    const { data, error } = await supabase
      .from("books")
      .update(req.body)
      .eq("id", req.params.id)
      .select()
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Book not found" });

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
});

// DELETE book
router.delete("/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("books")
      .delete()
      .eq("id", req.params.id)
      .select()
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Book not found" });

    res.status(200).json({ message: "Book deleted successfully", data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
