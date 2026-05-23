const express = require("express");

const router = express.Router();

const Student = require("../model/student");


// CREATE
router.post("/", async (req, res) => {

    const student = new Student(req.body);

    const savedStudent = await student.save();

    res.json(savedStudent);
});


// READ
router.get("/", async (req, res) => {

    const students = await Student.find();

    res.json(students);
});


// UPDATE
router.put("/:id", async (req, res) => {

    const updatedStudent =
    await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updatedStudent);
});


// DELETE
router.delete("/:id", async (req, res) => {

    await Student.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Deleted"
    });
});

module.exports = router;