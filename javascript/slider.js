(function () {

    const sliders = [...document.querySelectorAll('.testimonios__body')];
    const buttonNext = document.querySelector('#next');
    const buttonBefore = document.querySelector('#before');
    let value;

    buttonNext.addEventListener('click', () => {
        changePosition(1);
    });

    buttonBefore.addEventListener('click', () => {
        changePosition(-1);
    });

    const changePosition = (addEventListener)=>{
        console.log(add);
    }

})();