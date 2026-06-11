import { ArrowLeftIcon, EllipsisVerticalIcon } from "lucide-react";

import raphCoverPhoto from "./assets/images/raph-cover-photo.jpg";
import "./App.css";

function App() {
  return (
    <header className="h-78 w-full">
      <div
        className="w-full relative bg-cover bg-center h-full max-h-30.75 md:max-h-78"
        style={{ backgroundImage: `url(${raphCoverPhoto})` }}
      >
        <ArrowLeftIcon className="w-6 h-6 text-white/80 absolute top-4 left-4 z-10 hover:text-white mb-4 cursor-pointer md:hidden" />
        {/* <img
          src={raphCoverPhoto}
          alt="Raph Cover Photo"
          className="w-full h-full max-h-78 object-cover object-center mb-4"
        /> */}
        <EllipsisVerticalIcon className="w-6 h-6 text-white/80 absolute top-4 right-4 z-10 hover:text-white cursor-pointer md:hidden" />
      </div>
    </header>
  );
}

export default App;
// xs:h-50.25 md:h-61.5 xl:h-78
