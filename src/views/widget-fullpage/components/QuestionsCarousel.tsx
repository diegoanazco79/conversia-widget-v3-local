import { Carousel } from "react-responsive-carousel";

import Button from "../../../components/form/Button";

import ArrowIcon from "../../../assets/icons/ArrowIcon";
import { WidgetConfigProps } from "../../../interfaces/widget";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useIsDesktop } from "../../../hooks/useIsDesktop";

interface Props {
  config: WidgetConfigProps;
  handleSendMessage?: (message: string) => void;
}

const QuestionsCarousel = ({ config, handleSendMessage }: Props) => {
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";
  const topQuestions = config.top_questions || [];

  const containerStyles: React.CSSProperties = {
    width: isDesktop ? "80vw" : "65vw", // w-[65vw] sm:w-[80vw]
    margin: "8px", // m-2
    marginLeft: "16px", // mx-4
    marginRight: "16px", // mx-4
  };

  const titleStyles: React.CSSProperties = {
    color: "white", // text-white
    fontSize: isDesktop ? "16px" : "12px", // text-xs sm:text-base
    fontWeight: 600, // font-semibold
    paddingBottom: "12px", // pb-3
  };

  const arrowCommonStyles: React.CSSProperties = {
    position: "absolute", // absolute
    color: "white", // text-white
    bottom: isDesktop ? "15px" : "20px", // bottom-[20px] sm:bottom-[15px]
    zIndex: 10, // z-10
    borderRadius: "50%", // rounded-full
    width: "24px", // w-[24px]
    height: "24px", // h-[24px]
    cursor: "pointer", // cursor-pointer
    backgroundColor: primaryColor,
  };

  const arrowPrevStyles: React.CSSProperties = {
    ...arrowCommonStyles,
  };

  const arrowNextStyles: React.CSSProperties = {
    ...arrowCommonStyles,
    right: 0, // right-0
  };

  return (
    <div style={containerStyles}>
      <p style={titleStyles}>
        Esta{topQuestions.length > 1 ? "s" : ""} fueron la
        {topQuestions.length > 1 ? "s" : ""} pregunta
        {topQuestions.length > 1 ? "s" : ""} que más respondí esta semana
      </p>
      <Carousel
        centerMode
        showThumbs={false}
        showIndicators={false}
        showStatus={false}
        swipeable
        emulateTouch
        renderArrowNext={(onClickHandler, hasNext) =>
          hasNext && (
            <div style={arrowNextStyles} onClick={onClickHandler}>
              <ArrowIcon className="rotate-270" />
            </div>
          )
        }
        renderArrowPrev={(onClickHandler, hasPrev) =>
          hasPrev && (
            <div style={arrowPrevStyles} onClick={onClickHandler}>
              <ArrowIcon className="rotate-90" />
            </div>
          )
        }
      >
        {topQuestions.map((question, index) => (
          <Button
            key={index}
            label={question}
            config={config}
            onClick={() => handleSendMessage && handleSendMessage(question)}
          />
        ))}
      </Carousel>
    </div>
  );
};

export default QuestionsCarousel;
