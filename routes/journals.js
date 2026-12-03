const router = require('express').Router();
const db = require('../db')

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, title, volume_num, blurb, cover_image, file_path, publish_date FROM journals WHERE is_published = 1 ORDER BY publish_date DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});
module.exports = router;