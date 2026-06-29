import "./App.css";
import Navbar from "./Components/Navbar";
import MovieList from "./Components/MovieList";
import Footer from "./Components/Footer";

const movies = [
  {
    name: "O Olmasın, Bu Olsun",
    genre: "Komediya",
    director: "Hüseyn Seyidzadə",
    imdb: 8.1,
    finance: "12000 AZN",
    description: "Azərbaycan kinosunun məşhur komediya filmlərindən biridir.",
    img: "https://upload.wikimedia.org/wikipedia/az/5/5f/O_olmas%C4%B1n%2C_bu_olsun_film%2C_1956.jpg",
    link: "https://az.wikipedia.org/wiki/O_olmas%C4%B1n,_bu_olsun_(film,_1956)"
  },
  {
    name: "Arşın Mal Alan",
    genre: "Musiqili komediya",
    director: "Rza Təhmasib",
    imdb: 8.3,
    finance: "15000 AZN",
    description: "Sevgi və ailə mövzusunda klassik Azərbaycan filmidir.",
    img: "https://upload.wikimedia.org/wikipedia/az/9/9b/Arshin_mal_alan_film_1945.jpg",
    link: "https://az.wikipedia.org/wiki/Ar%C5%9F%C4%B1n_mal_alan_(film,_1945)"
  },
  {
    name: "Nəsimi",
    genre: "Tarixi",
    director: "Həsən Seyidbəyli",
    imdb: 8.0,
    finance: "25000 AZN",
    description: "Böyük şair Nəsiminin həyatından bəhs edir.",
    img: "https://upload.wikimedia.org/wikipedia/az/7/74/N%C9%99simi_film%2C_1973.jpg",
    link: "https://az.wikipedia.org/wiki/N%C9%99simi_(film,_1973)"
  },
  {
    name: "Babək",
    genre: "Tarixi döyüş",
    director: "Eldar Quliyev",
    imdb: 8.2,
    finance: "30000 AZN",
    description: "Babəkin mübarizəsindən bəhs edən tarixi filmdir.",
    img: "https://upload.wikimedia.org/wikipedia/az/3/3e/Bab%C9%99k_film%2C_1979.jpg",
    link: "https://az.wikipedia.org/wiki/Bab%C9%99k_(film,_1979)"
  },
  {
    name: "Yeddi Oğul İstərəm",
    genre: "Dram",
    director: "Tofiq Tağızadə",
    imdb: 8.4,
    finance: "22000 AZN",
    description: "Azərbaycan kinosunun ən tanınmış dram filmlərindən biridir.",
    img: "https://upload.wikimedia.org/wikipedia/az/4/48/Yeddi_o%C4%9Ful_ist%C9%99r%C9%99m_film%2C_1970.jpg",
    link: "https://az.wikipedia.org/wiki/Yeddi_o%C4%9Ful_ist%C9%99r%C9%99m_(film,_1970)"
  },
  {
    name: "Şərikli Çörək",
    genre: "Dram",
    director: "Şamil Mahmudbəyov",
    imdb: 8.6,
    finance: "18000 AZN",
    description: "Müharibədən sonrakı çətin həyatı göstərən filmdir.",
    img: "https://upload.wikimedia.org/wikipedia/az/5/58/%C5%9E%C9%99rikli_%C3%A7%C3%B6r%C9%99k_film%2C_1969.jpg",
    link: "https://az.wikipedia.org/wiki/%C5%9E%C9%99rikli_%C3%A7%C3%B6r%C9%99k_(film,_1969)"
  },
  {
    name: "Dəli Kür",
    genre: "Dram",
    director: "Hüseyn Seyidzadə",
    imdb: 7.9,
    finance: "21000 AZN",
    description: "Cəmiyyət və insan münasibətlərini göstərən filmdir.",
    img: "https://upload.wikimedia.org/wikipedia/az/3/3e/D%C9%99li_K%C3%BCr_film%2C_1969.jpg",
    link: "https://az.wikipedia.org/wiki/D%C9%99li_K%C3%BCr_(film,_1969)"
  },
  {
    name: "Təhminə",
    genre: "Melodram",
    director: "Rasim Ocaqov",
    imdb: 7.7,
    finance: "20000 AZN",
    description: "Sevgi və cəmiyyət mövzusunda məşhur filmdir.",
    img: "https://upload.wikimedia.org/wikipedia/az/f/f3/T%C9%99hmin%C9%99_film%2C_1993.jpg",
    link: "https://az.wikipedia.org/wiki/T%C9%99hmin%C9%99_(film,_1993)"
  },
  {
    name: "Qayınana",
    genre: "Komediya",
    director: "Hüseyn Seyidzadə",
    imdb: 7.8,
    finance: "16000 AZN",
    description: "Ailə münasibətlərini yumorla göstərən filmdir.",
    img: "https://upload.wikimedia.org/wikipedia/az/e/e1/Qay%C4%B1nana_film%2C_1978.jpg",
    link: "https://az.wikipedia.org/wiki/Qay%C4%B1nana_(film,_1978)"
  },
  {
    name: "Bizim Cəbiş Müəllim",
    genre: "Dram",
    director: "Həsən Seyidbəyli",
    imdb: 8.5,
    finance: "19000 AZN",
    description: "Müharibə illərində müəllim həyatından bəhs edir.",
    img: "https://upload.wikimedia.org/wikipedia/az/6/6c/Bizim_C%C9%99bi%C5%9F_m%C3%BC%C9%99llim_film%2C_1969.jpg",
    link: "https://az.wikipedia.org/wiki/Bizim_C%C9%99bi%C5%9F_m%C3%BC%C9%99llim_(film,_1969)"
  }
];

const cinema = {
  name: "Nizami Kino Mərkəzi",
  address: "Bakı şəhəri, Bülbül prospekti",
  rating: 4.8,
  feedbacks: [
    {
      user: "Nurəli",
      message: "Çox gözəl kinoteatrdır, zal rahat idi."
    },
    {
      user: "Elvin",
      message: "Filmlər maraqlı idi, xidmət də yaxşıdır."
    },
    {
      user: "Ayan",
      message: "Mənə çox xoş gəldi, yenə gedərdim."
    }
  ]
};

function App() {
  return (
    <div>
      <Navbar cinema={cinema} />
      <MovieList movies={movies} />
      <Footer cinema={cinema} />
    </div>
  );
}

export default App;