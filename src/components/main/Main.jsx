import { useLayoutEffect } from 'react'
import './Main.css'
import ScrollTrigger from 'gsap/src/ScrollTrigger'
import gsap from 'gsap'


export default function Main() {

  return (
    <div className='main-content p-20'>
     

        <div className='w-100'>
            <h1 className='font-bold oi'>Olá, Tudo bem?</h1>
             <p>Me chamo Gabriel Richard, sou estudante de Ciência da Computação no Insituto Federal do Ceará (IFCE) e atuo como desenvolvedor fullstack em projetos do Polo de Inovação</p>
        </div>

           <div className='w-100'>
            <h1 className='font-bold test'>Tecnologias</h1>
            <p>Me chamo Gabriel Richard, sou estudante de Ciência da Computação no Insituto Federal do Ceará (IFCE) e atuo como desenvolvedor fullstack em projetos do Polo de Inovação</p>
        </div>

        <div className='w-100'>
            <h1 className='font-bold exp'>Experiencia</h1>
            <p>Me chamo Gabriel Richard, sou estudante de Ciência da Computação no Insituto Federal do Ceará (IFCE) e atuo como desenvolvedor fullstack em projetos do Polo de Inovação</p>
        </div>
    </div>
    
  )
}
