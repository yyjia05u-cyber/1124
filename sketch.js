let spriteSheet;
let animation = [];
let frameCounter1 = 0; // 為第一個動畫建立獨立的幀計數器
const frameCountTotal = 12; // 總共有 12 幀
const frameWidth1 = Math.floor(547 / frameCountTotal); // all_1.png 單一幀的寬度
const frameHeight1 = 43;

let spriteSheet2;
let animation2 = [];
let frameCounter2 = 0; // 為第二個動畫建立獨立的幀計數器
const frameCountTotal2 = 10; // all_2.png 總共有 10 幀
const frameWidth2 = Math.floor(665 / frameCountTotal2); // all_2.png 單一幀的寬度
const frameHeight2 = 57;

let song;
let amp;

function preload() {
  // 預先載入圖片
  // 請確保您的 HTML 檔案旁邊有一個名為 '1' 的資料夾，
  // 且 'all_1.png' 圖片在該資料夾內。  
  spriteSheet = loadImage(
    '1/all_1.png',
    () => console.log('圖片載入成功！'), // 成功時的回呼
    () => { // 失敗時的回呼
      console.error('圖片載入失敗！請檢查檔案路徑是否正確，並確認您正在使用本地伺服器 (Live Server) 運行。');
    }
  );
  spriteSheet2 = loadImage(
    '2/all_2.png',
    () => console.log('圖片2載入成功！'),
    () => console.error('圖片2載入失敗！請檢查檔案路徑是否正確。')
  );

  // 載入背景音樂
  // 請確保 'assets/background_music.mp3' 檔案存在
  song = loadSound('assets/background_music.mp3');
}

function setup() {
  // 建立一個全螢幕的畫布
  createCanvas(windowWidth, windowHeight);

  // 建立一個 Amplitude 物件來分析音量
  amp = new p5.Amplitude();
  // 將 p5.Amplitude 的輸入設定為我們的歌曲
  amp.setInput(song);

  // 將圖片的繪製原點設定在中心
  imageMode(CENTER);
}

function draw() {
  // 設定背景顏色
  background('#ffd60a');

  // 確保 spriteSheet 已載入且動畫尚未被切割
  if (spriteSheet && animation.length === 0) {
    // 將 all_1.png 切割成獨立的幀
    for (let i = 0; i < frameCountTotal; i++) {
      let frame = spriteSheet.get(i * frameWidth1, 0, frameWidth1, frameHeight1);
      animation.push(frame);
    }
  }

  // 確保 spriteSheet2 已載入且動畫尚未被切割
  if (spriteSheet2 && animation2.length === 0) {
    // 將 all_2.png 切割成獨立的幀
    for (let i = 0; i < frameCountTotal2; i++) {
      let frame = spriteSheet2.get(i * frameWidth2, 0, frameWidth2, frameHeight2);
      animation2.push(frame);
    }
  }

  // 如果動畫陣列已準備好，就繪製動畫
  if (animation.length > 0) {
    // 根據振幅取得動畫速度
    // getLevel() 返回 0.0 到 1.0 之間的振幅值
    let level = amp.getLevel();
    // 將振幅對應到動畫速度，振幅越大，速度越快 (animationSpeed 數字越小)
    // 這裡的 0.4 是預期的最大振幅，您可以根據音樂調整
    let animationSpeed = map(level, 0, 0.4, 10, 2);
    animationSpeed = constrain(animationSpeed, 2, 10); // 限制速度範圍
    // let animationSpeed = 5; // 使用固定的動畫速度

    // 計算當前要顯示的幀
    // 使用 frameCounter 來避免 frameCount 無限增長
    let currentFrameIndex = floor(frameCounter1 / animationSpeed) % frameCountTotal;
    // 計算第一個動畫的位置 (在左邊)
    let x1 = width / 2 - (frameWidth1 * 2 / 2);
    // 在視窗中央繪製第一個動畫幀，並將其放大兩倍
    image(animation[currentFrameIndex], x1, height / 2, frameWidth1 * 2, frameHeight1 * 2);
    frameCounter1++;
  }

  // 如果第二個動畫陣列已準備好，就繪製動畫
  if (animation2.length > 0) {
    let level = amp.getLevel();
    let animationSpeed = map(level, 0, 0.4, 10, 2);
    animationSpeed = constrain(animationSpeed, 2, 10);
    // let animationSpeed = 5; // 使用固定的動畫速度

    let currentFrameIndex2 = floor(frameCounter2 / animationSpeed) % frameCountTotal2;
    // 計算第二個動畫的位置 (在右邊)
    let x2 = width / 2 + (frameWidth2 * 2 / 2);
    // 在視窗中央繪製第二個動畫幀，並將其放大兩倍
    image(animation2[currentFrameIndex2], x2, height / 2, frameWidth2 * 2, frameHeight2 * 2);
    frameCounter2++;
  }
}

// 當視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 點擊滑鼠來播放/暫停音樂
function mousePressed() {
  if (song && typeof song.isPlaying === 'function') {
    if (song.isPlaying()) {
      // 如果正在播放，就暫停
      song.pause();
    } else {
      // 否則就循環播放
      song.loop();
    }
  }
}
