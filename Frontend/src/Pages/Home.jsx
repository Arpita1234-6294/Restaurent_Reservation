import React from 'react'
import HeroSection from '../components/HomeSection'
import About from '../components/About'
import Qualities from '../components/Qualities'
import Menu from '../components/Menu'
import WhoAreWe from '../components/WhoAreWe'
import Team from '../components/Team'
import Reservation from '../components/Reservation'
const Home = () => {
  return (
    <div>
     <HeroSection></HeroSection>
     <About></About>
     <Qualities></Qualities>
     <Menu></Menu>
     <WhoAreWe></WhoAreWe>
     <Team></Team>
     <Reservation></Reservation>
    </div>
  )
}

export default Home
