import { MasonryPhotoAlbum, RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/masonry.css";

const photos = [
  {
    src: "src/assets/images/Ameritas.png",
    width: 800,
    height: 600,
    srcSet: [
      { src: "src/assets/images/ameritas.png", width: 400, height: 300 },
      { src: "src/assets/images/ameritas.png", width: 200, height: 150 },
    ],
  },
  {
    src: "src/assets/images/test.gif",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "assets/images/test.gif", width: 800, height: 450 },
      { src: "assets/images/test.gif", width: 400, height: 225 },
    ],
  },
  {
    src: "src/assets/images/principal.png",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "src/assets/images/principal.png", width: 800, height: 450 },
      { src: "src/assets/images/principal.png", width: 400, height: 225 },
    ],
  },
   {
    src: "src/assets/images/Ameritas.png",
    width: 800,
    height: 600,
    srcSet: [
      { src: "src/assets/images/ameritas.png", width: 400, height: 300 },
      { src: "src/assets/images/ameritas.png", width: 200, height: 150 },
    ],
  },
  {
    src: "src/assets/images/test.gif",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "assets/images/test.gif", width: 800, height: 450 },
      { src: "assets/images/test.gif", width: 400, height: 225 },
    ],
  },
  {
    src: "src/assets/images/principal.png",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "src/assets/images/principal.png", width: 800, height: 450 },
      { src: "src/assets/images/principal.png", width: 400, height: 225 },
    ],
  },
   {
    src: "src/assets/images/Ameritas.png",
    width: 800,
    height: 600,
    srcSet: [
      { src: "src/assets/images/ameritas.png", width: 400, height: 300 },
      { src: "src/assets/images/ameritas.png", width: 200, height: 150 },
    ],
  },
  {
    src: "src/assets/images/test.gif",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "assets/images/test.gif", width: 800, height: 450 },
      { src: "assets/images/test.gif", width: 400, height: 225 },
    ],
  },
  {
    src: "src/assets/images/principal.png",
    width: 1600,
    height: 900,
    srcSet: [
      { src: "src/assets/images/principal.png", width: 800, height: 450 },
      { src: "src/assets/images/principal.png", width: 400, height: 225 },
    ],
  },
  
];

export default function Gallery() {
  return (
    <>
    <hr/>
    <h1>Gallery</h1>
    <MasonryPhotoAlbum
      photos={photos}
      sizes={{
        size: "1168px",
        sizes: [
          {
            viewport: "(max-width: 1200px)",
            size: "calc(100vw - 32px)",
          },
        ],
      }}
    />
    </>
  );
}