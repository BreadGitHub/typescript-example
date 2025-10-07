import React, { createElement as e } from 'react'


function App() {
 

  return (
    e('div', {className: 'container'}, 
      [e('h1', {className: 'font-bold'}, ['Test Jsx'])]
    ) 
  )
}

export default App
