// AOS init
AOS.init();

// Glide carousel
new Glide('.glide', {
    type: 'carousel',
    autoplay: 3000
}).mount();

// Granim hero gradient
var granimInstance = new Granim({
    element: '#granim-canvas',
    direction: 'diagonal',
    states: {
        "default-state": {
            gradients: [
                ['#2b0038', '#7a2cff'],
                ['#3d0066', '#b06bff'],
                ['#1a001f', '#e8caff']
            ],
            transitionSpeed: 3500
        }
    }
});

// Chart.js
new Chart(document.getElementById('travelChart'), {
    type: 'line',
    data: {
        labels: ['Moonrise', 'Dusk', 'Midnight', 'Dawn', 'Sunrise'],
        datasets: [{
            label: 'Mystic Energy Levels',
            data: [30, 55, 90, 60, 40],
            borderColor: '#b06bff',
            backgroundColor: 'rgba(176, 107, 255, 0.2)',
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 5,
            pointBackgroundColor: '#e8caff'
        }]
    },
    options: {
        plugins: {
            legend: {
                labels: {
                    color: '#e8d9ff'
                }
            }
        },
        scales: {
            x: {
                ticks: { color: '#e8d9ff' }
            },
            y: {
                ticks: { color: '#e8d9ff' }
            }
        }
    }
});

// Sparkles
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    const container = document.querySelector(".sparkle-container");

    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";

    const size = Math.random() * 8 + 4;
    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    container.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 3000);
}

setInterval(createSparkle, 150);
