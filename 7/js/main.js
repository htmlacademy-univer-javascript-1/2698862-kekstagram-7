import { createPhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';
import { renderGallery } from './gallery.js';

const photos = createPhotos();
renderGallery(photos);
renderThumbnails(photos);
