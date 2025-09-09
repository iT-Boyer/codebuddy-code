new Vue({
    el: '#app',
    data: {
        isDragOver: false,
        originalImage: null,
        pixelArtImage: null,
        blockSize: 16,
        selectedPalette: 'minecraft',
        zoomLevel: 100,
        canvasWidth: 0,
        canvasHeight: 0,

        minecraftColors: [
            [139, 69, 19],   // Brown (dirt)
            [34, 139, 34],   // Green (grass)
            [128, 128, 128], // Gray (stone)
            [0, 100, 0],     // Dark green (leaves)
            [165, 42, 42],   // Red (brick)
            [255, 255, 0],   // Yellow (sand)
            [0, 0, 139],     // Dark blue (water)
            [255, 140, 0],   // Orange (pumpkin)
            [75, 0, 130],    // Indigo (obsidian)
            [255, 255, 255], // White (snow)
            [0, 0, 0],       // Black (coal)
            [255, 192, 203], // Pink (wool)
            [64, 224, 208],  // Turquoise (diamond)
            [255, 0, 0],     // Red (redstone)
            [218, 165, 32],  // Gold
            [160, 82, 45]    // Saddle brown (wood)
        ],
        retroColors: [
            [0, 0, 0],       // Black
            [255, 255, 255], // White
            [255, 0, 0],     // Red
            [0, 255, 0],     // Green
            [0, 0, 255],     // Blue
            [255, 255, 0],   // Yellow
            [255, 0, 255],   // Magenta
            [0, 255, 255]    // Cyan
        ]
    },
    methods: {
        triggerFileInput() {
            this.$refs.fileInput.click();
        },
        
        handleFileSelect(event) {
            const file = event.target.files[0];
            if (file) {
                this.processFile(file);
            }
        },
        
        handleDrop(event) {
            event.preventDefault();
            this.isDragOver = false;
            
            const files = event.dataTransfer.files;
            if (files.length > 0) {
                this.processFile(files[0]);
            }
        },
        
        processFile(file) {
            if (!file.type.match(/image\/(png|jpg|jpeg)/)) {
                alert('Please select a PNG or JPG image file.');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = (e) => {
                this.originalImage = e.target.result;
                this.$nextTick(() => {
                    setTimeout(() => {
                        this.convertToPixelArt();
                    }, 100);
                });
            };
            reader.readAsDataURL(file);
        },
        
        convertToPixelArt() {
            if (!this.originalImage) return;
            
            console.log('Starting conversion...');
            
            const img = new Image();
            img.onload = () => {
                console.log('Image loaded successfully, dimensions:', img.width, 'x', img.height);
                
                // 等待DOM更新
                this.$nextTick(() => {
                    const canvas = this.$refs.pixelCanvas;
                    if (!canvas) {
                        console.error('Canvas not found, retrying...');
                        setTimeout(() => this.convertToPixelArt(), 300);
                        return;
                    }
                    
                    console.log('Canvas found, starting conversion...');
                    const ctx = canvas.getContext('2d');
                
                // Calculate dimensions based on block size
                const blockSize = parseInt(this.blockSize);
                const blocksX = Math.floor(img.width / blockSize);
                const blocksY = Math.floor(img.height / blockSize);
                
                canvas.width = blocksX * blockSize;
                canvas.height = blocksY * blockSize;
                
                this.canvasWidth = canvas.width;
                this.canvasHeight = canvas.height;
                
                // Create temporary canvas for sampling
                const tempCanvas = document.createElement('canvas');
                const tempCtx = tempCanvas.getContext('2d');
                tempCanvas.width = img.width;
                tempCanvas.height = img.height;
                tempCtx.drawImage(img, 0, 0);
                
                // Process each block
                for (let y = 0; y < blocksY; y++) {
                    for (let x = 0; x < blocksX; x++) {
                        const avgColor = this.getAverageColor(
                            tempCtx, 
                            x * blockSize, 
                            y * blockSize, 
                            blockSize, 
                            blockSize
                        );
                        
                        const finalColor = this.applyColorPalette(avgColor);
                        
                        // Draw the block
                        ctx.fillStyle = `rgb(${finalColor[0]}, ${finalColor[1]}, ${finalColor[2]})`;
                        ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
                        
                        // Add subtle border for Minecraft effect
                        if (this.selectedPalette === 'minecraft') {
                            ctx.strokeStyle = `rgba(0, 0, 0, 0.1)`;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(x * blockSize, y * blockSize, blockSize, blockSize);
                        }
                    }
                }
                
                    this.pixelArtImage = canvas.toDataURL();
                    this.pixelArtImage = canvas.toDataURL();
                    console.log('Conversion completed successfully!');
                });
            };
            
            img.onerror = () => {
                console.error('Failed to load image for conversion');
            };
            
            img.crossOrigin = "anonymous";  // 处理跨域问题
            img.src = this.originalImage;
        },
        
        getAverageColor(ctx, x, y, width, height) {
            const imageData = ctx.getImageData(x, y, width, height);
            const data = imageData.data;
            let r = 0, g = 0, b = 0, count = 0;
            
            for (let i = 0; i < data.length; i += 4) {
                r += data[i];
                g += data[i + 1];
                b += data[i + 2];
                count++;
            }
            
            return [
                Math.round(r / count),
                Math.round(g / count),
                Math.round(b / count)
            ];
        },
        
        applyColorPalette(color) {
            switch (this.selectedPalette) {
                case 'original':
                    return color;
                    
                case 'minecraft':
                    return this.findClosestColor(color, this.minecraftColors);
                    
                case 'retro':
                    return this.findClosestColor(color, this.retroColors);
                    
                case 'grayscale':
                    const gray = Math.round(0.299 * color[0] + 0.587 * color[1] + 0.114 * color[2]);
                    return [gray, gray, gray];
                    
                default:
                    return color;
            }
        },
        
        findClosestColor(targetColor, palette) {
            let closestColor = palette[0];
            let minDistance = this.colorDistance(targetColor, closestColor);
            
            for (let i = 1; i < palette.length; i++) {
                const distance = this.colorDistance(targetColor, palette[i]);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestColor = palette[i];
                }
            }
            
            return closestColor;
        },
        
        colorDistance(color1, color2) {
            const dr = color1[0] - color2[0];
            const dg = color1[1] - color2[1];
            const db = color1[2] - color2[2];
            return Math.sqrt(dr * dr + dg * dg + db * db);
        },
        
        downloadImage(format) {
            if (!this.$refs.pixelCanvas) return;
            
            const canvas = this.$refs.pixelCanvas;
            const link = document.createElement('a');
            
            if (format === 'png') {
                link.download = 'minecraft-pixel-art.png';
                link.href = canvas.toDataURL('image/png');
            } else if (format === 'jpeg') {
                // Create a new canvas with white background for JPEG
                const downloadCanvas = document.createElement('canvas');
                const downloadCtx = downloadCanvas.getContext('2d');
                downloadCanvas.width = canvas.width;
                downloadCanvas.height = canvas.height;
                
                // Fill with white background
                downloadCtx.fillStyle = '#FFFFFF';
                downloadCtx.fillRect(0, 0, downloadCanvas.width, downloadCanvas.height);
                
                // Draw the pixel art on top
                downloadCtx.drawImage(canvas, 0, 0);
                
                link.download = 'minecraft-pixel-art.jpg';
                link.href = downloadCanvas.toDataURL('image/jpeg', 0.9);
            }
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },
        
        setupTouchEvents() {
            const uploadArea = document.querySelector('.upload-area');
            if (uploadArea) {
                uploadArea.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    uploadArea.classList.add('drag-over');
                });
                
                uploadArea.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    uploadArea.classList.remove('drag-over');
                    this.triggerFileInput();
                });
            }
        },
        
        loadDefaultImage() {
            console.log('Loading default image...');
            
            // 创建默认的猫咪图片
            const canvas = document.createElement('canvas');
            canvas.width = 200;
            canvas.height = 200;
            const ctx = canvas.getContext('2d');
            
            // 绘制简单的猫咪
            ctx.fillStyle = '#87CEEB';  // 天蓝色背景
            ctx.fillRect(0, 0, 200, 200);
            
            // 猫身体
            ctx.fillStyle = '#FFA500';  // 橙色
            ctx.fillRect(60, 80, 80, 80);
            
            // 猫头
            ctx.fillRect(70, 40, 60, 60);
            
            // 耳朵
            ctx.fillRect(75, 30, 15, 20);
            ctx.fillRect(110, 30, 15, 20);
            
            // 眼睛
            ctx.fillStyle = '#000';
            ctx.fillRect(80, 55, 8, 8);
            ctx.fillRect(112, 55, 8, 8);
            
            // 眼睛高光
            ctx.fillStyle = '#FFF';
            ctx.fillRect(82, 57, 3, 3);
            ctx.fillRect(114, 57, 3, 3);
            
            // 鼻子
            ctx.fillStyle = '#FF69B4';
            ctx.fillRect(97, 70, 6, 6);
            
            // 嘴巴
            ctx.fillStyle = '#000';
            ctx.fillRect(90, 80, 20, 3);
            
            // 胡须
            ctx.fillRect(50, 72, 15, 2);
            ctx.fillRect(50, 77, 15, 2);
            ctx.fillRect(135, 72, 15, 2);
            ctx.fillRect(135, 77, 15, 2);
            
            // 爪子
            ctx.fillStyle = '#FFA500';
            ctx.fillRect(75, 150, 15, 25);
            ctx.fillRect(110, 150, 15, 25);
            
            // 爪垫
            ctx.fillStyle = '#FF69B4';
            ctx.fillRect(77, 165, 11, 8);
            ctx.fillRect(112, 165, 11, 8);
            
            // 设置为原始图片
            this.originalImage = canvas.toDataURL();
            
            console.log('Default image created, triggering conversion...');
            
            // 确保DOM更新后再转换
            this.$nextTick(() => {
                setTimeout(() => {
                    this.convertToPixelArt();
                }, 200);
            });
        }
    },
    
    watch: {
        blockSize() {
            if (this.originalImage) {
                this.convertToPixelArt();
            }
        },
        
        selectedPalette() {
            if (this.originalImage) {
                this.convertToPixelArt();
            }
        }
    },
    
    mounted() {
        // Prevent default drag behaviors on the document
        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => e.preventDefault());
        
        // Add touch event listeners for mobile
        if ('ontouchstart' in window) {
            this.setupTouchEvents();
        }
        
        // Load default cat image automatically
        console.log('App mounted, loading default image...');
        setTimeout(() => {
            this.loadDefaultImage();
        }, 100);
    },
    

});