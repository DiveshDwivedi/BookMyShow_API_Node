const Show = require('../models/show.model');

const create = (data) => {
  return Show.create(data);
};

const findById = (id) => {
  return Show.findById(id);
};

const find = (filter = {}) => {
return Show.find(filter);
};

const findOne = (filter = {}) => {
    return Show.findOne(filter);
};


const updateById = (id, data) => {
  return Show.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

const deleteById = (id) => {
  return Show.findByIdAndDelete(id);
};

module.exports = {
  create,
  findById,
  find,
  findOne,
  updateById,
  deleteById
};