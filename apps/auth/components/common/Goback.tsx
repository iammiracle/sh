import Router from 'next/router'

const Goback = () => {
  return (
    <div className="cm__goback">
      <button onClick={() => Router.back()}>
        <span aria-hidden="true">&larr;</span>
        <span className="font-xs ml-5">Back</span>
      </button>
    </div>
  )
}

export default Goback
