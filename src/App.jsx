import Card from "./components/Card";

export default function App() {

  const jobPosts = [
    {
      logo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
      companyName: "Amazon",
      postDate: "1 day ago",
      position: "Software Developer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVWzGxiYGlEM-IzG4PWRrn875F0LOcXLulhQ&s",
      companyName: "Flipkart",
      postDate: "2 days ago",
      position: "Frontend Developer"
    },
    {
      logo: "https://img.freepik.com/premium-vector/tcs-logo-abstract-typography-simple-modern-minimal-vector-design_1237311-9516.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "TCS",
      postDate: "1 week ago",
      position: "Java Developer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQMhYuMbA0YMCa1hNHoCZRPjswt6-6AXCb2A&s",
      companyName: "Infosys",
      postDate: "3 days ago",
      position: "Full Stack Developer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL2a418p8twUZDZKHOggy9fkZSrnxyUZw6Bg&s",
      companyName: "Wipro",
      postDate: "5 days ago",
      position: "Backend Developer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiEndPkpxU-FDOQK0acJ6iuFECTI914xOelQ&s",
      companyName: "Google",
      postDate: "1 day ago",
      position: "Web Developer"
    },
    {
      logo: "https://s3-alpha.figma.com/hub/file/2747494711/31b6ad5c-b404-4086-a685-89b1d5294f1c-cover.png",
      companyName: "Microsoft",
      postDate: "2 weeks ago",
      position: "Software Engineer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0ercDncGsEV9NkGdp78EyagH6U3ZFKiLyfQ&s",
      companyName: "Accenture",
      postDate: "4 days ago",
      position: "React Developer"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzTmVc7unwsynm3Ofz31vehWOoGK4FMpkPtw&s",
      companyName: "Adobe",
      postDate: "6 days ago",
      position: "UI Developer"
    },
    {
      logo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      postDate: "1 week ago",
      position: "Full Stack Engineer"
    }
  ];

  return (
    <div className="flex flex-wrap gap-4 p-10">
      {
        jobPosts.map(function (d) {
          return <Card logo={d.logo} companyName={d.companyName} postDate={d.postDate} position={d.position}  />
        })
      }
    </div>
  )
}