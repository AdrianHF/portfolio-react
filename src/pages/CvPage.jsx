import HomeButton from '../components/HomeButton';
import './CvPage.css';

export default function CvPage() {
  return (
    <div id="divContainer">
      <div id="CanvaFormat">
        <div id="titleCanva">
          <p>CANVA FORMAT</p>
        </div>
        <iframe
          title="Canva CV"
          width="100%"
          height="100%"
          src="/pdfs/Canva CV.pdf"
          className="pdf-canva"
        />
      </div>

      <div id="HarvardFormat">
        <div id="titleHarvard">
          <p>SIMPLE FORMAT</p>
        </div>
        <iframe
          title="Simple CV"
          width="100%"
          height="100%"
          src="/pdfs/Simple CV.pdf"
          className="pdf-harvard"
        />
      </div>

      <HomeButton />
    </div>
  );
}