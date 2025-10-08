(function() {
    // Get all tracker placeholders on the page
    var placeholders = document.querySelectorAll('.retargetpixel');

    placeholders.forEach(function(placeholder) {
        var trackerId = placeholder.getAttribute('data-trackerid'); // Read tracker ID
        if (trackerId) {
            var protocol = location.protocol === 'https:' ? 'https:' : 'http:';
            var url = "https://server.blockchain-ads.com/www/delivery/retarget_audience.php";
            var randomValue = Math.floor(Math.random() * 999999);

            // Create and insert the tracking script dynamically
            var script = document.createElement('script');
            script.type = 'text/javascript';
            script.async = true;
            script.src = url + '?trackerid=' + trackerId + '&append=0&r=' + randomValue;

            placeholder.appendChild(script); // Attach script to the placeholder
        }
    });
})();
