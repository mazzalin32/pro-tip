import { NextResponse } from 'next/server';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMAGE = 'https://image.tmdb.org/t/p/w500';
const TMDB_PROFILE = 'https://image.tmdb.org/t/p/w185';

// ─── Cache ──────────────────────────────────────────────
interface CacheEntry { data: unknown; time: number }
const cache: Record<string, CacheEntry> = {};
const CACHE_DURATION = 3600000;

function getCached(key: string) {
    const entry = cache[key];
    if (entry && Date.now() - entry.time < CACHE_DURATION) return entry.data;
    return null;
}
function setCache(key: string, data: unknown) {
    cache[key] = { data, time: Date.now() };
}

async function tmdbFetch(path: string) {
    if (!TMDB_API_KEY) return null;
    const cached = getCached(`tmdb:${path}`);
    if (cached) return cached;
    try {
        const sep = path.includes('?') ? '&' : '?';
        const res = await fetch(`${TMDB_BASE}${path}${sep}api_key=${TMDB_API_KEY}&language=en-US`, { next: { revalidate: 3600 } });
        if (!res.ok) return null;
        const data = await res.json();
        setCache(`tmdb:${path}`, data);
        return data;
    } catch { return null; }
}

// ─── Fallback data ──────────────────────────────────────
const FALLBACK_MOVIES = [
    { id: 1, title: 'The Notebook', overview: 'A poor yet passionate young man falls in love with a rich young woman.', posterUrl: null, rating: 7.9, year: '2004', genre: 'Romance' },
    { id: 2, title: 'La La Land', overview: 'A pianist and an actress fall in love in LA.', posterUrl: null, rating: 8.0, year: '2016', genre: 'Musical' },
    { id: 3, title: 'Titanic', overview: 'A young aristocrat falls in love aboard the ill-fated Titanic.', posterUrl: null, rating: 7.9, year: '1997', genre: 'Romance' },
];

const FALLBACK_TV = [
    { id: 101, title: 'Stranger Things', overview: 'Young friends witness supernatural forces.', posterUrl: null, rating: 8.6, year: '2016', genre: 'Sci-Fi' },
    { id: 102, title: 'Bridgerton', overview: 'Wealth and romance in Regency-era England.', posterUrl: null, rating: 7.3, year: '2020', genre: 'Drama' },
    { id: 103, title: 'Wednesday', overview: 'Wednesday Addams investigates a murder spree.', posterUrl: null, rating: 8.1, year: '2022', genre: 'Comedy' },
];

const SONG_RECOMMENDATIONS = [
    { id: 's1', title: 'Perfect', artist: 'Ed Sheeran', genre: 'Pop', year: '2017' },
    { id: 's2', title: 'All of Me', artist: 'John Legend', genre: 'R&B', year: '2013' },
    { id: 's3', title: 'A Thousand Years', artist: 'Christina Perri', genre: 'Pop', year: '2011' },
    { id: 's4', title: 'Thinking Out Loud', artist: 'Ed Sheeran', genre: 'Pop', year: '2014' },
    { id: 's5', title: "Can't Help Falling in Love", artist: 'Elvis Presley', genre: 'Classic', year: '1961' },
    { id: 's6', title: 'Make You Feel My Love', artist: 'Adele', genre: 'Pop', year: '2008' },
    { id: 's7', title: 'Shallow', artist: 'Lady Gaga & Bradley Cooper', genre: 'Pop', year: '2018' },
    { id: 's8', title: 'Love Story', artist: 'Taylor Swift', genre: 'Country Pop', year: '2008' },
];

const FALLBACK_BOOKS = [
    { id: 'b1', title: 'The Alchemist', author: 'Paulo Coelho', coverUrl: null, year: '1988', summary: 'A shepherd journeys to find his personal legend.' },
    { id: 'b2', title: 'Atomic Habits', author: 'James Clear', coverUrl: null, year: '2018', summary: 'Tiny changes, remarkable results.' },
    { id: 'b3', title: 'Becoming', author: 'Michelle Obama', coverUrl: null, year: '2018', summary: 'A deeply personal memoir.' },
];

