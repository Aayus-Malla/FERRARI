'use client'

import Navbar from '../components/Navbar';
import SkeletonImage from '../components/SkeletonImage';
import {motion} from 'motion/react';

export default function AboutUs(){
    return(
       <>
       <Navbar/>

        <motion.div
        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
        className='about'>
            <div className='row g-1'>
                <div className='col-md-6'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about1.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 50vw'
                    style={{ objectFit: 'cover' }}
                    loading='eager'
                    />
                </div>
                </div>

                <div className='col-md-3'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about2.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 25vw'
                    style={{ objectFit: 'cover' }}
                    loading='lazy'
                    />
                </div>
                </div>

                <div className='col-md-3 mb-1'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about3.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 25vw'
                    style={{ objectFit: 'cover' }}
                    loading='lazy'
                    />
                </div>
                </div>
            </div>

            <div className='row g-1'>
                <div className='col-md-3'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about4.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 25vw'
                    style={{ objectFit: 'cover' }}
                    loading='lazy'
                    />
                </div>
                </div>

                <div className='col-md-3'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about6.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 25vw'
                    style={{ objectFit: 'cover' }}
                    loading='lazy'
                    />
                </div>
                </div>

                <div className='col-md-6'>
                <div className='about1'>
                    <SkeletonImage
                    src='/about5.webp'
                    alt=''
                    fill
                    sizes='(max-width: 767px) 100vw, 50vw'
                    style={{ objectFit: 'cover' }}
                    loading='lazy'
                    />
                </div>
                </div>
            </div>
        </motion.div>

        <div className='c1 container mt-5 mb-0'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='c2'>
                        <div className='cb3' style={{fontFamily: 'Orbitron, sans-serif'}}>WE ARE <span>FERRARI</span></div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif', opacity: '60%'}}>Passion, Performance and Innovation Since 1947</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='about-story container mt-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='story1'>
                        <div className='story2' style={{fontFamily: 'Orbitron, sans-serif'}}>OUR STORY</div>
                    </div>
                </div>
            </div>
        </div>

        <div className='about-me container mt-4'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='about-me1'>
                        <div className='about-me2' style={{fontFamily: 'Orbitron, sans-serif'}}>1947</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif'}}>Ferrari begins its journey</p>
                        <i className="fa-solid fa-arrow-down" style={{color: 'rgb(135, 28, 28)'}}></i>
                    </div>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-md-12'>
                    <div className='about-me1'>
                        <div className='about-me2' style={{fontFamily: 'Orbitron, sans-serif'}}>1950s–60s</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif'}}>Ferrari establishes itself in international motorsport</p>
                        <i className="fa-solid fa-arrow-down" style={{color: 'rgb(135, 28, 28)'}}></i>
                    </div>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-md-12'>
                    <div className='about-me1'>
                        <div className='about-me2' style={{fontFamily: 'Orbitron, sans-serif'}}>1980s</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif'}}>The Ferrari legend grows with iconic road cars</p>
                        <i className="fa-solid fa-arrow-down" style={{color: 'rgb(135, 28, 28)'}}></i>
                    </div>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-md-12'>
                    <div className='about-me1'>
                        <div className='about-me2' style={{fontFamily: 'Orbitron, sans-serif'}}>2000s</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif'}}>Technology and performance evolve</p>
                        <i className="fa-solid fa-arrow-down" style={{color: 'rgb(135, 28, 28)'}}></i>
                    </div>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-md-12'>
                    <div className='about-me1'>
                        <div className='about-me2' style={{fontFamily: 'Orbitron, sans-serif'}}>Today</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif'}}>Ferrari continues to combine racing heritage with innovation</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='about-my container mt-5 mb-5'>
            <div className='row'>
                <div className='col-md-6'>
                    <div className='about-my1'>
                        <SkeletonImage
                        src='/about3.webp'
                        alt=''
                        fill
                        sizes='(max-width: 767px) 100vw, 25vw'
                        style={{ objectFit: 'cover' }}
                        loading='lazy'
                        />
                    </div>
                </div>

                <div className='col-md-6'>
                    <div className='about-my2'>
                        <div className='about-my3 mt-3' style={{fontFamily: 'Orbitron, sans-serif'}}>
                            THE MAN BEHIND THE LEGEND
                        </div>
                        <p className='mt-4' style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Enzo Ferrari (1898–1988) was a visionary Italian racing driver and entrepreneur who founded the Ferrari automobile marque and the legendary Scuderia Ferrari racing team.<br/><br/>
                        Enzo Anselmo Ferrari was born on February 18, 1898, in Modena, Italy. His father, Alfredo, owned a small metal workshop. At the age of 10, Enzo witnessed his first car race in Bologna, which sparked a lifelong passion for motorsport.<br/><br/>
                        Under Enzo’s leadership, Ferrari won 9 Formula One World Drivers' Championships and 8 Constructors' Championships during his lifetime.Enzo Ferrari died on August 14, 1988, at the age of 90. His final project was the Ferrari F40, the last car he personally approved, which remains one of the most celebrated supercars in history. Today, the brand stands as the ultimate global symbol of performance, prestige, and Italian engineering excellence.</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='about-mei3 container mb-4'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='about-mei1'>
                        <div className='about-mei2' style={{fontFamily: 'Orbitron, sans-serif'}}>RACING IS IN OUR DNA</div>
                    </div>
                </div>
            </div>
        </div>

        <div className='about-mine container mb-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <motion.div 
                    initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                    className='about-mine1'>
                       <SkeletonImage src='/racing1.webp' alt='' fill loading='eager'/>
                    </motion.div>
                </div>
            </div>
        </div>

        <div className='about-to container'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='about-to1'>
                        <div className='about-to2' style={{fontFamily: 'Space Grotesk, sans-serif'}}>Ferrari holds nearly every major record in Formula 1, including the most Constructors' Championships (16) and Drivers' Championships (15). Our history is marked by distinct "golden eras".</div>

                        <ul type = 'circle' className='mt-4'>
                            <li style={{fontFamily: 'Space Grotesk, sans-serif'}}>The Early Dominance (1950s): Alberto Ascari secured Ferrari’s first titles in 1952 and 1953. This era established Ferrari as the team to beat, with legendary drivers like Juan Manuel Fangio also winning behind the wheel of a Ferrari.</li>
                            <li style={{fontFamily: 'Space Grotesk, sans-serif'}}>The Lauda Years (1970s): After a slump in the 60s, Niki Lauda revitalized the team, winning championships in 1975 and 1977. His fierce rivalry with James Hunt and his miraculous comeback from a near-fatal crash at the Nürburgring remain some of the most famous stories in sports history.</li>
                            <li style={{fontFamily: 'Space Grotesk, sans-serif'}}>The Schumacher Era (1996–2006): This period is often considered the greatest in F1 history. Led by Michael Schumacher and technical genius Jean Todt, Ferrari won five consecutive double-titles (Drivers and Constructors) from 2000 to 2004, a feat of dominance that was unprecedented at the time.</li>
                        </ul>

                        <div className='about-to2' style={{fontFamily: 'Space Grotesk, sans-serif'}}>While F1 is their primary focus today, Ferrari’s early reputation was built on endurance racing. They dominated the 24 Hours of Le Mans in the late 1950s and early 60s, winning six consecutive times between 1960 and 1965. This era featured the legendary "Ferrari vs. Ford" rivalry, where Ford spent millions to finally dethrone Ferrari in 1966.<br/>
                        After a 50-year hiatus from the top category of sports car racing, Ferrari made a historic return in 2023, winning the 24 Hours of Le Mans on their first attempt back with the 499P Hypercar.</div>

                        <div className='about-to2 mt-3' style={{fontFamily: 'Space Grotesk, sans-serif'}}>The list of Ferrari drivers reads like a "Who's Who" of racing history, including John Surtees (the only person to win world titles on both two and four wheels), Gilles Villeneuve, Nigel Mansell, Alain Prost, and Kimi Räikkönen (their last Drivers' Champion in 2007).<br/>
                        Today, the team remains the heart of the sport, continuing to push technical boundaries with drivers like Charles Leclerc and the high-profile signing of Lewis Hamilton for 2025, ensuring that the legend of the Prancing Horse continues into the modern era.</div>
                    </div>
                </div>
            </div>
        </div>

        <motion.div
        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
        className="love5 mt-5 mb-1 container-fluid p-0" style={{     backgroundColor: 'black', fontFamily: 'Orbitron, sans-serif',     fontSize: '0.8rem'}}>
            <div className="footer">
                <div className='c container'>
                    <div className="row">
                <div className="row gx-0">
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>RACING</div>
                            <p className="mb-2">SF-26</p>
                            <p className="mb-2">Charles Leclerc</p>
                            <p className="mb-2">Hypercar</p>
                            <p className="mb-2">Hypersail</p>
                            <p className="mb-0">Esports</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>SPORTS CARS</div>
                            <p className="mb-2">Range</p>
                            <p className="mb-2">Configure your Ferrari</p>
                            <p className="mb-2">MyFerrari</p>
                            <p className="mb-2">Dealers</p>
                            <p className="mb-0">Recall information</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>COLLECTIONS</div>
                            <p className="mb-2">Men</p>
                            <p className="mb-2">Women</p>
                            <p className="mb-2">Kids</p>
                            <p className="mb-2">Collectibles</p>
                            <p className="mb-0">Scuderia Ferrari Selection</p>
                        </div>
                    </div>
                    <div className="col-md-3 text-md-end">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>ABOUT US</div>
                            <p className="mb-2">Corporate</p>
                            <p className="mb-2">Sustainability</p>
                            <p className="mb-2">News</p>
                            <p className="mb-2">Magazine</p>
                            <p className="mb-0">Join us</p>
                        </div>
                    </div>
                    <div className="copyright d-flex justify-content-center">
                        <p>&copy; 2026 FERRARI. All Rights Reserved.</p>
                    </div>
                    </div>
                    </div> 
                </div> 
            </div>  
        </motion.div> 
       </>
    )
}