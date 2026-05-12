window.onload = function() {
    setTimeout(() => {
        const hint = document.querySelector('.hint-text');
        if(hint) hint.style.display = 'block';
    }, 4500);
}

function blowOut() {
    const candleRow = document.querySelector('.candle-row');
    const song = document.getElementById('song');
    const hint = document.querySelector('.hint-text');
    
    if(hint) hint.style.display = 'none';
    candleRow.classList.add('out');
    
    song.play().catch(e => console.log("Playback interaction required"));

    setTimeout(() => {
        const envelopeWrap = document.getElementById('envelope-wrapper');
        envelopeWrap.style.display = 'flex'; 
        setTimeout(() => envelopeWrap.style.opacity = '1', 10); 
    }, 1500);
}

function openEn() {
    const envelope = document.querySelector('.envelope');
    const overlay = document.getElementById('fullScreenPhoto');
    
    // 1. Open the flap and pop the small preview up
    envelope.classList.add('open');
    
    // 2. Trigger the full-screen zoom
    setTimeout(() => {
        overlay.style.display = 'flex';
        // This 'active' class is what makes the image grow to full screen in CSS
        setTimeout(() => {
            overlay.classList.add('active');
        }, 50);
    }, 1200); 
}

function closePhoto(event) {
    // Stop the click from passing through to the envelope below
    if (event) event.stopPropagation(); 
    
    const overlay = document.getElementById('fullScreenPhoto');
    overlay.classList.remove('active');
    
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 500); // Matches the CSS transition time
}

