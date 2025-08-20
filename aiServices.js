const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');

const transcribeAudio = async (filePath) => {
  const form = new FormData();
  form.append('file', fs.createReadStream(filePath));
  form.append('model', 'whisper-1');

  const response = await axios.post('https://api.openai.com/v1/audio/transcriptions', form, {
    headers: {
      ...form.getHeaders(),
      Authorization: `Bearer YOUR_OPENAI_API_KEY`,
    },
  });

  return response.data.text;
};

const detectMusic = async (filePath) => {
  const form = new FormData();
  form.append('file', fs.createReadStream(filePath));
  form.append('api_token', 'YOUR_AUDD_API_KEY');

  const response = await axios.post('https://api.audd.io/', form, {
    headers: form.getHeaders(),
  });

  return response.data.result;
};

module.exports = { transcribeAudio, detectMusic };