const { Op } = require("sequelize");
const Meeting = require("../model/meeting.model");

async function hasConflict({ userId, startTime, endTime, excludeId }) {
  return Meeting.findOne({
    where: {
      userId,
      ...(excludeId ? { id: { [Op.ne]: excludeId } } : {}),
      startTime: { [Op.lt]: endTime },
      endTime: { [Op.gt]: startTime },
    },
  });
}

async function createMeeting(data) {
  const conflict = await hasConflict(data);
  if (conflict) {
    const err = new Error("Time slot already booked");
    err.status = 400;
    throw err;
  }
  return Meeting.create(data);
}

async function getMeetingById(id) {
  return Meeting.findByPk(id);
}

async function listMeetings(filters) {
  const where = {};
  if (filters.userId) where.userId = filters.userId;
  if (filters.startDate && filters.endDate) {
    where.startTime = { [Op.gte]: filters.startDate };
    where.endTime = { [Op.lte]: filters.endDate };
  }
  return Meeting.findAll({ where, order: [["startTime", "ASC"]] });
}

async function updateMeeting(id, data) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) return null;

  const conflict = await hasConflict({
    userId: data.userId ?? meeting.userId,
    startTime: data.startTime ?? meeting.startTime,
    endTime: data.endTime ?? meeting.endTime,
    excludeId: id,
  });

  if (conflict) {
    const err = new Error("Time slot already booked");
    err.status = 400;
    throw err;
  }

  return meeting.update(data);
}

async function deleteMeeting(id) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) return null;
  await meeting.destroy();
  return true;
}

module.exports = {
  createMeeting,
  getMeetingById,
  listMeetings,
  updateMeeting,
  deleteMeeting,
};
