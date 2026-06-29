import React from 'react'
import Card from './component/Card'

const App = () => {
const players = [
  {
    id: 1,
    image: "https://i.pinimg.com/736x/8f/90/9f/8f909f7ec91f0158f13c3bb3b7379c78.jpg",
    name: "Virat Kohli",
    country: "India",
    flag: "🇮🇳",
    profession: "Batsman",
    skills: ["Right Hand Batsman", "Chase Master", "Cover Drive"]
  },
  {
    id: 2,
    image: "https://i.pinimg.com/736x/c1/29/90/c12990e2aec60b3a8def1576462392ba.jpg",
    name: "Rajat Patidar",
    country: "India",
    flag: "🇮🇳",
    profession: "Batsman",
    skills: ["Middle Order Batsman", "Captain", "Spin Hitter"]
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/d4/64/09/d464093819978db4eaa3e1eae19fd32a.jpg",
    name: "Bhuvneshwar Kumar",
    country: "India",
    flag: "🇮🇳",
    profession: "Bowler",
    skills: ["Swing Bowling", "Death Overs", "Right Arm Medium Fast"]
  },
  {
    id: 4,
    image: "https://i.pinimg.com/736x/6e/80/4f/6e804fa59b72245aec0d1b307d991e87.jpg",
    name: "Josh Hazlewood",
    country: "Australia",
    flag: "🇦🇺",
    profession: "Bowler",
    skills: ["Fast Bowling", "Bounce", "Powerplay Specialist"]
  },
  {
    id: 5,
    image: "https://i.pinimg.com/736x/c1/80/70/c180700ebdffb1f5f328b3f49cd29aa5.jpg",
    name: "Phil Salt",
    country: "England",
    flag: "🏴",
    profession: "Wicket Keeper Batter",
    skills: ["Explosive Opener", "Power Hitting", "Wicket Keeping"]
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/39/8b/37/398b3702dd34ab5bb2ed31caca93a1f6.jpg",
    name: "Romario Sheperd",
    country: "WestIndies",
    flag: "🏴",
    profession: "All-Rounder",
    skills: ["Power Hitting", "Medum Pacer", "Finisher"]
  },
  {
    id: 7,
    image: "https://i.pinimg.com/736x/bf/48/59/bf485914fc5a0d280cb9abda34a93883.jpg",
    name: "Tim David",
    country: "Australia",
    flag: "🇦🇺",
    profession: "All-Rounder",
    skills: ["Finisher", "Power Hitting", "Medium Pace"]
  },
  {
    id: 8,
    image: "https://i.pinimg.com/736x/f8/0f/b7/f80fb7e608e04740073b30c5105c832d.jpg",
    name: "Krunal Pandya",
    country: "India",
    flag: "🇮🇳",
    profession: "All-Rounder",
    skills: ["Left Arm Spin", "Finisher", "Fielding"]
  },
  {
    id: 9,
    image: "https://i.pinimg.com/736x/0b/21/93/0b2193ee6f58ad19353539be3d614101.jpg",
    name: "Jitesh Sharma",
    country: "India",
    flag: "🇮🇳",
    profession: "Wicket Keeper Batter",
    skills: ["Finisher", "Power Hitting", "Wicket Keeping"]
  },
  {
    id: 10,
    image: "https://i.pinimg.com/1200x/68/c2/e3/68c2e3c0b0347d05b955af4946fa6777.jpg",
    name: "Rasik Dar Salam",
    country: "India",
    flag: "🇮🇳",
    profession: "Bowler",
    skills: ["Left Arm Fast", "Death Bowling", "Swing"]
  },
  {
    id: 11,
    image: "https://i.pinimg.com/736x/3a/1a/c4/3a1ac47dec00eede333b704522c4d879.jpg",
    name: "Suyash Sharma",
    country: "India",
    flag: "🇮🇳",
    profession: "Bowler",
    skills: ["Leg Spin", "Googly", "Middle Overs"]
  },
  {
    id: 12,
    image: "https://i.pinimg.com/736x/02/5f/73/025f73a4c66306f5452d9bad24181952.jpg",
    name: "Devdutt Padikkal",
    country: "India",
    flag: "🇮🇳",
    profession: "Batsman",
    skills: ["Left Hand Batsman", "Elegant Strokeplay", "Top Order"]
  },
  {
    id: 13,
    image: "https://i.pinimg.com/736x/70/5a/61/705a61fc5924f51361ba4942f77dc077.jpg",
    name: "Venkatesh Iyer",
    country: "India",
    flag: "🇮🇳",
    profession: "All-Rounder",
    skills: ["Left Hand Batsman", "Elegant Strokeplay", "Medium Pacer"]
  },

  {
    id: 14,
    image: "https://i.pinimg.com/736x/f0/6e/f5/f06ef51ec635da46ea70189fe4311490.jpg",
    name: "Jacob Duffy",
    country: "New Zealand",
    flag: "🇮🇳",
    profession: "Bowler",
    skills: ["Left Arm Fast", "Death Bowling", "Swing"]
  }
,
{
    id: 15,
    image: "https://i.pinimg.com/1200x/cb/e5/00/cbe5002c7a38cc685e5573f73f13778c.jpg",
    name: "Jacob Bethell",
    country: "England",
    flag: "🏴",
    profession: " All-Rounder",
    skills: ["Explosive Opener", "Power Hitting", "Spinner"]
  },
  {
    id: 16,
    image: "https://i.pinimg.com/736x/8c/78/6b/8c786bddefff25c7abc8a77c82dd050a.jpg",
    name: "Swapnil Singh",
    country: "India",
    flag: "🏴",
    profession: " All-Rounder",
    skills: ["Batter", "Power Hitting", "Spinner"]
  },
  {
    id: 17,
    image: "https://i.pinimg.com/1200x/b3/8e/36/b38e365edca9f9a215c66ab61a81a1c5.jpg",
    name: "Ab De villiers",
    country: "South Africa    ",
    flag: "🏴",
    profession: " All-Rounder",
    skills: ["Batter", "Power Hitting", "Spinner","WK"]
  }

];



  return (
    <div className='Parent' >
{players.map((elem)=>(



 <Card
 key={elem.id}
 img={elem.image}
 name={elem.name}
 country={elem.country}
 flag={elem.flag}
 prof={elem.profession}
 skill={elem.skills}

 />

))}

     
    </div>
  )
}

export default App
