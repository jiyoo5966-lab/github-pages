
const femaleAudioEle = document.getElementsByClassName('monkey-song-female')[0];
const maleAudioEle = document.getElementsByClassName('monkey-song-male')[0];

const femaleDescEle = document.getElementsByClassName('monkey-song-desc-female')[0];
const maleDescEle = document.getElementsByClassName('monkey-song-desc-male')[0];

const defaultOpacityValue = '1';
const opacityValue = '0.4';

femaleAudioEle.addEventListener('ended', () => {
    femaleAudioEle.style.display = 'none';
    maleAudioEle.style.display = 'block';
    maleAudioEle.play();
    femaleDescEle.style.opacity = opacityValue;
    maleDescEle.style.opacity = defaultOpacityValue;
});

maleAudioEle.addEventListener('ended', () => {
    femaleAudioEle.style.display = 'block';
    maleAudioEle.style.display = 'none';
    femaleAudioEle.play();
    femaleDescEle.style.opacity = defaultOpacityValue;
    maleDescEle.style.opacity = opacityValue;
});

femaleDescEle.style.opacity = defaultOpacityValue;
maleDescEle.style.opacity = opacityValue;