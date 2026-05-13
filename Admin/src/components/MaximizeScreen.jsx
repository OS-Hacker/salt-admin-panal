import { useEffect } from "react";

const MaximizeScreen = () => {
  useEffect(() => {
    const elem = document.querySelector(".maximize-icon");
    if (elem) elem.setAttribute("data-toggle", "fullscreen");

    return () => {
      if (elem) elem.removeAttribute("data-toggle");
    };
  }, []);

  /**
   * toggle full screen mode
   */
  const toggleFullScreen = () => {
    const doc = window.document;

    doc.body.classList.add("fullscreen-enable");

    if (
      !doc.fullscreenElement &&
      !doc.mozFullScreenElement &&
      !doc.webkitFullscreenElement
    ) {
      if (doc.documentElement.requestFullscreen) {
        doc.documentElement.requestFullscreen();
      } else if (doc.documentElement.mozRequestFullScreen) {
        doc.documentElement.mozRequestFullScreen();
      } else if (doc.documentElement.webkitRequestFullscreen) {
        doc.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (doc.cancelFullScreen) {
        doc.cancelFullScreen();
      } else if (doc.mozCancelFullScreen) {
        doc.mozCancelFullScreen();
      } else if (doc.webkitCancelFullScreen) {
        doc.webkitCancelFullScreen();
      }
    }

    const exitHandler = () => {
      if (
        !doc.webkitIsFullScreen &&
        !doc.mozFullScreen &&
        !doc.msFullscreenElement
      ) {
        doc.body.classList.remove("fullscreen-enable");
      }
    };

    doc.addEventListener("fullscreenchange", exitHandler);
    doc.addEventListener("webkitfullscreenchange", exitHandler);
    doc.addEventListener("mozfullscreenchange", exitHandler);
  };

  return (
    <div className="md:flex hidden">
      <button
        data-toggle="fullscreen"
        type="button"
        className="nav-link p-2"
        onClick={toggleFullScreen}
      >
        <span className="sr-only">Fullscreen Mode</span>
        <span className="flex items-center justify-center h-6 w-6">
          <i className="mgc_fullscreen_line text-2xl"></i>
        </span>
      </button>
    </div>
  );
};

export default MaximizeScreen;
