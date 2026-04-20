import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h4>Hello, My Name Is</h4>
        <h1>Devansh Arora</h1>
                <p>A passionate and dedicated full-stack developer focused on building real-world applications using modern web technologies and strong programming fundamentals.</p>

        <button className="btn">Contact Me</button>
      </div>

      <div className="hero-image">
        <Image src="/mypic.jpeg" alt="Devansh" width={350} height={500} />
      </div>
    </section>
  );
}