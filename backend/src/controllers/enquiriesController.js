const enquiryModel = require('../models/enquiryModel');

function validateEmail(email) {
  // Very basic regex for example
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}

function validateEnquiryBody(body) {
  const errors = {};

  if (!body.name || !body.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!body.email || !body.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(body.email.trim())) {
    errors.email = 'Please enter a valid email';
  }

  if (!body.message || !body.message.trim()) {
    errors.message = 'Message is required';
  }

  // product_id is optional but if present, must be number
  if (body.product_id && isNaN(Number(body.product_id))) {
    errors.product_id = 'product_id must be a number';
  }

  return errors;
}

async function createEnquiry(req, res, next) {
  try {
    const errors = validateEnquiryBody(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const { product_id, name, email, phone, message } = req.body;

    const created = await enquiryModel.createEnquiry({
      product_id: product_id ? Number(product_id) : null,
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : null,
      message: message.trim()
    });

    res.status(201).json({
      message: 'Enquiry submitted successfully',
      enquiry: created
    });
  } catch (err) {
    next(err);
  }
}

async function listEnquiries(req, res, next) {
  try {
    const enquiries = await enquiryModel.getEnquiries();
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createEnquiry,
  listEnquiries
};
