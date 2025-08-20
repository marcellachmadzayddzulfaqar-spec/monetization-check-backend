const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const { transcribeAudio, detectMusic } = require('../services/aiServices');

const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('video'), async (req, res) => {
  const videoPath = req.file.path;
  const audioPath = videoPath + '.mp3';

  try {
    const ffmpeg = require('fluent-ffmpeg');
    await new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .output(audioPath)
        .on('end', resolve)
        .on('error', reject)
        .run();
    });

    const transcript = await transcribeAudio(audioPath);
    const musicResult = await detectMusic(audioPath);

    res.json({
      success: true,
      transcript,
      musicResult,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    fs.unlink(videoPath, () => {});
    fs.unlink(audioPath, () => {});
  }
});

module.exports = router;