// Replace form submit
document.getElementById('machineForm').addEventListener('submit', async e => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        description: document.getElementById('description').value,
        price: document.getElementById('price').value,
        machine_type: document.getElementById('type').value,
        machine_year: document.getElementById('year').value,
        machine_condition: document.getElementById('condition').value,
        owner_id: 2 // From login session
    };
    
    await fetch('/api/machines', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(formData)
    });
    alert('✅ Submitted for admin approval!');
    e.target.reset();
});
