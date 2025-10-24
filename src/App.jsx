import { useState } from "react";
import { EmojiList } from "./emoji/emojiList";

const App = ()=>{

  const emojiData = EmojiList[0];
  const emojis = Object.entries(emojiData);

  const [search, setSearch] = useState(emojis);

  const searchEmoji = (e)=>{
    const input = e.target.value.toLowerCase().trim()
    const filteredEmoji = emojis.filter(([emoji, details])=>{
      return(
        details.name.toLocaleLowerCase().includes(input) ||
        details.group.toLocaleLowerCase().includes(input)
      )
    })

    setSearch(filteredEmoji)
  }

  return(
    <div className="bg-gray-200 min-h-screen py-12 w-full overflow-x-hidden">
      <div className="lg:w-10/12 w-[97%] mx-auto bg-white p-6 rounded-lg space-y-6">
        <h1 className="font-bold text-3xl text-center">Emoji Finder</h1>
        <input onChange={searchEmoji} type="text" placeholder="Search for emoji here..." className="text-xl py-3 px-3 rounded-xl w-full border-3 border-gray-200 focus:outline-0" />

        <div className="grid lg:grid-cols-4 grid-cols-2 lg:gap-10 gap-6 py-12">
          {
            search.map(([emoji, details], index)=>(
              <div key={index} className="flex flex-col gap-3 items-center justify-center p-5 shadow-lg rounded-xl cursor-pointer hover:scale-105 transition-transform duration-300 bg-gray-100">
                <span className="text-6xl">
                  {emoji}
                </span>
                <p className="text-lg text-center">{details.name}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}


export default App;