const FALLBACK_GAMES = [
    { id: 'g1', title: 'Genshin Impact', genre: 'RPG', platform: 'Mobile/PC', thumbnailUrl: null, description: 'Open-world action RPG.' },
    { id: 'g2', title: 'Among Us', genre: 'Social', platform: 'Mobile/PC', thumbnailUrl: null, description: 'Find the impostor.' },
    { id: 'g3', title: 'Minecraft', genre: 'Sandbox', platform: 'All', thumbnailUrl: null, description: 'Build and explore.' },
];

const FALLBACK_FUNFACTS = [
    { id: 'f1', text: 'Honey never spoils. Archaeologists found 3,000-year-old honey in Egypt that was still edible.' },
    { id: 'f2', text: 'Octopuses have three hearts — two pump blood to the gills, one pumps it to the body.' },
    { id: 'f3', text: 'A group of flamingos is called a "flamboyance."' },
    { id: 'f4', text: 'Bananas are berries, but strawberries are not.' },
    { id: 'f5', text: 'Venus is the only planet that spins clockwise.' },
    { id: 'f6', text: 'The shortest war in history lasted 38 minutes.' },
];

const FALLBACK_MEMES = [
    { id: 'm1', name: 'Drake Hotline Bling', url: 'https://i.imgflip.com/30b1gx.jpg' },
    { id: 'm2', name: 'Distracted Boyfriend', url: 'https://i.imgflip.com/1ur9b0.jpg' },
    { id: 'm3', name: 'Two Buttons', url: 'https://i.imgflip.com/1g8my4.jpg' },
    { id: 'm4', name: 'Change My Mind', url: 'https://i.imgflip.com/24y43o.jpg' },
    { id: 'm5', name: 'Expanding Brain', url: 'https://i.imgflip.com/1jwhww.jpg' },
    { id: 'm6', name: 'Running Away Balloon', url: 'https://i.imgflip.com/261o3j.jpg' },
];

const FALLBACK_PODCASTS = [
    { id: 'p1', title: 'The Joe Rogan Experience', artist: 'Joe Rogan', genre: 'Comedy', imageUrl: null },
    { id: 'p2', title: 'Crime Junkie', artist: 'audiochuck', genre: 'True Crime', imageUrl: null },
    { id: 'p3', title: 'TED Talks Daily', artist: 'TED', genre: 'Education', imageUrl: null },
];

// ─── API Fetchers ───────────────────────────────────────
async function fetchMovies() {
    const data = await tmdbFetch('/movie/popular?page=1');
    if (!data?.results) return FALLBACK_MOVIES;
    return data.results.slice(0, 12).map((m: any) => ({
        id: m.id, title: m.title, overview: m.overview,
        posterUrl: m.poster_path ? `${TMDB_IMAGE}${m.poster_path}` : null,
        rating: Math.round(m.vote_average * 10) / 10,
        year: m.release_date?.split('-')[0] || '', genre: 'Movie',
    }));
}

async function fetchTvShows() {
    const data = await tmdbFetch('/tv/popular?page=1');
    if (!data?.results) return FALLBACK_TV;
    return data.results.slice(0, 12).map((s: any) => ({
        id: s.id, title: s.name, overview: s.overview,
        posterUrl: s.poster_path ? `${TMDB_IMAGE}${s.poster_path}` : null,
        rating: Math.round(s.vote_average * 10) / 10,
        year: s.first_air_date?.split('-')[0] || '', genre: 'TV Series',
    }));
}

async function fetchTrending() {
    const data = await tmdbFetch('/trending/all/week?page=1');
    if (!data?.results) return [];
    return data.results.slice(0, 12).map((t: any) => ({
        id: t.id, title: t.title || t.name, overview: t.overview,
        posterUrl: t.poster_path ? `${TMDB_IMAGE}${t.poster_path}` : null,
        rating: Math.round(t.vote_average * 10) / 10,
        year: (t.release_date || t.first_air_date || '').split('-')[0] || '',
        mediaType: t.media_type,
    }));
}

async function fetchArtists() {
    const data = await tmdbFetch('/person/popular?page=1');
    if (!data?.results) return [];
    return data.results.slice(0, 12).map((p: any) => ({
        id: p.id, name: p.name,
        profileUrl: p.profile_path ? `${TMDB_PROFILE}${p.profile_path}` : null,
        knownFor: (p.known_for || []).slice(0, 2).map((k: any) => k.title || k.name).join(', '),
        department: p.known_for_department || 'Entertainment',
    }));
}

