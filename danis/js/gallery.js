// Gallery data - SDG 13 Climate Action
const galleryData = [
    {
        src: "images/gallery-arctic.jpg",
        title: "Arctic Ice Loss",
        desc: "Arctic sea ice extent has shrunk by around 13% per decade since satellite records began in 1979. The Arctic is warming roughly four times faster than the global average, making it one of the most visible indicators of climate change. This image shows the difference in summer ice coverage between 1980 and 2023."
    },
    {
        src: "images/gallery-renewables.jpg",
        title: "The Rise of Renewables",
        desc: "In 2023, renewable energy accounted for about 30% of global electricity generation. The cost of solar has dropped by over 90% since 2010 — cheaper now than any fossil fuel alternative in most of the world. The UK gets a significant share of its electricity from offshore wind, with some days exceeding 60% wind-generated power."
    },
    {
        src: "images/gallery-food.jpg",
        title: "Food Systems and Emissions",
        desc: "Food production is responsible for around 25–30% of global greenhouse gas emissions, with meat and dairy accounting for the largest share. A beef burger produces roughly 2.5 kg of CO2 equivalent; a veggie burger produces about 0.16 kg. Changing what we eat is one of the most direct personal climate actions available."
    },
    {
        src: "images/gallery-community.jpg",
        title: "Community Action",
        desc: "Transition Town networks — starting from Totnes, UK in 2006 — have spread to over 50 countries. They focus on local food systems, energy resilience, and community economies. Community energy cooperatives, repair cafes, and urban tree-planting projects show that local action is not just symbolic: it builds the social infrastructure that larger change depends on."
    }
];

const modal      = document.getElementById('modal');
const modalImg   = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc  = document.getElementById('modal-desc');
const closeBtn   = document.getElementById('close-btn');
const thumbnails = document.querySelectorAll('.thumbnail');

// Add hover and click event listeners to each thumbnail
thumbnails.forEach((thumb) => {
    const index = parseInt(thumb.dataset.index);

    // Hover - visual indication using JavaScript
    thumb.addEventListener('mouseenter', () => {
        thumb.style.borderColor = '#1a6b3c';
    });
    thumb.addEventListener('mouseleave', () => {
        thumb.style.borderColor = 'transparent';
    });

    // Click - open modal with correct data
    thumb.addEventListener('click', () => {
        const item = galleryData[index];
        modalImg.src   = item.src;
        modalImg.alt   = item.title;
        modalTitle.textContent = item.title;
        modalDesc.textContent  = item.desc;
        modal.style.display = 'flex';
    });
});

// Close modal with button
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal by clicking outside the content box
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// User customisation - change colour scheme of extended view
function changeColour(scheme) {
    const content = document.getElementById('modal-content');
    if (scheme === 'dark') {
        content.style.background = '#222';
        content.style.color = '#fff';
    } else {
        content.style.background = '#fff';
        content.style.color = '#333';
    }
}

// User customisation - change font style of extended view
function changeFont(font) {
    document.getElementById('modal-content').style.fontFamily = font;
}

// Attach customisation button listeners (no inline onclick needed)
document.getElementById('btn-light').addEventListener('click', () => changeColour('light'));
document.getElementById('btn-dark').addEventListener('click',  () => changeColour('dark'));
document.getElementById('btn-serif').addEventListener('click', () => changeFont('serif'));
document.getElementById('btn-sans').addEventListener('click',  () => changeFont('sans-serif'));
