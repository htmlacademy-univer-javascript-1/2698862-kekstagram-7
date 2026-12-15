import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';

const container = document.querySelector('.pictures');

let pictures = [];

const onContainerClick = (evt) => {
  const thumbnail = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnail) {
    return;
  }

  evt.preventDefault();

  const photoId = Number(thumbnail.dataset.thumbnailId);
  const pictureData = pictures.find((item) => item.id === photoId);

  if (pictureData) {
    openBigPicture(pictureData);
  }
};

const renderGallery = (currentPictures) => {
  pictures = currentPictures;
  renderThumbnails(pictures, container);
  container.addEventListener('click', onContainerClick);
};

export { renderGallery };
