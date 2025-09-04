import section from "../public/images/image-web-3-desktop.jpg";

function Section() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 mt-5 gap-4">
      {/* Sol Taraf */}
      <div className="flex flex-col gap-6">
        {/* Resim */}
        <div>
          <img
            className="w-full h-auto object-cover"
            src={section}
            alt="Web 3.0"
          />
        </div>

        {/* Başlık + Yazı */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              The Bright Future of Web 3.0?
            </h1>
          </div>
          <div>
            <div className="flex flex-col justify-between items-start gap-4">
              <p className="text-gray-700">
                We dive into the next evolution of the web that claims to put
                the power of the platforms back into the hands of the people.
                But is it really fulfilling its promise?
              </p>
              <button className="px-6 py-3 bg-red-500 text-white hover:bg-black rounded-md transition-colors">
                READ MORE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sağ Taraf */}
      <div className="p-4 bg-black w-full">
        <h1 className="text-2xl md:text-3xl text-yellow-600 p-2">New</h1>

        <div className="my-4 border-b p-2">
          <h2 className="text-white text-xl md:text-2xl">
            Hydrogen VS Electric Cars
          </h2>
          <p className="text-gray-500 my-2">
            Will hydrogen-fueled cars ever catch up to EVs?
          </p>
        </div>

        <div className="my-4 border-b p-2">
          <h2 className="text-white text-xl md:text-2xl">
            The Downsides of AI Artistry
          </h2>
          <p className="text-gray-500 my-2">
            What are the possible adverse effects of on-demand AI image
            generation?
          </p>
        </div>

        <div className="my-4 p-2">
          <h2 className="text-white text-xl md:text-2xl">
            Is VC Funding Drying Up?
          </h2>
          <p className="text-gray-500 my-2">
            Private funding by VC firms is down 50% YOY. We take a look at what
            that means.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Section;
