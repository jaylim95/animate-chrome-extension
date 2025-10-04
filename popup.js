document.getElementById('animateBtn').addEventListener('click', async () => {
  const btn = document.getElementById('animateBtn');
  const status = document.getElementById('status');
  
  btn.disabled = true;
  status.textContent = 'Processing...';
  status.className = 'loading';
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: animateImages
    });
    
    status.textContent = 'Animation started!';
    status.className = 'success';
  } catch (error) {
    status.textContent = `Error: ${error.message}`;
    status.className = 'error';
  } finally {
    btn.disabled = false;
  }
});

async function animateImages() {
  const imgs = document.querySelectorAll('img');
  let processed = 0;
  let total = imgs.length;
  
  console.log(`Found ${total} images to animate`);
  
  for (const img of imgs) {
    try {
      const imgUrl = img.src;
      if (!imgUrl || imgUrl.startsWith('data:')) {
        continue;
      }
      
      // Only process jpg, jpeg, png images
      const urlLower = imgUrl.toLowerCase();
      if (!urlLower.endsWith('.jpg') && !urlLower.endsWith('.jpeg') && !urlLower.endsWith('.png')) {
        console.log(`Skipping non-jpg/png image: ${imgUrl}`);
        continue;
      }
      
      console.log(`Processing image ${++processed}/${total}: ${imgUrl}`);
      
      // Call the API
      const response = await fetch('https://animate-website-xi.vercel.app/api/webhooks/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ imageUrl: imgUrl })
      });
      
      if (!response.ok) {
        console.error(`API error for ${imgUrl}:`, response.statusText);
        continue;
      }
      
      const data = await response.json();
      
      // Check if video is still being generated
      if (data.status === 'submitted') {
        console.log(`Video generation started for ${imgUrl}, skipping for now`);
        continue;
      }
      
      const videoUrl = data.videoUrl || data.url || data.mp4Url;
      
      if (!videoUrl) {
        console.error(`No video URL in response for ${imgUrl}`);
        continue;
      }
      
      // Create video element
      const video = document.createElement('video');
      video.src = videoUrl;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.style.width = img.width ? `${img.width}px` : img.style.width || 'auto';
      video.style.height = img.height ? `${img.height}px` : img.style.height || 'auto';
      video.className = img.className;
      video.style.cssText = img.style.cssText;
      
      // Copy other relevant attributes
      if (img.alt) video.setAttribute('title', img.alt);
      
      // Replace image with video
      img.parentNode.replaceChild(video, img);
      
      console.log(`Successfully replaced image with video: ${videoUrl}`);
    } catch (error) {
      console.error(`Error processing image:`, error);
    }
  }
  
  console.log(`Animation complete! Processed ${processed} images.`);
}