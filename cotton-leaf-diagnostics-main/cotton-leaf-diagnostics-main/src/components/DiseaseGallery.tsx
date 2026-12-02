import bacterialBlight from "@/assets/bacterial-blight.jpg";
import fusariumWilt from "@/assets/fusarium-wilt.jpg";
import curlVirus from "@/assets/curl-virus.jpg";
import alternariaSpot from "@/assets/alternaria-leaf-spot.jpg";

const diseases = [
  { name: "Bacterial Blight", image: bacterialBlight },
  { name: "Fusarium Wilt", image: fusariumWilt },
  { name: "Curl Virus", image: curlVirus },
  { name: "Alternaria Spot", image: alternariaSpot },
];

const DiseaseGallery = () => (
  <div>
    <h2 className="text-2xl font-display font-bold text-foreground mb-1 text-center">
      Common Cotton Diseases
    </h2>
    <p className="text-sm text-muted-foreground font-body text-center mb-5">
      Our AI can detect these and more
    </p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {diseases.map((d) => (
        <div key={d.name} className="group rounded-lg overflow-hidden border border-border hover:border-primary/30 transition-all hover:shadow-md">
          <div className="aspect-square overflow-hidden">
            <img
              src={d.image}
              alt={d.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-2 text-center">
            <span className="text-xs font-body font-semibold text-muted-foreground">{d.name}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default DiseaseGallery;
