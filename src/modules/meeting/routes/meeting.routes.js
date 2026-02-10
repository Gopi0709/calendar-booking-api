const express = require("express");
const controller = require("../interface/meeting.controller");

const router = express.Router();

router.post("/", controller.createMeeting);
router.get("/", controller.listMeetings);
router.get("/:id", controller.getMeeting);
router.put("/:id", controller.updateMeeting);
router.delete("/:id", controller.deleteMeeting);

module.exports = router;
