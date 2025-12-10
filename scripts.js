document.addEventListener('DOMContentLoaded', () => {


    const artistsData = [
        { name: 'Billie Eilish', image: './img/artista-billie.webp' },
        { name: 'Bon Iver', image: './img/artista-bomiver.webp' },
        { name: 'BTS', image: './img/artista-bts.webp' },
        { name: 'Doja Cat', image: './img/artista-dojacat.webp' },
        { name: 'Lana Del Rey', image: './img/artista-lanadelrey.webp' },
        { name: 'Linkin Park', image: './img/artista-linkpark.webp' },
        { name: 'Paramore', image: './img/artista-paramore.webp' },
        { name: 'Post Malone', image: './img/artista-postmalone.webp' },
        { name: 'Sleep Token', image: './img/artista-sleeptoken.webp' },
        { name: 'Yungblud', image: './img/artista-youngblud.webp' },
    ];

    const albumsData = [
        { name: 'When We All Fall Asleep', artist: 'Billie Eilish', image: './img/album bilie.jpg' },
        { name: 'For Emma, Forever Ago', artist: 'Bon Iver', image: './img/album bom iver.webp' },
        { name: 'Map of the Soul', artist: 'BTS', image: './img/album bts.jpeg' },
        { name: 'Planet Her', artist: 'Doja Cat', image: './img/album doja.webp' },
        { name: 'Born to Die', artist: 'Lana Del Rey', image: './img/album lana del rey.webp' },
        { name: 'Meteora', artist: 'Linkin Park', image: './img/album linkin.webp' },
        { name: 'Riot!', artist: 'Paramore', image: './img/album paramore.webp' },
        { name: 'Hollywood’s Bleeding', artist: 'Post Malone', image: './img/album post-malone.webp' },
        { name: 'Take Me Back to Eden', artist: 'Sleep Token', image: './img/album sleep.webp' },
        { name: 'Weird!', artist: 'Yungblud', image: './img/album yungblud.webp' },
    ];

    const artistGrid = document.querySelector('.artists-grid')
    const albumsGrid = document.querySelector('.albums-grid')


    artistsData.forEach(artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
         <img src="${artist.image}" alt="image do ${artist.name}">
         <h3>${artist.name}</h3>
         <p>artista</p>
        `
        artistGrid.appendChild(artistCard)
    })

    
    albumsData.forEach(album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
         <img src="${album.image}" alt="image do ${album.name}">
           <h3>${album.name}</h3>
        <p>${album.artist}</p>

        `
        albumsGrid.appendChild(albumCard)
    })
})






