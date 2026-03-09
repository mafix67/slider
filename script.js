const slides = [
    {
        city: 'Rostov-on-Don LCD admiral',
        apartament: '81 m2',
        repairTime: '4 months',
        repairCost: 'Upon request',
        image: 'images/firstroom.png'
    },
    {
        city: 'Sochi Thieves',
        apartament: '105 m2',
        repairTime: '4 months',
        repairCost: 'Upon request',
        image: 'images/secondroom.png'
    },
    {
        city: 'Rostov-on-Don Patriotic',
        apartament: '93 m2',
        repairTime: '3 months',
        repairCost: 'Upon request',
        image: 'images/thirdroom.png'
    }
];


const image = document.querySelectorAll('#main__img');
const city = document.getElementById('information');
const apartament = document.getElementById('apartament');
const repairTime = document.getElementById('time');
const repairCost = document.getElementById('cost');


const next = document.querySelector('.next');
const last = document.querySelector('.last');


const socials = document.querySelectorAll('#socials');


const dots = document.querySelectorAll('.tochka');

console.log('Next button:', next);
console.log('Last button:', last);
console.log('Social buttons:', socials.length);
console.log('Dots:', dots.length);

let currentIndex = 0;


function removeActiveClasses() {

    socials.forEach(btn => {
        btn.classList.remove('active');
        btn.style.cssText = 'border-bottom: none; color: white;';
    });
    

    dots.forEach(dot => {
        dot.classList.remove('active');
        dot.style.cssText = 'background-color: rgba(255, 255, 255, 0.3);';
    });
}


const setEntity = (index) => {

    if (index < 0) {
        currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }


    city.innerText = slides[currentIndex].city;
    apartament.innerText = slides[currentIndex].apartament;
    repairTime.innerText = slides[currentIndex].repairTime;
    repairCost.innerText = slides[currentIndex].repairCost;
    

    if (image.length > 0) {
        image.forEach((img, i) => {
            if (i === currentIndex) {
                img.style.display = 'block';
                img.style.opacity = '1';
            } else {
                img.style.display = 'none';
                img.style.opacity = '0';
            }
        });
    } else {
        console.error('Изображения с id #main__img не найдены');
    }
    

    removeActiveClasses();
    

    if (socials[currentIndex]) {
        socials[currentIndex].classList.add('active');
        socials[currentIndex].style.cssText = `
            border-bottom: 2px solid #E3B873;
            color: #E3B873;
            font-weight: bold;
            transition: all 0.3s ease;
        `;
    }
    
 
    if (dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
        dots[currentIndex].style.cssText = `
            background-color: #E3B873;
            transform: scale(1.2);
            transition: all 0.3s ease;
        `;
    }
    
    console.log('Текущий индекс:', currentIndex, 'Город:', slides[currentIndex].city);
};


if (next && last) {
    last.addEventListener('click', () => {
        setEntity(currentIndex - 1);
    });

    next.addEventListener('click', () => {
        setEntity(currentIndex + 1);
    });
} else {
    console.error('Кнопки навигации не найдены! Проверьте HTML:');
}


if (socials.length > 0) {
    socials.forEach((button, index) => {
        button.addEventListener('click', () => {
            setEntity(index);
        });
    });
} else {
    console.error('Кнопки городов (#socials) не найдены!');
}


if (dots.length > 0) {
    dots.forEach((dot, index) => {

        dot.style.cssText = `
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background-color: rgba(255, 255, 255, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-block;
            margin: 0 5px;
        `;
        

        dot.addEventListener('mouseenter', () => {
            if (!dot.classList.contains('active')) {
                dot.style.cssText = `
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background-color: #E3B873;
                    opacity: 0.7;
                    transform: scale(1.1);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: inline-block;
                    margin: 0 5px;
                `;
            }
        });
        
        dot.addEventListener('mouseleave', () => {
            if (!dot.classList.contains('active')) {
                dot.style.cssText = `
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.3);
                    transform: scale(1);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: inline-block;
                    margin: 0 5px;
                `;
            }
        });
        

        dot.addEventListener('click', () => {
            setEntity(index);
            console.log(`Клик по точке ${index + 1}`);
        });
    });
} else {
    console.error('Точки (.tochka) не найдены!');
}


setEntity(0);


const style = document.createElement('style');
style.textContent = `
    #main__img {
        transition: opacity 0.5s ease;
    }
    
    .active {
        position: relative;
    }
    
    
    .dots-container {
        display: flex;
        gap: 10px;
        justify-content: center;
        margin-top: 20px;
    }
    
   
    .tochka.active {
        animation: pulse 1.5s infinite;
    }
`;

document.head.appendChild(style);