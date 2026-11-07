import { useAppDispatch } from '@/redux/hooks/hooks'
import { addProductOption } from '@/redux/products/products.reducer'

const AddOption = () => {
  const dispatch = useAppDispatch()
  const handleCreate = () => {
    dispatch(
      addProductOption({
        optionId: Date.now().toString()
      })
    )
  }

  return (
    <div className=" w-full flex flex-col  ">
      <div className="">
        <button
          className="product__options__btn w-full flex items-center justify-center"
          onClick={handleCreate}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 mr-2 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Add attribute
        </button>
      </div>
    </div>
  )
}

export default AddOption
