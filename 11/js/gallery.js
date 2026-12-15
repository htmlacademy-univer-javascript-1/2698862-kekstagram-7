import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';

const container = document.querySelector('.pictures');

const renderGallery = (photos) => {
  container.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('[data-thumbnail-id]');
    if (!thumbnail) {
      return;
    }

    evt.preventDefault();

    const photoId = Number(thumbnail.dataset.thumbnailId);
    const pictureData = photos.find((item) => item.id === photoId);

    if (pictureData) {
      openBigPicture(pictureData);
    }
  });

  renderThumbnails(photos, container);
};

export { renderGallery };
