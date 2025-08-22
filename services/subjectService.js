const repo = require("../repositories/SubjectRepository");
const {response} = require("express");

module.exports = {
    getAllSubjects: function () {
        return repo.getSubjects();
    },
    findById: function (id) {
        subject = repo.getSubject(id);
        if (!subject)
            throw new Error(404, `Subject not found for ID ${id}`).status = 404;
        return subject;
    },
    addSubject: function(subject) {
        if(newSubject.id === undefind || newSubject === null || newSubject.id === "" ) {
            return  res.status(400).json("Bad request: missing id");
        }
        if (repo.getSubjects(newSubject.id)) {
            return  res.status(400).json("Bad request: duplicate id");
        }
        return repo.addSubject(subject);
    },
    updateSubject: function (id, project) {
    },
    removeSubject: function (id) {}
}