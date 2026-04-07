// Impact level thresholds:
// Low:    0  - 5  points
// Medium: 6  - 10 points
// High:   11+     points

const backgrounds = {
    low:    'images/bg-low.jpg',
    medium: 'images/bg-medium.jpg',
    high:   'images/bg-high.jpg'
};

// Toggle selection of an action card
function toggleAction(card) {
    card.classList.toggle('selected');
    updateFeedback();
}

// Calculate score and update feedback area
function updateFeedback() {
    const selectedCards = document.querySelectorAll('.action-card.selected');
    let totalPoints = 0;

    selectedCards.forEach(card => {
        totalPoints += parseInt(card.dataset.points);
    });

    // Determine impact level
    let level, message, bgKey;
    if (totalPoints <= 5) {
        level   = 'Low Impact';
        message = 'Good start! Every action counts. Try selecting more actions to increase your impact.';
        bgKey   = 'low';
    } else if (totalPoints <= 10) {
        level   = 'Medium Impact';
        message = 'Great effort! You are making a meaningful difference. Keep going!';
        bgKey   = 'medium';
    } else {
        level   = 'High Impact';
        message = 'Excellent commitment! You are making a significant positive impact on the SDG.';
        bgKey   = 'high';
    }

    // Update DOM
    document.getElementById('selected-count').textContent = selectedCards.length;
    document.getElementById('impact-score').textContent   = totalPoints;
    document.getElementById('impact-level').textContent   = level;
    document.getElementById('impact-message').textContent = message;

    // Change background image based on level
    document.body.style.backgroundImage = `url('${backgrounds[bgKey]}')`;
    document.body.style.backgroundSize  = 'cover';
}

// Reset all selections
function resetActions() {
    document.querySelectorAll('.action-card.selected').forEach(card => {
        card.classList.remove('selected');
    });
    document.body.style.backgroundImage = 'none';
    updateFeedback();
}
