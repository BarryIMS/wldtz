document.addEventListener('DOMContentLoaded', function() {
    const videoParent = document.getElementById('welditz_homepage_video'); // ID on the parent
    if (!videoParent) return;

    const video = videoParent.querySelector('video'); // Find the <video> inside the parent
    if (!video) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause(); // optional: pause when out of view
            }
        });
    }, { threshold: 0.5 }); // 50% visible

    observer.observe(videoParent);

});