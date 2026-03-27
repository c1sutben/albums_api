let albums = [
    { id: 1, name: "The Dark Side of the Moon", artist: "Pink Floyd", year: 1973 },
    { id: 2, name: "Abbey Road", artist: "The Beatles", year: 1969 },
    { id: 3, name: "Bark at the Moon", artist: "Ozzy Osbourne", year: 1983 },
];


export const getAllAlbums = (req, res) => {
    return res.status(200).json(albums);
};


export const getAlbumById = (req, res) => {
    const id = parseInt(req.params.id);

    const album = albums.find(x => x.id === id);

    if (!album) {
        return res.status(404).json({ message: "Album not found" });
    }

    return res.status(200).json(album);
};

export const createAlbum = (req, res) => {
    const { name, artist, year } = req.body;

    if (!name || !artist || !year) {
        return res.status(400).json({
            message: "Name, artist, and year are required"
        });
    }

    const id = (albums[albums.length - 1]?.id || 0) + 1;

    const newAlbum = {
        id,
        name,
        artist,
        year: parseInt(year)
    };

    albums.push(newAlbum);

    return res.status(201).json(newAlbum);
};


export const updateAlbum = (req, res) => {
    const id = parseInt(req.params.id);

    const album = albums.find(x => x.id === id);

    if (!album) {
        return res.status(404).json({ message: "Album not found" });
    }

    const { name, artist, year } = req.body;

    if (name !== undefined) album.name = name;
    if (artist !== undefined) album.artist = artist;
    if (year !== undefined) album.year = parseInt(year);

    return res.status(200).json(album);
};


export const deleteAlbum = (req, res) => {
    const id = parseInt(req.params.id);

    const albumIndex = albums.findIndex(x => x.id === id);

    if (albumIndex === -1) {
        return res.status(404).json({ message: "Album not found" });
    }

    albums.splice(albumIndex, 1);

    return res.status(204).send();
};