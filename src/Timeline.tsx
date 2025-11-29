import type { ReactElement } from "react";
import { Check } from 'lucide-react'

export const Timeline = (): ReactElement => {

  const items = [
    {
      date: "October 2025",
      title: "Game",
      subtitle: "Call of Duty",
      color: "green",
      hoverInfo: "This is a game"
    },
    {
      date: "November 2025",
      title: "Game",
      subtitle: "Borderlands",
      color: "red",
      hoverInfo: "This is a game"
    },
    {
      date: "December 2025",
      title: "Game",
      subtitle: "Battlefield",
      color: "blue",
      hoverInfo: "This is a game"
    },
    {
      date: "December 2025",
      title: "Game",
      subtitle: "Battlefield",
      color: "blue",
      hoverInfo: "This is a game"
    }

  ];



  let rows = items.map((item) => {
    return (
      <>
        <div className="bg-blue-500 size-8 rounded-full grid ring-2 ring-inset ring-blue-700">
          <Check className="place-self-center" color="white" size="16" />
        </div>
        {items[items.length - 1] !== item ?
          <div className="bg-gray-300 grow h-2 self-center mx-2 rounded-xl" ></div>
          : ""}
      </>
    )
  });
  return (
    <div className="flex w-full justify-between mx-8">
      {rows}
    </div>
  )
}
