import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import { getImagesByQuery } from './js/pixabay-api.js';
import { createGallery, clearGallery, showLoader, hideLoader, showLoadMoreButton, hideLoadMoreButton } from './js/render-functions.js';



let page;
let currentQuery = "";
const per_page = 15;
const userForm = document.querySelector(".form");
const userInput = document.querySelector('input[name="search-text"]');
const loadMoreButton = document.querySelector('.btn-load-more');
hideLoader();
hideLoadMoreButton();

userForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  
  currentQuery = userInput.value.trim();
  page = 1;
  if (currentQuery === "") {
    iziToast.error({
      message: "Please enter a search query!",
      position: 'topRight'
    });
    return;
  }

  clearGallery();
  hideLoadMoreButton();
  showLoader();
  try {
    const data = await getImagesByQuery(currentQuery, page);
    hideLoader();

    if (data.hits.length === 0) {
      iziToast.error({
        message: "Sorry, there are no images matching your search query. Please try again!",
        position: 'topRight'
      });
      return;
    }
      


    createGallery(data.hits);
    if (data.totalHits > per_page * page) {
      showLoadMoreButton();
    }
    else {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight'
      });
    }
    userForm.reset();
  } catch (error) {
      hideLoader();
      iziToast.error({
        message: "Something went wrong. Please try again later!",
        position: 'topRight'
      });
      console.error(error);
    }
});

loadMoreButton.addEventListener("click", async () => {
  page += 1;
  showLoader();
  hideLoadMoreButton();
  try {

    const data = await getImagesByQuery(currentQuery, page);
    hideLoader();

    createGallery(data.hits);


    if (data.totalHits > page * per_page) {
      showLoadMoreButton();
    } else {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight'
      });
    }

    const galleryItem = document.querySelector('.gallery-item');
    if (galleryItem) {
      const rect = galleryItem.getBoundingClientRect();
      window.scrollBy({
        top: rect.height * 2, 
        behavior: 'smooth'
      });
    }

  } catch (error) {
    hideLoader();
    iziToast.error({
      message: "Something went wrong while loading more images.",
      position: 'topRight'
    });
    console.error(error);
  }
});

