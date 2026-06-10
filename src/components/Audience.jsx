import "../styles/Audience.css";

function Audience() {
  const data = [
    {
      title:"Students",
      image:"https://picsum.photos/300/350?1",
      desc:"Empowering future leaders."
    },
    {
      title:"Teachers",
      image:"https://picsum.photos/300/350?2",
      desc:"Leadership and growth mindset."
    },
    {
      title:"Corporate",
      image:"https://picsum.photos/300/350?3",
      desc:"High-performance teams."
    },
    {
      title:"Government",
      image:"https://picsum.photos/300/350?4",
      desc:"Transformational leadership."
    }
  ];

  return (
    <section className="audience">
      <div className="container">

        <h2 className="section-title">
          Inspiring Change Through Keynotes
        </h2>

        <div className="cards">

          {data.map((item,index)=>(
            <div className="card" key={index}>
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Audience;