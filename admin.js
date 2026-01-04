// Replace localStorage with API calls
async function loadMachines() {
    const res = await fetch('/api/pending-machines');
    allMachines = await res.json();
    // ... rest of your existing display logic
}
