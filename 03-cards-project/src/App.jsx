import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './Components/Card'



const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    salary: "$48/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Microsoft",
    datePosted: "5 days ago",
    post: "Backend Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salary: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salary: "$72/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Amazon",
    datePosted: "3 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    salary: "$42/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    salary: "$68/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Netflix",
    datePosted: "4 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salary: "$80/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "NVIDIA",
    datePosted: "10 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salary: "$90/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    salary: "$50/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company : "Intel",
    datePosted: "3 weeks ago",
    post: "Embedded Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    salary: "$47/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Salesforce",
    datePosted: "5 weeks ago",
    post: "Platform Engineer",
    tag1: "Hybrid",
    tag2: "Senior Level",
    salary: "$66/hr",
    location: "Mumbai, India"
  }
];

  return (
    <div className ='parent' >
      {jobOpenings.map(function(elem){
        return <Card company = {elem.company} datePosted = {elem.datePosted} post ={elem.post} tag1 = {elem.tag1} tag2= {elem.tag2} salary = {elem.salary} brandLogo = {elem.brandLogo}/>
      })}
       
    </div>
  )
}

export default App
