export default function AccodionItem({item, open, handleAccordionToggle}){


  return (
    <div className="accordion-item">
      <h2 onClick={handleAccordionToggle}>{item.title}</h2>
      {
        open == item.id &&
        <div>
          {item.text}
        </div>
      }
    </div>
  )
}