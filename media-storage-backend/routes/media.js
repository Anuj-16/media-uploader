import express from "express";
import multer from "multer";
import multerS3 from "multer-s3";
import s3 from "../config/s3.js";
import Media from "../models/Media.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { configDotenv } from "dotenv";
configDotenv();

const router = express.Router();

const upload = multer({

  storage: multerS3({

    s3: s3,

    bucket: process.env.AWS_BUCKET_NAME,

    metadata: (req, file, cb) => {
      cb(null, { fieldName: file.fieldname });
    },

    key: (req, file, cb) => {
      const fileName = Date.now().toString();
      cb(null, fileName);
    },

  }),

});

router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  async (req, res) => {

    const media = await Media.create({

      user: req.user.id,

      url: req.file.location,

      key: req.file.key,

    });

    res.json(media);

  }
);

router.get("/", authMiddleware, async (req, res) => {

  const media = await Media.find({
    user: req.user.id,
  });

  res.json(media);

});

export default router;
