import "./slider.css";

const images = [
  "https://picsum.photos/id/1/70/70",
  "https://picsum.photos/id/2/70/70",
  "https://picsum.photos/id/3/70/70",
  "https://picsum.photos/id/4/70/70",
  "https://picsum.photos/id/5/70/70",
  "https://picsum.photos/id/6/70/70",
  "https://picsum.photos/id/7/70/70",
  "https://picsum.photos/id/8/70/70",
  "https://picsum.photos/id/9/70/70",
  "https://picsum.photos/id/10/70/70"
];

const Slider = () => {
  const loopImages = [...images, ...images, ...images]; // triple for seamless loop

  return (
    <div className="slider-wrapper">
      <div className="slider">
        <div className="slide-track">
          {loopImages.map((img, i) => (
            <div className="slide-card" key={i}>
              <img src={img} alt="slide" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export default Slider;
