console.log("Welcome to Spotify");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');

let masterPlay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.querySelector('.SongInfo span');

let songItems = Array.from(document.getElementsByClassName('songItem'));

// Songs list
let songs = [
    { songName: "DEEWANIYAT", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "Aawaara Angaara ", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Tere Ishk Mein", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "Saiyaara Full Song", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Heroes Tonight", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Rabba", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Sakhiyaan", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "Bhula Dena", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "Tumhari Kasam", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" }
];

// Populate song list
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// ▶ Master Play / Pause
masterPlay.addEventListener('click', () => {
    if (audioElement.paused) {
        audioElement.play();
        masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.replace('fa-circle-pause', 'fa-circle-play');
        gif.style.opacity = 0;
    }
});

// ⏱ Update progress bar
audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        let progress = parseInt(
            (audioElement.currentTime / audioElement.duration) * 100
        );
        myProgressBar.value = progress;
    }
});

// ⏩ Seek song
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime =
        (myProgressBar.value * audioElement.duration) / 100;
});

// 🎵 Play song by clicking list item
songItems.forEach((element, index) => {
    element.addEventListener('click', () => {
        songIndex = index;
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();

        masterSongName.innerText = songs[songIndex].songName;
        masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');
        gif.style.opacity = 1;
    });
});

// ⏭ Next button
document.querySelector('.fa-forward').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterSongName.innerText = songs[songIndex].songName;
    masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');
});

// ⏮ Previous button
document.querySelector('.fa-backward').addEventListener('click', () => {
    songIndex = songIndex <= 0 ? songs.length - 1 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterSongName.innerText = songs[songIndex].songName;
    masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');
});
