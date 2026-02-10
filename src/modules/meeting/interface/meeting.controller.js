const service = require("../service/meeting.service");

function validateTimes(startTime, endTime) {
  return new Date(startTime) < new Date(endTime);
}

async function createMeeting(req, res) {
  const { userId, title, startTime, endTime } = req.body;

  if (!userId || !title || !startTime || !endTime) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!validateTimes(startTime, endTime)) {
    return res.status(400).json({ message: "startTime must be before endTime" });
  }

  try {
    const meeting = await service.createMeeting(req.body);
    res.status(201).json(meeting);
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
}

async function getMeeting(req, res) {
  const meeting = await service.getMeetingById(req.params.id);
  if (!meeting) return res.status(404).json({ message: "Meeting not found" });
  res.json(meeting);
}

async function listMeetings(req, res) {
  const meetings = await service.listMeetings(req.query);
  res.json(meetings);
}

async function updateMeeting(req, res) {
  const { startTime, endTime } = req.body;
  if (startTime && endTime && !validateTimes(startTime, endTime)) {
    return res.status(400).json({ message: "startTime must be before endTime" });
  }

  try {
    const updated = await service.updateMeeting(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Meeting not found" });
    res.json(updated);
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
}

async function deleteMeeting(req, res) {
  const ok = await service.deleteMeeting(req.params.id);
  if (!ok) return res.status(404).json({ message: "Meeting not found" });
  res.status(204).send();
}

module.exports = {
  createMeeting,
  getMeeting,
  listMeetings,
  updateMeeting,
  deleteMeeting,
};
