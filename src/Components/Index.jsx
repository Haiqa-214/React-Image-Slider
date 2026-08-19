import React from "react";
import { useState, useEffect } from "react";
import {
  BsArrowLeftCircleFill,
  BsArrowRightCircleFill,
} from "react-icons/bs";

function Index({ url, page = 1, limit = 10 }) {
  const [image, setImage] = useState([]);
  const [slider, setSlider] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function GetImages() {
    try {
      setLoading(true);

      let response = await fetch(`${url} page=${page}&limit=${limit}`);
      let data = await response.json();
      console.log(data);

      if (data) {
        setImage(data);
        setLoading(false);
      }
    } catch (e) {
      setMessage(e.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (url !== "") GetImages();
  }, [url]);

  if (loading) {
    return (
      <p className="flex h-screen items-center justify-center text-xl font-semibold">
        Please Wait! Loading...
      </p>
    );
  }

  if (message) {
    return (
      <p className="flex h-screen items-center justify-center text-xl font-semibold text-red-500">
        Error: {message}
      </p>
    );
  }

  // Previous Arrow
  function handlePrevious() {
    setSlider((prev) => {
      if (prev === 0) {
        return image.length - 1;
      }

      return prev - 1;
    });
  }

  // Next Arrow
  function handleNext() {
    setSlider((prev) => {
      if (prev === image.length - 1) {
        return 0;
      }

      return prev + 1;
    });
  }

  return (
    <>
      <div className="relative flex min-h-screen w-full items-center justify-center bg-gray-900">
        
        {/* Left Arrow */}
        <BsArrowLeftCircleFill
          onClick={handlePrevious}
          className="absolute left-5 z-10 cursor-pointer text-4xl text-white hover:text-gray-300"
        />

        {/* Images */}
        <div className="h-[500px] w-[800px] overflow-hidden rounded-xl">
          {image && image.length ? (
            <img
              key={image[slider].id}
              className="h-full w-full object-cover"
              alt={image[slider].download_url}
              src={image[slider].download_url}
            />
          ) : null}
        </div>

        {/* Right Arrow */}
        <BsArrowRightCircleFill
          onClick={handleNext}
          className="absolute right-5 z-10 cursor-pointer text-4xl text-white hover:text-gray-300"
        />

        {/* Circle Indicators */}
        <span className="absolute bottom-8 flex gap-2">
          {image && image.length
            ? image.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSlider(index)}
                  className={`h-3 w-3 rounded-full ${
                    slider === index ? "bg-white" : "bg-gray-500"
                  }`}
                ></button>
              ))
            : null}
        </span>
      </div>
    </>
  );
}

export default Index;