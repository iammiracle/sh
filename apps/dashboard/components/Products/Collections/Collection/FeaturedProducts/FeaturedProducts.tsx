import TableRender from '@/components/Common/Tables/TableRender'
import Table from 'antd/lib/table' //  { ColumnsType }
import React, { useEffect, useState } from 'react'

export interface ProductProps {
  key: React.Key
  uuid: string
  title: string
  status: 'unsaved' | 'saved' | 'new'
  collectionProductUuid: string
}
interface FeaturedProductsProps {
  products: Partial<ProductProps>[]
  selectedProducts: React.Key[]
  handleSelect: (selectedRowKey: ProductProps) => void
  handleSelectAll: (selectedRowKeys: React.Key[]) => void
  handleSave: () => void
  handleCancel: () => void
}

const FeaturedProducts = ({
  products,
  selectedProducts,
  handleCancel,
  handleSave,
  handleSelect
}: FeaturedProductsProps) => {
  const [dataSource, setDataSource] = useState<any[]>([])

  useEffect(() => {
    setDataSource(products || [])
  }, [products])
  return (
    <div className="">
      {/* <div className="collections__featured__modal__form">
        <label htmlFor="collection">Products</label>
        <Select
          maxTagCount={2}
          disabled={loading}
          mode="multiple"
          style={{ width: '100%' }}
          placeholder="Select collections "
          onSelect={handleSelect}
          value={values}
          onDeselect={handleDeSelect}
          options={options}
          className="product__edit__organization__collection"
        />
      </div> */}

      <div className="flex flex-col  collections__featured__modal__form__table">
        <div className="bg-white">
          <TableRender
            showFilters={false}
            title="Products in this collection"
            render={() => {
              // const columns: ColumnsType<ProductProps[]> = [
              //   {
              //     title: 'Name',
              //     dataIndex: 'title',
              //     width: 50,
              //     render: (title: string, record: any) => {
              //       return (
              //         <span className="">
              //           <div>
              //             <button
              //               type="button"
              //               className="w-full flex justify-start font-base text-primary-blue_dark_1"
              //               style={{
              //                 fontWeight: 500
              //               }}
              //               onClick={() =>
              //                 Router.push(
              //                   '/product/edit?uuid=' +
              //                     encodeURIComponent(record.uuid)
              //                 )
              //               }
              //             >
              //               {title}
              //             </button>
              //           </div>
              //         </span>
              //       )
              //     }
              //   }
              // ]

              return (
                <Table
                  rowSelection={{
                    onSelect: handleSelect,

                    selectedRowKeys: selectedProducts
                  }}
                  className="cm__table__hover "
                  // columns={columns}
                  rowKey="key"
                  dataSource={dataSource}
                  pagination={{
                    total: Math.floor(dataSource.length * 4),
                    showSizeChanger: false,
                    pageSize: 8,
                    position: ['bottomLeft'],
                    className: 'cm__table__pagination pl-2 py-5 pt-1',
                    itemRender: (
                      _: any,
                      type: string,
                      originalElement: any
                    ) => {
                      if (type === 'prev') {
                        return (
                          <button className=" cm__table__pagination__prev">
                            Prev
                          </button>
                        )
                      }
                      if (type === 'next') {
                        return (
                          <button className="cm__table__pagination__next">
                            Next
                          </button>
                        )
                      }
                      return originalElement
                    }
                  }}
                />
              )
            }}
          />
        </div>
      </div>
      <div className="hidden collections__featured__modal__form flex w-full gap-3 ">
        <button onClick={handleSave}>save</button>
        <button onClick={handleCancel}>cancel</button>
      </div>
    </div>
  )
}

export default FeaturedProducts
