import *as controller from '../controllers/albumsControllers.js';
import { Router } from 'express';
const router = Router();

let albums = [
    { id: 1, name: "The Dark Side of the Moon", artist: "Pink Floyd", year: "1973"},
    { id: 2, name: "Abbey Road", artist: "The Beatles", year: "1969"},
    { id: 3, name: "Bark at the Moon", artist: "Ozzy Osbourne", year: "1983"},
];

router.get("/", controller.getAllAlbums);
router.get("/:id", controller.getAlbumById);
router.post("/", controller.createAlbum);
router.put("/:id", controller.updateAlbum);
router.delete("/:id", controller.deleteAlbum);

export default router;