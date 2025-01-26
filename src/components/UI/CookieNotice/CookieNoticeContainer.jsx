import { useEffect, useState } from "react";
import DetailedCookieNotice from "./DetailedCookieNotice";
import ShortCookieNotice from "./ShortCookieNotice";
const CookieNoticeContainer = () => {
  const [isAccepted, setIsAccepted] = useState(true);
  const [showDetailed, setShowDetailed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 580);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");
    setIsAccepted(cookiesAccepted === "true");
  }, []);

  const handleAccept = () => {
    setIsAccepted(true);
    localStorage.setItem("cookiesAccepted", "true");
  };

  const handleShowMore = () => {
    setShowDetailed(true);
  };

  if (isAccepted) {
    return null;
  }
  if (isDesktop) {
    return <DetailedCookieNotice onAccept={handleAccept} />;
  }

  return showDetailed ? (
    <DetailedCookieNotice onAccept={handleAccept} />
  ) : (
    <ShortCookieNotice onAccept={handleAccept} onShowMore={handleShowMore} />
  );
};

export default CookieNoticeContainer;
