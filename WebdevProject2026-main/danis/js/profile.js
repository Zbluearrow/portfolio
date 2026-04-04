// User profile data object
const profileData = {
    step1: { name: null, username: null, area: null },
    step2: { sdg: null, content: null, time: null },
    step3: { goal: null, habit: null, commitment: null }
};

// Track which steps are completed
const completed = { step1: false, step2: false, step3: false };

// Update progress bar and text
function updateProgress() {
    const done = Object.values(completed).filter(Boolean).length;
    const pct  = Math.round((done / 3) * 100);
    document.getElementById('progress-bar').value  = pct;
    document.getElementById('progress-text').textContent = pct + '%';
}

// Render a step's output section
function renderStep(step) {
    const output = document.getElementById('profile-output');
    output.style.display = 'block';

    if (step === 1) {
        const el = document.getElementById('step1-output');
        el.style.display = 'block';
        document.getElementById('out-name').textContent     = profileData.step1.name     || '(skipped)';
        document.getElementById('out-username').textContent = profileData.step1.username  || '(skipped)';
        document.getElementById('out-area').textContent     = profileData.step1.area      || '(skipped)';
    } else if (step === 2) {
        const el = document.getElementById('step2-output');
        el.style.display = 'block';
        document.getElementById('out-sdg').textContent     = profileData.step2.sdg     || '(skipped)';
        document.getElementById('out-content').textContent = profileData.step2.content  || '(skipped)';
        document.getElementById('out-time').textContent    = profileData.step2.time     || '(skipped)';
    } else if (step === 3) {
        const el = document.getElementById('step3-output');
        el.style.display = 'block';
        document.getElementById('out-goal').textContent       = profileData.step3.goal       || '(skipped)';
        document.getElementById('out-habit').textContent      = profileData.step3.habit      || '(skipped)';
        document.getElementById('out-commitment').textContent = profileData.step3.commitment || '(skipped)';
    }

    // Show confirmation if all done
    if (completed.step1 && completed.step2 && completed.step3) {
        document.getElementById('confirmation').style.display = 'block';
    }
}

// Run a step's prompts
function runStep(step) {
    if (step === 1) {
        profileData.step1.name     = prompt('Step 1 of 3 — Basics\n\nWhat is your name?') || null;
        profileData.step1.username = prompt('Step 1 of 3 — Basics\n\nChoose a username:') || null;
        profileData.step1.area     = prompt('Step 1 of 3 — Basics\n\nWhat is your local area / city?') || null;
        completed.step1 = true;
    } else if (step === 2) {
        profileData.step2.sdg     = prompt('Step 2 of 3 — Interests\n\nWhich climate topic interests you most? (e.g. renewable energy, diet, transport, activism)') || null;
        profileData.step2.content = prompt('Step 2 of 3 — Interests\n\nPreferred way to learn about climate issues? (e.g. reading articles, watching documentaries, hands-on projects)') || null;
        profileData.step2.time    = prompt('Step 2 of 3 — Interests\n\nHow much time per week could you realistically give to climate-related action? (e.g. 30 mins, 2 hours)') || null;
        completed.step2 = true;
    } else if (step === 3) {
        profileData.step3.goal       = prompt('Step 3 of 3 — Actions\n\nWhat is one climate-related goal you want to achieve this year? (e.g. cut out beef, get a bike, join a campus group)') || null;
        profileData.step3.habit      = prompt('Step 3 of 3 — Actions\n\nWhat climate-friendly habit do you already have? (e.g. recycling, vegetarian meals, public transport)') || null;
        profileData.step3.commitment = prompt('Step 3 of 3 — Actions\n\nMake a commitment: one specific thing you will start doing this week for the climate.') || null;
        completed.step3 = true;
    }
    renderStep(step);
    updateProgress();
}

// Start or continue profile - runs next incomplete step
function startProfile() {
    if (!completed.step1)      runStep(1);
    else if (!completed.step2) runStep(2);
    else if (!completed.step3) runStep(3);
    else alert('Profile complete! Use "Revisit" buttons to update individual steps.');
}

// Revisit a specific step
function revisitStep(step) {
    runStep(step);
}

// Reset everything
function resetProfile() {
    Object.keys(profileData).forEach(s => Object.keys(profileData[s]).forEach(k => profileData[s][k] = null));
    Object.keys(completed).forEach(k => completed[k] = false);
    document.getElementById('profile-output').style.display = 'none';
    ['step1-output','step2-output','step3-output','confirmation'].forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
    updateProgress();
}
