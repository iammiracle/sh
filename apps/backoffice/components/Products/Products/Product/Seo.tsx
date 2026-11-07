import FormSeo from '@/components/Common/FormSeo'
import { useAppSelector } from '@/redux/hooks/hooks'
import { updateProductField } from '@/redux/products/products.reducer'

const Seo = () => {
  const { metaDescription, pageTitle } = useAppSelector(
    (state) => state.products.product
  )
  return (
    <div className="product__edit__seo cm-border">
      <FormSeo
        metaDescription={metaDescription as string}
        pageTitle={pageTitle as string}
        action={updateProductField}
      />
    </div>
  )
}

export default Seo
