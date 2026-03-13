import { useState } from "react"
import AccodionItem from "./AccordionItem"

export default function AccordionList({ list }) {

  const [open, setOpen] = useState(null)

  function toggleAccordion(id) {

    if (open == id) {
      setOpen(null)
    } else {
      setOpen(id)
    }

  }

  return (
    <>
      <h1>Accordion Component</h1>

      <div className="accordion-list">

        {
          list.map(item => (
            
              <AccodionItem item={item} key={item.id} open={open} handleAccordionToggle={() => toggleAccordion(item.id)} />


          ))
        }
      </div>


    </>

  )

}




{/* <div className="accordion-item" key={item.id}>
                <h2 onClick={() => toggleAccordion(item.id)}>{item.title}</h2>
                {
                  open == item.id &&
                  <div>
                    {item.text}
                  </div>
                }
              </div> */}