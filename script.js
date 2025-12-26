const API_KEY = '9144ee5a93a2b22b7eb9cc048108f962';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;

const moviesGrid = document.getElementById('movies-grid');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fetch movies from API
async function fetchMovies() {
    try {
        loading.classList.remove('hide');
        errorDiv.classList.remove('show');
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`API 요청 실패: ${response.status}`);
        }
        
        const data = await response.json();
        displayMovies(data.results);
        
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        errorDiv.textContent = '영화 데이터를 불러오는 중 오류가 발생했습니다. 다시 시도해주세요.';
        errorDiv.classList.add('show');
    } finally {
        loading.classList.add('hide');
    }
}

// Display movies in grid
function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    if (!movies || movies.length === 0) {
        errorDiv.textContent = '현재 상영 중인 영화가 없습니다.';
        errorDiv.classList.add('show');
        return;
    }
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/2f2f2f/808080?text=No+Image';
    
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    
    card.innerHTML = `
        <img 
            src="${posterPath}" 
            alt="${movie.title}" 
            class="movie-poster"
            onerror="this.src='https://via.placeholder.com/500x750/2f2f2f/808080?text=No+Image'"
        >
        <div class="movie-info">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-rating">★ ${rating}</div>
        </div>
    `;
    
    return card;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

