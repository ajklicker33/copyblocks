// Original two-second solid-color video, no audio or third-party assets.
(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 32; canvas.height = 18;
    const context = canvas.getContext('2d');
    context.fillStyle = '#537490'; context.fillRect(0, 0, 32, 18);
    const stream = canvas.captureStream(4);
    const recorder = new MediaRecorder(stream, {mimeType: 'video/webm;codecs=vp8'});
    const chunks = [];
    recorder.ondataavailable = event => chunks.push(event.data);
    const done = new Promise(resolve => { recorder.onstop = resolve; });
    recorder.start();
    const paint = setInterval(() => context.fillRect(0, 0, 32, 18), 250);
    await new Promise(resolve => setTimeout(resolve, 2000));
    recorder.stop(); await done; clearInterval(paint); stream.getTracks().forEach(track => track.stop());
    const bytes = new Uint8Array(await new Blob(chunks).arrayBuffer());
    return btoa(String.fromCharCode(...bytes));
})()
