const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// READ - Show all employees
router.get("/", async (req, res) => {
    const employees = await Employee.find();
    res.render("index", { employees });
});

// CREATE - Show add form
router.get("/add", (req, res) => {
    res.render("add");
});
// CREATE - Add employee
router.post("/add", async (req, res) => {
    await Employee.create(req.body);
    res.redirect("/");
});
// UPDATE - Show edit form
router.get("/edit/:id", async (req, res) => {
    const employee = await Employee.findById(req.params.id);
    res.render("edit", { employee });
});
// UPDATE - Update employee
router.put("/edit/:id", async (req, res) => {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
});
// DELETE - Delete employee
router.delete("/delete/:id", async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.redirect("/");
});
module.exports = router;
