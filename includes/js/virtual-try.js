function initiateVirtualTry() {
    const testNowButton = document.getElementById('testNowButton');
    const loadingLabel = document.getElementById('testNowButtonLoading');

    testNowButton.style.display = 'none';
    loadingLabel.style.display = 'block';

    const script = document.createElement('script');
    script.src = "https://tryonglasses.netlify.app";
    script.onload = () => {
        if (typeof testNow === 'function') {
            const imageSrcArray = window.virtualTryImageSrcArray || [];
            const imageSrcArraySecond = window.virtualTryImageSrcArraySecond || [];
            testNow(imageSrcArray, imageSrcArraySecond);
        }
    };
    document.head.appendChild(script);

    setTimeout(function () {
        loadingLabel.style.display = 'none';
        testNowButton.style.display = 'inline';
    }, 5000);
}
