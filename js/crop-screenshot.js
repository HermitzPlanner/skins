async function cropScreenshot(elementId, plannerId) {

    // Cargar html2canvas si no está disponible
    if (!window.html2canvas) {
        await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    const element = document.getElementById(elementId);
    if (!element) {
        console.error(`No se encontró ningún elemento con id="${elementId}"`);
        return;
    }


    const img = element.querySelector('.skin-portrait')
    element.innerHTML = '';
    element.style.border = '0'
    element.appendChild(img);
    element.className = ''
    element.style.width = '183px'
    element.style.height = '346px'

    const style = getComputedStyle(img);
    const scale = parseFloat(style.scale);
    const [, x, y] = style.transform.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,([^,]+),([^,]+)\)/) || [];
    img.style.transform = "none";
    img.style.margin = `${y * scale}px ${x * scale}px`;





    try {
        const canvas = await html2canvas(element, {
            useCORS: true,          // útil si hay imágenes de otros dominios
            scale: 1,               // mayor calidad (2x)
            backgroundColor: false,  // respeta transparencia si el div la tiene
            logging: false
        });

        // Convertir a JPG y descargar
        const link = document.createElement('a');
        link.download = `crop-${plannerId}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.92); // 0.92 = calidad
        link.click();

        console.log('✅ Captura guardada');

        element.remove()
    } catch (err) {
        console.error('Error al capturar:', err);
    }
}

export { cropScreenshot }

async function cropVideoToGif(elementId, plannerId, durationSeconds = 3, fps = 15) {
    // 1. Cargar gif.js dinámicamente si no existe
    if (!window.GIF) {
        await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cloudflare.com';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    const element = document.getElementById(elementId);
    const video = element?.querySelector('.skin-portrait'); // Ahora es un <video>
    if (!video) {
        console.error('No se encontró el elemento <video>');
        return;
    }

    // 2. Obtener las mismas coordenadas y escala que usabas en CSS
    const style = getComputedStyle(video);
    const scale = parseFloat(style.scale) || 1;
    const matrixMatch = style.transform.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,([^,]+),([^,]+)\)/);
    const x = matrixMatch ? parseFloat(matrixMatch) : 0;
    const y = matrixMatch ? parseFloat(matrixMatch) : 0;

    // 3. Configurar el canvas con el tamaño exacto de tu crop
    const width = 183;
    const height = 346;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Nota: gif.js necesita el archivo worker. Para evitar problemas de CORS con CDNs,
    // descargamos el código del worker y creamos un Blob URL local.
    const workerBlob = await fetch('https://cloudflare.com')
        .then(res => res.blob());
    const workerUrl = URL.createObjectURL(workerBlob);

    const gif = new GIF({
        workers: 2,
        quality: 10, // 1 = máxima calidad (más lento), 30 = menor calidad (más rápido)
        width: width,
        height: height,
        workerScript: workerUrl
    });

    // 4. Grabar fotogramas mientras el video se reproduce
    const totalFrames = durationSeconds * fps;
    const intervalMs = 1000 / fps;

    // Asegurarnos de que el video esté reproduciéndose
    if (video.paused) await video.play();

    for (let i = 0; i < totalFrames; i++) {
        ctx.clearRect(0, 0, width, height);
        
        // Dibujamos el video aplicando el desplazamiento y la escala
        const drawWidth = video.offsetWidth * scale;
        const drawHeight = video.offsetHeight * scale;
        ctx.drawImage(video, x * scale, y * scale, drawWidth, drawHeight);

        // Agregamos el fotograma al GIF
        gif.addFrame(ctx, { copy: true, delay: intervalMs });

        // Esperamos al siguiente fotograma
        await new Promise(r => setTimeout(r, intervalMs));
    }

    // 5. Renderizar y descargar el GIF
    gif.on('finished', (blob) => {
        const link = document.createElement('a');
        link.download = `crop-${plannerId}.gif`;
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(workerUrl);
        console.log('✅ GIF guardado');
    });

    gif.render();
}
 export {cropVideoToGif}


