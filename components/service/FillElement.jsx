import {useEffect, useRef, useState} from "react";

export default function FillElement({children, parentRef}) {
  const [position, setPosition] = useState({
    position: "fixed",
    display: "none"
  })

  function updatePosition() {
    const {top, left, height, width} = parentRef.current.getBoundingClientRect()
    setPosition({
      position: "fixed",
      left: `${left}px`,
      top: `${top}px`,
      height: `${height}px`,
      width: `${width}px`,
      overflow: `auto`
    });
  }

  useEffect(() => {
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition);
    updatePosition();

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
    }
  }, [children, parentRef])

  return (
    <div style={position}>
      {children}
    </div>
  )
}