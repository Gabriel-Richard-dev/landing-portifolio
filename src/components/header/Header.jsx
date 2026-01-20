import './Header.css'
import gsap from 'gsap';
import SplitText from 'gsap/src/SplitText';
import { useLayoutEffect } from 'react';

gsap.registerPlugin(SplitText);

function animateIcons() {
    gsap.fromTo(".icn.angular", {
        x: 60,

    }, {
        x: 0,
        duration: 1,
        ease: 'back.inOut'
    })

    gsap.fromTo(".icn.java", {
        x: -300
    }, {
        x: 0,
        duration: 2,
        ease: 'back.inOut'
    })


    gsap.fromTo(".icn.python", {
        x: -500,
    }, {
        x: 0,
        ease: 'expo.inOut',
        duration: .8
    })
}

export default function Header() {

    useLayoutEffect(() => {
        animateIcons();

        let split = SplitText.create(".backname", { type: "words, chars" });

        gsap.from(split.chars, {
            duration: 1,
            y: 100,
            autoAlpha: 0,
            stagger: 0.05
        });
    });



    return (
        <>
            <div className='flex justify-center perfil-content'>
                <img className='perfil mr-10' src="src/imgs/foto-perfil.png" alt="" />
                <h1 className='absolute backname top-20'>Gabriel Richard</h1>
                <img className='icn angular absolute w-40 right-20 rotate-10 top-10' src="src/imgs/angular3d.webp" alt="" />
                <img className='icn  java absolute w-40 left-30 rotate-350 top-10' src="src/imgs/java3d.webp" alt="" />
                <img className='icn python absolute w-40 left-80 rotate-350 top-60' src="src/imgs/python3d.webp" alt="" />
            </div>

            <div className='footerheader'>
                <h1> <span className='cifran'>$</span> Desenvolvedor Fullstack<span className='blink'>_</span> </h1>
            </div>
        </>
    );
}