async function fetchBooks() {
    const cached = getCached('books');
    if (cached) return cached;
    try {
        const res = await fetch('https://openlibrary.org/search.json?q=bestseller&sort=rating&limit=12', { next: { revalidate: 3600 } });
        if (!res.ok) return FALLBACK_BOOKS;
        const data = await res.json();
        const books = (data.docs || []).slice(0, 12).map((b: any, i: number) => ({
            id: `b${i}`, title: b.title, author: (b.author_name || ['Unknown'])[0],
            coverUrl: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : null,
            year: b.first_publish_year?.toString() || '', summary: b.first_sentence?.[0] || '',
        }));
        setCache('books', books);
        return books;
    } catch { return FALLBACK_BOOKS; }
}

async function fetchGames() {
    const cached = getCached('games');
    if (cached) return cached;
    try {
        const res = await fetch('https://www.freetogame.com/api/games?sort-by=popularity', { next: { revalidate: 3600 } });
        if (!res.ok) return FALLBACK_GAMES;
        const data = await res.json();
        const games = (data || []).slice(0, 12).map((g: any) => ({
            id: `g${g.id}`, title: g.title, genre: g.genre, platform: g.platform,
            thumbnailUrl: g.thumbnail, description: g.short_description,
        }));
        setCache('games', games);
        return games;
    } catch { return FALLBACK_GAMES; }
}

async function fetchFunFacts() {
    const cached = getCached('funfacts');
    if (cached) return cached;
    try {
        const facts = [];
        for (let i = 0; i < 6; i++) {
            const res = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en');
            if (res.ok) { const d = await res.json(); facts.push({ id: `f${i}`, text: d.text }); }
        }
        if (facts.length === 0) return FALLBACK_FUNFACTS;
        setCache('funfacts', facts);
        return facts;
    } catch { return FALLBACK_FUNFACTS; }
}

async function fetchMemes() {
    const cached = getCached('memes');
    if (cached) return cached;
    try {
        const res = await fetch('https://api.imgflip.com/get_memes');
        if (!res.ok) return FALLBACK_MEMES;
        const data = await res.json();
        const memes = (data.data?.memes || []).slice(0, 12).map((m: any) => ({
            id: `m${m.id}`, name: m.name, url: m.url,
        }));
        setCache('memes', memes);
        return memes;
    } catch { return FALLBACK_MEMES; }
}

async function fetchPodcasts() {
    const cached = getCached('podcasts');
    if (cached) return cached;
    try {
        const res = await fetch('https://itunes.apple.com/search?term=popular+podcast&media=podcast&limit=12');
        if (!res.ok) return FALLBACK_PODCASTS;
        const data = await res.json();
        const pods = (data.results || []).map((p: any, i: number) => ({
            id: `p${i}`, title: p.trackName || p.collectionName,
            artist: p.artistName, genre: p.primaryGenreName || 'Podcast',
            imageUrl: p.artworkUrl100 || null,
        }));
        setCache('podcasts', pods);
        return pods;
    } catch { return FALLBACK_PODCASTS; }
}

// ─── Main handler ───────────────────────────────────────
export async function GET() {
    try {
        const [movies, tvShows, trending, artists, books, games, funFacts, memes, podcasts] = await Promise.allSettled([
            fetchMovies(), fetchTvShows(), fetchTrending(), fetchArtists(),
            fetchBooks(), fetchGames(), fetchFunFacts(), fetchMemes(), fetchPodcasts(),
        ]);

        const val = (p: PromiseSettledResult<any>, fallback: any) =>
            p.status === 'fulfilled' ? p.value : fallback;

        return NextResponse.json({
            movies: val(movies, FALLBACK_MOVIES),
            tvShows: val(tvShows, FALLBACK_TV),
            songs: SONG_RECOMMENDATIONS,
            books: val(books, FALLBACK_BOOKS),
            games: val(games, FALLBACK_GAMES),
            funFacts: val(funFacts, FALLBACK_FUNFACTS),
            memes: val(memes, FALLBACK_MEMES),
            artists: val(artists, []),
            trending: val(trending, []),
            podcasts: val(podcasts, FALLBACK_PODCASTS),
        });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch recommendations' }, { status: 500 });
    }
}
