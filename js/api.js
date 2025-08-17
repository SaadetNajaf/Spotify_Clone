const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "602180ca1fmshf76f7aafd81ec68p14ce31jsn8118e59007f3",
    "x-rapidapi-host": "shazam.p.rapidapi.com",
  },
};

export class API {
  // Popüler müzikleri api'dan alan fonk.
  async getPopular() {
    try {
      const response = await fetch(
        "https://shazam.p.rapidapi.com/search?term=duman",
        options
      );
      const data = await response.json();

      const tracks = data.tracks.hits.map((item) => item.track);

      return tracks;
    } catch (error) {
      alert(error);
    }
  }

  // Aratılan kelimeye göre şarkıları api'dan alan fonksiyon
  async getSearchMusics(query) {
    try {
      const res = await fetch(
        `https://shazam.p.rapidapi.com/search?term=${query}`,
        options
      );
      const data = await res.json();
      const tracks = data.tracks.hits.map((item) => item.track);
      return tracks;
    } catch (error) {
      alert(error);
    }
  }
}
