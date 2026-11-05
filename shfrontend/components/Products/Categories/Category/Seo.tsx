import FormSeo from '@/components/Common/FormSeo'
import { updateCategoryField } from '@/redux/categories/categories.reducer'
import { useAppSelector } from '@/redux/hooks/hooks'

const Seo = () => {
  const { metaDescription, pageTitle } = useAppSelector(
    (state) => state.categories.category
  )
  return (
    <div className="edit__category__seo cm-border">
      <FormSeo
        metaDescription={metaDescription as string}
        pageTitle={pageTitle as string}
        action={updateCategoryField}
      />
    </div>
  )
}

export default Seo
