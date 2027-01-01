const initialCards = [
  {
    name: 'Yosemite Valley',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/yosemite.jpg"
  },
  {
    name: 'Lake Louise',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/lake-louise.jpg"
  },
  {
    name: 'Bald Mountains',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/bald-mountains.jpg"
  },
  {
    name: 'Latemar',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/latemar.jpg"
  },
  {
    name: 'Vanoise National Park',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/vanoise.jpg"
  },
  {
    name: 'Lago di Braies',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/around-project/lago.jpg"
  }

];

/********************************
 *        Elements                  *
********************************/

const profileEditBtn = document.querySelector('#edit-profile-button');
const profileEditModal = document.querySelector('#profile-edit-modal');
const cardAddModal = document.querySelector('#card-add-modal');
const modalCloseBtn = profileEditModal.querySelector('#modal-close-button');
const cardModalCloseBtn = cardAddModal.querySelector('#card-modal-close-button');
const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileEditTitleInput = document.querySelector('#profile-title-input');
const profileEditDescriptionInput = document.querySelector('#profile-description-input');
const profileEditForm = profileEditModal.querySelector('.modal__form');
const addcardForm = cardAddModal.querySelector('.modal__form');
const cardListEl = document.querySelector('.cards__list');
const cardTemplate = document.querySelector('#card-template').content.firstElementChild;
const addNewCardButton = document.querySelector('.profile__add-button');
const cardTitleInput = cardAddModal.querySelector('.modal__formtitle');
const cardUrlInput = cardAddModal.querySelector('.modal__formdescription');




/********************************
 *        Functions                  *
********************************/
function closePopup(modal) {
  modal.classList.remove('modal_opened');
  modal.classList.remove('modal__preview_opened');
}

function openPopup(modal) {
  profileEditTitleInput.value = profileTitle.textContent;
  profileEditDescriptionInput.value = profileDescription.textContent;
  modal.classList.add('modal_opened');
}


function getCardElement(cardData) {
  const cardElement = cardTemplate.cloneNode(true);
  const cardImageEl = cardElement.querySelector('.card__image');
  const cardTitleEl = cardElement.querySelector('.card__title');
  const likeButtons = cardElement.querySelector('.card__like-button');
  const cardDeleteBtn = cardElement.querySelector('.card__delete');
  const imagePreviewModal = document.querySelector('.modal__preview');
  const imagePreviewCloseBtn = imagePreviewModal.querySelector('.modal__preview_btn');
  const previewImage = imagePreviewModal.querySelector(
    '.modal__preview-image'
  );
  const previewPlaceInput = imagePreviewModal.querySelector('.modal__preview-place');

  cardDeleteBtn.addEventListener('click', () => cardElement.remove());

  //FIND DELETE BUTTON
  //ADD LISTENER
  // cardElement.remove()


  //add click listener to the cardImageEl
  //openModal with previewImageModal (add it to html)


  likeButtons.addEventListener('click', () => {
    likeButtons.classList.toggle('card__like-button_active')
  });

  cardImageEl.src = cardData.link;
  cardImageEl.alt = cardData.name;
  cardTitleEl.textContent = cardData.name;

  cardImageEl.addEventListener('click', () => {
    openImagePreview(cardData);
  });


  function openImagePreview(cardData) {
    previewImage.src = cardData.link;
    previewImage.alt = cardData.name;
    previewPlaceInput.value = cardData.name;

    imagePreviewModal.classList.add('modal__preview_opened');
  }

  imagePreviewCloseBtn.addEventListener('click', () => {
    closePopup(imagePreviewModal);
  });

  return cardElement;

}

function renderCard(cardData, cardListEl) {
  const cardElement = getCardElement(cardData);
  cardListEl.prepend(cardElement);
}



/********************************
 *        Event Handlers                  *
********************************/
function handleProfileFormSubmit(e) {
  e.preventDefault();
  profileTitle.textContent = profileEditTitleInput.value;
  profileDescription.textContent = profileEditDescriptionInput.value;
  closePopup(profileEditModal);
}

function handleAddCardFormSubmit(e) {
  e.preventDefault();
  const name = cardTitleInput.value;
  const link = cardUrlInput.value;
  renderCard({ name, link }, cardListEl);
  closePopup(cardAddModal);
  addcardForm.reset()
}


/********************************
 *        Event Listeners                  *
********************************/

profileEditBtn.addEventListener('click', () => openPopup(profileEditModal));

modalCloseBtn.addEventListener('click', () => closePopup(profileEditModal));

profileEditForm.addEventListener('submit', handleProfileFormSubmit);
addcardForm.addEventListener('submit', handleAddCardFormSubmit);

addNewCardButton.addEventListener('click', () => openPopup(cardAddModal));
cardModalCloseBtn.addEventListener('click', () => closePopup(cardAddModal));



initialCards.forEach((cardData) => {
  renderCard(cardData, cardListEl);
});

