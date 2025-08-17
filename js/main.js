import { API } from "./api.js";
import { UI } from "./ui.js";

const api = new API();
const ui = new UI();

document.addEventListener("DOMContentLoaded", async () => {
  try {
    ui.renderLoader();
    const songs = await api.getPopular();
    ui.renderCards(songs);
    ui.bindAudio();
  } catch (error) {
    console.error("Popüler şarkılar yüklenemedi:", error);
  }
});

ui.form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = ui.form.querySelector("input");
  const query = input.value.trim();

  if (!query) {
    ui.list.innerHTML = `<p class="error">Lütfen geçerli bir arama işlemi gerçekleştiriniz!</p>`;
    input.focus();
    return;
  }

  try {
    ui.renderLoader();
    ui.title.innerText = `${query} için sonuçlar`;
    const songs = await api.getSearchMusics(query);

    if (songs.length === 0) {
      ui.list.innerHTML = `<p class="error">Aradığınız şarkı bulunamadı!</p>`;
    } else {
      ui.renderCards(songs);
    }

    input.value = "";
    input.focus();
  } catch (error) {
    console.error("Arama yapılamadı:", error);
    ui.list.innerHTML = `<p class="error">Bir hata oluştu, lütfen tekrar deneyin!</p>`;
  }
});

ui.list.addEventListener("click", (e) => {
  if (e.target.className == "play") {
    const card = e.target.parentElement.parentElement;
    const songData = card.dataset;
    ui.renderPlayer(songData);
  }
});
