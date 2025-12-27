const emojiListContainer = document.querySelector('#emoji-list');
const searchInput = document.querySelector('#search');
const categoryButtons = document.querySelectorAll('.item1');

const displayEmoji = ((emojis) => {
   
    emojis.forEach((item) => {
        const div = document.createElement('div');
        div.classList.add('emoji-cell');
        const span = document.createElement('span');
        span.classList.add('emoji');
        span.innerHTML = item.emoji;
        div.appendChild(span);
        emojiListContainer.appendChild(div);
        
    })

})
displayEmoji(emojiList);
