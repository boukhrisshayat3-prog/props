


function News(props: {title: string, body: string, category: string}) {


  return (
    <div className='bg-white rounded-lg shadow-md p-6 text-purple-800 flex flex-col gap-10 h-full border-2 border-purple-500 items-start text-startt'>
      <h2 className='text-xl font-bold mb-3 text-purple-800'>{props.title}</h2>
      <p className='text-gray-700 text-sm mb-4 flex-grow text-start'>{props.body}</p>
      <span className='text-white text-xs p-2 bg-purple-500 rounded-md '>{props.category}</span>
    </div>
  )
}

export default News

