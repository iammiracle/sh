import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  Date: any;
  DateTime: any;
  Decimal: any;
  GenericScalar: any;
  JSONString: any;
  Time: any;
  UUID: any;
  Upload: any;
};

export type AddressInput = {
  addressLine?: InputMaybe<Scalars['String']>;
  addressType?: InputMaybe<Scalars['String']>;
  city?: InputMaybe<Scalars['String']>;
  /** Must be country code */
  country?: InputMaybe<Scalars['String']>;
  countryArea?: InputMaybe<Scalars['String']>;
  customer?: InputMaybe<Scalars['UUID']>;
  /** e.g '+41524204242' */
  phone?: InputMaybe<Scalars['String']>;
  postalCode?: InputMaybe<Scalars['String']>;
  state?: InputMaybe<Scalars['String']>;
  streetAddress?: InputMaybe<Scalars['String']>;
};

export type AddressType = {
  __typename?: 'AddressType';
  addressLine?: Maybe<Scalars['String']>;
  addressType?: Maybe<Scalars['String']>;
  city: Scalars['String'];
  country?: Maybe<Country>;
  countryArea: Scalars['String'];
  customer?: Maybe<CustomerType>;
  id: Scalars['ID'];
  phone: Scalars['String'];
  postalCode: Scalars['String'];
  state?: Maybe<Scalars['String']>;
  streetAddress: Scalars['String'];
  user?: Maybe<UserType>;
  uuid: Scalars['UUID'];
};

export enum AreaUnitsEnum {
  /** Square centimeters */
  SqCm = 'SQ_CM',
  /** Square feet */
  SqFt = 'SQ_FT',
  /** Square inches */
  SqInch = 'SQ_INCH',
  /** Square kilometers */
  SqKm = 'SQ_KM',
  /** Square meters */
  SqM = 'SQ_M',
  /** Square yards */
  SqYd = 'SQ_YD'
}

export type AttributeInput = {
  name: Scalars['String'];
};

export type AttributeType = {
  __typename?: 'AttributeType';
  id: Scalars['ID'];
  name: Scalars['String'];
  values: Array<AttributeValueType>;
};

export type AttributeValueInput = {
  attribute?: InputMaybe<Scalars['ID']>;
  value: Scalars['String'];
};

export type AttributeValueType = {
  __typename?: 'AttributeValueType';
  attribute: AttributeType;
  id: Scalars['ID'];
  productattributelineSet: Array<ProductAttributeLineType>;
  productvariantSet: Array<ProductVariantType>;
  value: Scalars['String'];
};

export type CategoryInput = {
  description?: InputMaybe<Scalars['String']>;
  image?: InputMaybe<Scalars['Upload']>;
  imageAlt?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  /** This is required */
  name?: InputMaybe<Scalars['String']>;
  parent?: InputMaybe<Scalars['ID']>;
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  /** Seo description */
  seoDescription?: InputMaybe<Scalars['String']>;
  /** Seo title */
  seoTitle?: InputMaybe<Scalars['String']>;
};

/** Category type */
export type CategoryType = {
  __typename?: 'CategoryType';
  children: Array<CategoryType>;
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  image?: Maybe<Scalars['String']>;
  imageAlt: Scalars['String'];
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  metadata?: Maybe<Scalars['JSONString']>;
  name: Scalars['String'];
  parent?: Maybe<CategoryType>;
  privateMetadata?: Maybe<Scalars['JSONString']>;
  productSet: Array<ProductGraphqlType>;
  seoDescription?: Maybe<Scalars['String']>;
  seoTitle?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
  uuid: Scalars['UUID'];
};

/** Check phone number */
export type CheckPhoneNumber = {
  __typename?: 'CheckPhoneNumber';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CollectionInput = {
  backgroundImage?: InputMaybe<Scalars['Upload']>;
  backgroundImageAlt?: InputMaybe<Scalars['String']>;
  description?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  /** This is required */
  name: Scalars['String'];
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  products: Array<InputMaybe<Scalars['UUID']>>;
  /** Seo description */
  seoDescription?: InputMaybe<Scalars['String']>;
  /** Seo title */
  seoTitle?: InputMaybe<Scalars['String']>;
};

export type CollectionProductInput = {
  /** This is required */
  collection?: InputMaybe<Scalars['ID']>;
  /** This is required */
  product?: InputMaybe<Scalars['ID']>;
  products: Array<InputMaybe<Scalars['ID']>>;
  sortOrder?: InputMaybe<Scalars['Int']>;
};

/** Collection Product type */
export type CollectionProductType = {
  __typename?: 'CollectionProductType';
  collection: CollectionType;
  id: Scalars['ID'];
  product: ProductGraphqlType;
  sortOrder?: Maybe<Scalars['Int']>;
  uuid: Scalars['UUID'];
};

/** Collection type */
export type CollectionType = {
  __typename?: 'CollectionType';
  backgroundImage?: Maybe<Scalars['String']>;
  backgroundImageAlt: Scalars['String'];
  collectionproduct: Array<CollectionProductType>;
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  metadata?: Maybe<Scalars['JSONString']>;
  name: Scalars['String'];
  privateMetadata?: Maybe<Scalars['JSONString']>;
  products: Array<ProductGraphqlType>;
  seoDescription?: Maybe<Scalars['String']>;
  seoTitle?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
  uuid: Scalars['UUID'];
};

export type Country = {
  __typename?: 'Country';
  /** ISO 3166-1 three character country code */
  alpha3?: Maybe<Scalars['String']>;
  /** ISO 3166-1 two character country code */
  code?: Maybe<Scalars['String']>;
  /** International Olympic Committee country code */
  iocCode?: Maybe<Scalars['String']>;
  /** Country name */
  name?: Maybe<Scalars['String']>;
  /** ISO 3166-1 numeric country code */
  numeric?: Maybe<Scalars['Int']>;
};

export type CreateAddress = {
  __typename?: 'CreateAddress';
  address?: Maybe<AddressType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateAttribute = {
  __typename?: 'CreateAttribute';
  attribute?: Maybe<AttributeType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateAttributeValue = {
  __typename?: 'CreateAttributeValue';
  attributeValue?: Maybe<AttributeValueType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateCategory = {
  __typename?: 'CreateCategory';
  category?: Maybe<CategoryType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateCollection = {
  __typename?: 'CreateCollection';
  collection?: Maybe<CollectionType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateCollectionProduct = {
  __typename?: 'CreateCollectionProduct';
  collectionProduct?: Maybe<CollectionProductType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateCustomer = {
  __typename?: 'CreateCustomer';
  customer?: Maybe<CustomerType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type CreateOrder = {
  __typename?: 'CreateOrder';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  order?: Maybe<OrderType>;
};

export type CreateOrderLine = {
  __typename?: 'CreateOrderLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  orderLine?: Maybe<OrderLineType>;
};

export type CreatePayment = {
  __typename?: 'CreatePayment';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  payment?: Maybe<PaymentType>;
};

export type CreatePriceList = {
  __typename?: 'CreatePriceList';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  priceList?: Maybe<PriceListType>;
};

export type CreateProduct = {
  __typename?: 'CreateProduct';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  product?: Maybe<ProductGraphqlType>;
};

export type CreateProductAttributeLine = {
  __typename?: 'CreateProductAttributeLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productAttributeLine?: Maybe<ProductAttributeLineType>;
};

export type CreateProductMedia = {
  __typename?: 'CreateProductMedia';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productMedia?: Maybe<ProductMediaGraphql>;
};

export type CreateProductVariant = {
  __typename?: 'CreateProductVariant';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productVariant?: Maybe<ProductVariantType>;
};

export type CreateShipping = {
  __typename?: 'CreateShipping';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  shipping?: Maybe<ShippingType>;
};

export type CreateStore = {
  __typename?: 'CreateStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  store?: Maybe<StoreType>;
};

/** Create Site Info Input */
export type CreateStoreInput = {
  businessName?: InputMaybe<Scalars['String']>;
  city?: InputMaybe<Scalars['String']>;
  /** Must be country code */
  country?: InputMaybe<Scalars['String']>;
  postalZipCode?: InputMaybe<Scalars['String']>;
  state?: InputMaybe<Scalars['String']>;
  storeCurrency?: InputMaybe<Scalars['String']>;
  street?: InputMaybe<Scalars['String']>;
};

export type CreateUserInput = {
  clientMutationId?: InputMaybe<Scalars['String']>;
  dateFormat?: InputMaybe<Scalars['String']>;
  email: Scalars['String'];
  firstName?: InputMaybe<Scalars['String']>;
  language?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  nin?: InputMaybe<Scalars['String']>;
  notes?: InputMaybe<Scalars['String']>;
  password?: InputMaybe<Scalars['String']>;
  phoneNumber: Scalars['String'];
  timezone?: InputMaybe<Scalars['String']>;
};

/** Create user */
export type CreateUserPayload = {
  __typename?: 'CreateUserPayload';
  clientMutationId?: Maybe<Scalars['String']>;
  customer?: Maybe<Scalars['String']>;
  dateFormat?: Maybe<Scalars['String']>;
  email?: Maybe<Scalars['String']>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  firstName?: Maybe<Scalars['String']>;
  language?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  nin?: Maybe<Scalars['String']>;
  notes?: Maybe<Scalars['String']>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  phoneNumber?: Maybe<Scalars['String']>;
  timezone?: Maybe<Scalars['String']>;
  uuid?: Maybe<Scalars['String']>;
};

export type CustomErrorType = {
  __typename?: 'CustomErrorType';
  field: Scalars['String'];
  messages: Scalars['String'];
};

export type CustomJsonWebToken = {
  __typename?: 'CustomJSONWebToken';
  payload: Scalars['GenericScalar'];
  refreshExpiresIn: Scalars['Int'];
  refreshToken: Scalars['String'];
  token: Scalars['String'];
  user?: Maybe<UserType>;
};

export type CustomRefresh = {
  __typename?: 'CustomRefresh';
  payload: Scalars['GenericScalar'];
  refreshExpiresIn: Scalars['Int'];
  refreshToken: Scalars['String'];
  token: Scalars['String'];
};

export type CustomerAccountInput = {
  dateFormat?: InputMaybe<Scalars['String']>;
  email?: InputMaybe<Scalars['String']>;
  firstName?: InputMaybe<Scalars['String']>;
  language?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  nin?: InputMaybe<Scalars['String']>;
  notes?: InputMaybe<Scalars['String']>;
  phoneNumber?: InputMaybe<Scalars['String']>;
  timezone?: InputMaybe<Scalars['String']>;
};

export type CustomerInput = {
  email?: InputMaybe<Scalars['String']>;
  firstName?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  notes?: InputMaybe<Scalars['String']>;
  phoneNumber?: InputMaybe<Scalars['String']>;
};

export type CustomerType = {
  __typename?: 'CustomerType';
  addressSet: Array<AddressType>;
  createdAt: Scalars['DateTime'];
  customerPayments: Array<PaymentType>;
  email: Scalars['String'];
  firstName: Scalars['String'];
  id: Scalars['ID'];
  lastName: Scalars['String'];
  lastUnfulfilledOrder?: Maybe<OrderType>;
  notes?: Maybe<Scalars['String']>;
  orders: Array<OrderType>;
  phoneNumber?: Maybe<Scalars['String']>;
  user?: Maybe<UserType>;
  uuid: Scalars['UUID'];
};

/** Deactivate tenant */
export type DeactivateStore = {
  __typename?: 'DeactivateStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteAddress = {
  __typename?: 'DeleteAddress';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteAttribute = {
  __typename?: 'DeleteAttribute';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteAttributeValue = {
  __typename?: 'DeleteAttributeValue';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteCategory = {
  __typename?: 'DeleteCategory';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteCollection = {
  __typename?: 'DeleteCollection';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteCollectionProduct = {
  __typename?: 'DeleteCollectionProduct';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteCustomer = {
  __typename?: 'DeleteCustomer';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteCustomerAccount = {
  __typename?: 'DeleteCustomerAccount';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/** Delete my account */
export type DeleteMyAccount = {
  __typename?: 'DeleteMyAccount';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteOrder = {
  __typename?: 'DeleteOrder';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteOrderLine = {
  __typename?: 'DeleteOrderLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeletePayment = {
  __typename?: 'DeletePayment';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeletePriceList = {
  __typename?: 'DeletePriceList';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteProduct = {
  __typename?: 'DeleteProduct';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteProductAttributeLine = {
  __typename?: 'DeleteProductAttributeLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteProductMedia = {
  __typename?: 'DeleteProductMedia';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteProductVariant = {
  __typename?: 'DeleteProductVariant';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type DeleteShipping = {
  __typename?: 'DeleteShipping';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/** Delete tenant */
export type DeleteStore = {
  __typename?: 'DeleteStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export enum DistanceUnitsEnum {
  /** Centimeter */
  Cm = 'CM',
  /** Feet */
  Ft = 'FT',
  /** Inch */
  Inch = 'INCH',
  /** Kilometers */
  Km = 'KM',
  /** Meter */
  M = 'M',
  /** Yard */
  Yd = 'YD'
}

export type DomainType = {
  __typename?: 'DomainType';
  domain: Scalars['String'];
  id: Scalars['ID'];
  isPrimary: Scalars['Boolean'];
  tenant: TenantType;
  url?: Maybe<Scalars['String']>;
};

/** Email confirmation */
export type EmailConfirmation = {
  __typename?: 'EmailConfirmation';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/** Measurement input */
export type MeasurementInput = {
  unit: Scalars['String'];
  value: Scalars['Float'];
};

/** Measurement input */
export type MeasurementType = {
  __typename?: 'MeasurementType';
  measurement?: Maybe<Scalars['Float']>;
  unit?: Maybe<UnitsEnum>;
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Check phone number */
  checkPhoneNumber?: Maybe<CheckPhoneNumber>;
  /** create address */
  createAddress?: Maybe<CreateAddress>;
  createAttribute?: Maybe<CreateAttribute>;
  createAttributeValue?: Maybe<CreateAttributeValue>;
  createCategory?: Maybe<CreateCategory>;
  createCollection?: Maybe<CreateCollection>;
  createCollectionProduct?: Maybe<CreateCollectionProduct>;
  /** Create Customer */
  createCustomer?: Maybe<CreateCustomer>;
  createOrder?: Maybe<CreateOrder>;
  createOrderLine?: Maybe<CreateOrderLine>;
  createPayment?: Maybe<CreatePayment>;
  createPriceList?: Maybe<CreatePriceList>;
  createProduct?: Maybe<CreateProduct>;
  createProductAttributeLine?: Maybe<CreateProductAttributeLine>;
  createProductMedia?: Maybe<CreateProductMedia>;
  createProductVariant?: Maybe<CreateProductVariant>;
  createShipping?: Maybe<CreateShipping>;
  /** Create store */
  createStore?: Maybe<CreateStore>;
  /** Create user */
  createUser?: Maybe<CreateUserPayload>;
  /** Deactivate store */
  deactivateStore?: Maybe<DeactivateStore>;
  /** delete address */
  deleteAddress?: Maybe<DeleteAddress>;
  deleteAttribute?: Maybe<DeleteAttribute>;
  deleteAttributeValue?: Maybe<DeleteAttributeValue>;
  deleteCategory?: Maybe<DeleteCategory>;
  deleteCollection?: Maybe<DeleteCollection>;
  deleteCollectionProduct?: Maybe<DeleteCollectionProduct>;
  /** Delete Customer */
  deleteCustomer?: Maybe<DeleteCustomer>;
  /** Delete customer account */
  deleteCustomerAccount?: Maybe<DeleteCustomerAccount>;
  /** Delete my own account */
  deleteMyAccount?: Maybe<DeleteMyAccount>;
  deleteOrder?: Maybe<DeleteOrder>;
  deleteOrderLine?: Maybe<DeleteOrderLine>;
  deletePayment?: Maybe<DeletePayment>;
  deletePriceList?: Maybe<DeletePriceList>;
  deleteProduct?: Maybe<DeleteProduct>;
  deleteProductAttributeLine?: Maybe<DeleteProductAttributeLine>;
  deleteProductMedia?: Maybe<DeleteProductMedia>;
  deleteProductVariant?: Maybe<DeleteProductVariant>;
  deleteShipping?: Maybe<DeleteShipping>;
  /** Delete store */
  deleteStore?: Maybe<DeleteStore>;
  /** Confirm email */
  emailConfirmation?: Maybe<EmailConfirmation>;
  refreshToken?: Maybe<CustomRefresh>;
  /** Request reset password */
  requestResetPassword?: Maybe<RequestResetPassword>;
  /** Resend phone verification sms */
  resendPhoneVerification?: Maybe<ResendPhoneVerification>;
  /** Reset password */
  resetPassword?: Maybe<ResetPassword>;
  tokenAuth?: Maybe<CustomJsonWebToken>;
  /** update address */
  updateAddress?: Maybe<UpdateAddress>;
  updateAttribute?: Maybe<UpdateAttribute>;
  updateAttributeValue?: Maybe<UpdateAttributeValue>;
  updateCategory?: Maybe<UpdateCategory>;
  updateCollection?: Maybe<UpdateCollection>;
  updateCollectionProduct?: Maybe<UpdateCollectionProduct>;
  /** Update Customer */
  updateCustomer?: Maybe<UpdateCustomer>;
  /** Update customer account */
  updateCustomerAccount?: Maybe<UpdateCustomerAccount>;
  updateOrder?: Maybe<UpdateOrder>;
  updateOrderLine?: Maybe<UpdateOrderLine>;
  updatePayment?: Maybe<UpdatePayment>;
  updatePriceList?: Maybe<UpdatePriceList>;
  updateProduct?: Maybe<UpdateProduct>;
  updateProductAttributeLine?: Maybe<UpdateProductAttributeLine>;
  updateProductMedia?: Maybe<UpdateProductMedia>;
  updateProductVariant?: Maybe<UpdateProductVariant>;
  updateShipping?: Maybe<UpdateShipping>;
  /** Update store */
  updateStore?: Maybe<UpdateStore>;
  /** Update user */
  updateUser?: Maybe<UpdateUserPayload>;
  verifyToken?: Maybe<Verify>;
};


export type MutationCheckPhoneNumberArgs = {
  code: Scalars['String'];
};


export type MutationCreateAddressArgs = {
  input: AddressInput;
};


export type MutationCreateAttributeArgs = {
  input: AttributeInput;
};


export type MutationCreateAttributeValueArgs = {
  input: AttributeValueInput;
};


export type MutationCreateCategoryArgs = {
  input: CategoryInput;
};


export type MutationCreateCollectionArgs = {
  input: CollectionInput;
};


export type MutationCreateCollectionProductArgs = {
  input: CollectionProductInput;
};


export type MutationCreateCustomerArgs = {
  input: CustomerInput;
};


export type MutationCreateOrderArgs = {
  input: OrderInput;
};


export type MutationCreateOrderLineArgs = {
  input: OrderLineInput;
};


export type MutationCreatePaymentArgs = {
  input: PaymentInput;
};


export type MutationCreatePriceListArgs = {
  input: PriceListInput;
};


export type MutationCreateProductArgs = {
  input: ProductInput;
};


export type MutationCreateProductAttributeLineArgs = {
  input: ProductAttributeLineInput;
};


export type MutationCreateProductMediaArgs = {
  input: ProductMediaInput;
};


export type MutationCreateProductVariantArgs = {
  input: ProductVariantInput;
};


export type MutationCreateShippingArgs = {
  input: ShippingInput;
};


export type MutationCreateStoreArgs = {
  input?: InputMaybe<CreateStoreInput>;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationDeactivateStoreArgs = {
  storeId: Scalars['UUID'];
};


export type MutationDeleteAddressArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteAttributeArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteAttributeValueArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteCategoryArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteCollectionArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteCollectionProductArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteCustomerArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteCustomerAccountArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteOrderArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteOrderLineArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeletePaymentArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeletePriceListArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteProductArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteProductAttributeLineArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteProductMediaArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteProductVariantArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteShippingArgs = {
  uuid: Scalars['UUID'];
};


export type MutationDeleteStoreArgs = {
  storeId: Scalars['UUID'];
};


export type MutationEmailConfirmationArgs = {
  token: Scalars['String'];
  uid: Scalars['String'];
};


export type MutationRefreshTokenArgs = {
  refreshToken?: InputMaybe<Scalars['String']>;
};


export type MutationRequestResetPasswordArgs = {
  email: Scalars['String'];
};


export type MutationResetPasswordArgs = {
  password: Scalars['String'];
  token: Scalars['String'];
  uid: Scalars['String'];
};


export type MutationTokenAuthArgs = {
  email: Scalars['String'];
  password: Scalars['String'];
};


export type MutationUpdateAddressArgs = {
  input: AddressInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateAttributeArgs = {
  input: AttributeInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateAttributeValueArgs = {
  input: AttributeValueInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateCategoryArgs = {
  input: CategoryInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateCollectionArgs = {
  input: CollectionInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateCollectionProductArgs = {
  input: CollectionProductInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateCustomerArgs = {
  input: CustomerInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateCustomerAccountArgs = {
  input: CustomerAccountInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateOrderArgs = {
  input: OrderInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateOrderLineArgs = {
  input: OrderLineInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdatePaymentArgs = {
  input: PaymentInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdatePriceListArgs = {
  input: PriceListInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateProductArgs = {
  input: ProductInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateProductAttributeLineArgs = {
  input: ProductAttributeLineInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateProductMediaArgs = {
  input: ProductMediaInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateProductVariantArgs = {
  input: ProductVariantInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateShippingArgs = {
  input: ShippingInput;
  uuid: Scalars['UUID'];
};


export type MutationUpdateStoreArgs = {
  input: UpdateStoreInput;
  storeId: Scalars['UUID'];
};


export type MutationUpdateUserArgs = {
  input: UpdateUserInput;
};


export type MutationVerifyTokenArgs = {
  token?: InputMaybe<Scalars['String']>;
};

export type OptionType = {
  __typename?: 'OptionType';
  label?: Maybe<Scalars['String']>;
  value?: Maybe<Scalars['String']>;
};

/** Order input */
export type OrderInput = {
  /** Billing Address */
  billingAddress?: InputMaybe<Scalars['UUID']>;
  /** This is required */
  currency?: InputMaybe<Scalars['String']>;
  customer?: InputMaybe<Scalars['UUID']>;
  customerNote?: InputMaybe<Scalars['String']>;
  /** This is required */
  languageCode?: InputMaybe<Scalars['String']>;
  /** order_lines */
  orderLines: Array<InputMaybe<OrderLineInput>>;
  /** Shipping Address */
  shippingAddress?: InputMaybe<Scalars['UUID']>;
  status?: InputMaybe<Scalars['String']>;
  trackingId?: InputMaybe<Scalars['String']>;
  weight?: InputMaybe<MeasurementInput>;
};

/** An enumeration. */
export enum OrderLanguageCode {
  /** Afrikaans */
  Af = 'AF',
  /** Arabic */
  Ar = 'AR',
  /** Algerian Arabic */
  ArDz = 'AR_DZ',
  /** Asturian */
  Ast = 'AST',
  /** Azerbaijani */
  Az = 'AZ',
  /** Belarusian */
  Be = 'BE',
  /** Bulgarian */
  Bg = 'BG',
  /** Bengali */
  Bn = 'BN',
  /** Breton */
  Br = 'BR',
  /** Bosnian */
  Bs = 'BS',
  /** Catalan */
  Ca = 'CA',
  /** Czech */
  Cs = 'CS',
  /** Welsh */
  Cy = 'CY',
  /** Danish */
  Da = 'DA',
  /** German */
  De = 'DE',
  /** Lower Sorbian */
  Dsb = 'DSB',
  /** Greek */
  El = 'EL',
  /** English */
  En = 'EN',
  /** Australian English */
  EnAu = 'EN_AU',
  /** British English */
  EnGb = 'EN_GB',
  /** Esperanto */
  Eo = 'EO',
  /** Spanish */
  Es = 'ES',
  /** Argentinian Spanish */
  EsAr = 'ES_AR',
  /** Colombian Spanish */
  EsCo = 'ES_CO',
  /** Mexican Spanish */
  EsMx = 'ES_MX',
  /** Nicaraguan Spanish */
  EsNi = 'ES_NI',
  /** Venezuelan Spanish */
  EsVe = 'ES_VE',
  /** Estonian */
  Et = 'ET',
  /** Basque */
  Eu = 'EU',
  /** Persian */
  Fa = 'FA',
  /** Finnish */
  Fi = 'FI',
  /** French */
  Fr = 'FR',
  /** Frisian */
  Fy = 'FY',
  /** Irish */
  Ga = 'GA',
  /** Scottish Gaelic */
  Gd = 'GD',
  /** Galician */
  Gl = 'GL',
  /** Hebrew */
  He = 'HE',
  /** Hindi */
  Hi = 'HI',
  /** Croatian */
  Hr = 'HR',
  /** Upper Sorbian */
  Hsb = 'HSB',
  /** Hungarian */
  Hu = 'HU',
  /** Armenian */
  Hy = 'HY',
  /** Interlingua */
  Ia = 'IA',
  /** Indonesian */
  Id = 'ID',
  /** Igbo */
  Ig = 'IG',
  /** Ido */
  Io = 'IO',
  /** Icelandic */
  Is = 'IS',
  /** Italian */
  It = 'IT',
  /** Japanese */
  Ja = 'JA',
  /** Georgian */
  Ka = 'KA',
  /** Kabyle */
  Kab = 'KAB',
  /** Kazakh */
  Kk = 'KK',
  /** Khmer */
  Km = 'KM',
  /** Kannada */
  Kn = 'KN',
  /** Korean */
  Ko = 'KO',
  /** Kyrgyz */
  Ky = 'KY',
  /** Luxembourgish */
  Lb = 'LB',
  /** Lithuanian */
  Lt = 'LT',
  /** Latvian */
  Lv = 'LV',
  /** Macedonian */
  Mk = 'MK',
  /** Malayalam */
  Ml = 'ML',
  /** Mongolian */
  Mn = 'MN',
  /** Marathi */
  Mr = 'MR',
  /** Burmese */
  My = 'MY',
  /** Norwegian Bokmål */
  Nb = 'NB',
  /** Nepali */
  Ne = 'NE',
  /** Dutch */
  Nl = 'NL',
  /** Norwegian Nynorsk */
  Nn = 'NN',
  /** Ossetic */
  Os = 'OS',
  /** Punjabi */
  Pa = 'PA',
  /** Polish */
  Pl = 'PL',
  /** Portuguese */
  Pt = 'PT',
  /** Brazilian Portuguese */
  PtBr = 'PT_BR',
  /** Romanian */
  Ro = 'RO',
  /** Russian */
  Ru = 'RU',
  /** Slovak */
  Sk = 'SK',
  /** Slovenian */
  Sl = 'SL',
  /** Albanian */
  Sq = 'SQ',
  /** Serbian */
  Sr = 'SR',
  /** Serbian Latin */
  SrLatn = 'SR_LATN',
  /** Swedish */
  Sv = 'SV',
  /** Swahili */
  Sw = 'SW',
  /** Tamil */
  Ta = 'TA',
  /** Telugu */
  Te = 'TE',
  /** Tajik */
  Tg = 'TG',
  /** Thai */
  Th = 'TH',
  /** Turkmen */
  Tk = 'TK',
  /** Turkish */
  Tr = 'TR',
  /** Tatar */
  Tt = 'TT',
  /** Udmurt */
  Udm = 'UDM',
  /** Ukrainian */
  Uk = 'UK',
  /** Urdu */
  Ur = 'UR',
  /** Uzbek */
  Uz = 'UZ',
  /** Vietnamese */
  Vi = 'VI',
  /** Simplified Chinese */
  ZhHans = 'ZH_HANS',
  /** Traditional Chinese */
  ZhHant = 'ZH_HANT'
}

/** An enumeration. */
export enum OrderLineDiscountType {
  /** fixed */
  Fixed = 'FIXED',
  /** % */
  Percentage = 'PERCENTAGE'
}

export type OrderLineInput = {
  /** Currency */
  currency?: InputMaybe<Scalars['String']>;
  /** Customer id */
  customer?: InputMaybe<Scalars['String']>;
  /** This is required */
  order?: InputMaybe<Scalars['UUID']>;
  /** product id */
  product?: InputMaybe<Scalars['UUID']>;
  /** This is required */
  quantity?: InputMaybe<Scalars['Int']>;
  taxRate?: InputMaybe<Scalars['Decimal']>;
  /** This is required */
  unitPrice?: InputMaybe<Scalars['Decimal']>;
};

/** Order Line Type */
export type OrderLineType = {
  __typename?: 'OrderLineType';
  createdAt: Scalars['DateTime'];
  currency: Scalars['String'];
  discount: Scalars['Decimal'];
  discountType: OrderLineDiscountType;
  order: OrderType;
  priceSubtotal: Scalars['Decimal'];
  product?: Maybe<ProductGraphqlType>;
  quantity: Scalars['Int'];
  quantityDelivered: Scalars['Int'];
  quantityInvoiced: Scalars['Int'];
  taxRate: Scalars['Decimal'];
  unitPrice: Scalars['Decimal'];
  uuid: Scalars['UUID'];
};

/** An enumeration. */
export enum OrderStatus {
  /** Canceled */
  Canceled = 'CANCELED',
  /** Draft */
  Draft = 'DRAFT',
  /** Fulfilled */
  Fulfilled = 'FULFILLED',
  /** Partially fulfilled */
  PartiallyFulfilled = 'PARTIALLY_FULFILLED',
  /** Partially returned */
  PartiallyReturned = 'PARTIALLY_RETURNED',
  /** Returned */
  Returned = 'RETURNED',
  /** Unconfirmed */
  Unconfirmed = 'UNCONFIRMED',
  /** Unfulfilled */
  Unfulfilled = 'UNFULFILLED'
}

/** Order Type */
export type OrderType = {
  __typename?: 'OrderType';
  billingAddress?: Maybe<AddressType>;
  createdAt: Scalars['DateTime'];
  currency: Scalars['String'];
  customer?: Maybe<CustomerType>;
  customerNote: Scalars['String'];
  displayGrossPrices: Scalars['Boolean'];
  id: Scalars['ID'];
  languageCode?: Maybe<OrderLanguageCode>;
  lines: Array<OrderLineType>;
  number: Scalars['Int'];
  orderSet: Array<OrderType>;
  original?: Maybe<OrderType>;
  payments: Array<PaymentType>;
  shippingAddress?: Maybe<AddressType>;
  status: OrderStatus;
  totalPrice: Scalars['Decimal'];
  trackingId: Scalars['String'];
  updatedAt: Scalars['DateTime'];
  user?: Maybe<UserType>;
  userEmail: Scalars['String'];
  uuid: Scalars['UUID'];
  weight?: Maybe<MeasurementType>;
};

/** Payment input */
export type PaymentInput = {
  appFee?: InputMaybe<Scalars['Float']>;
  capturedAmount?: InputMaybe<Scalars['Decimal']>;
  chargedAmount?: InputMaybe<Scalars['Float']>;
  /** This is required */
  currency?: InputMaybe<Scalars['String']>;
  customer?: InputMaybe<Scalars['UUID']>;
  merchantFee?: InputMaybe<Scalars['Float']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  narration?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Scalars['UUID']>;
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  status?: InputMaybe<Scalars['String']>;
  total?: InputMaybe<Scalars['Decimal']>;
  txRef?: InputMaybe<Scalars['String']>;
};

/** An enumeration. */
export enum PaymentPaymentMethodType {
  /** Ach */
  Ach = 'ACH',
  /** Apple Pay */
  ApplePay = 'APPLE_PAY',
  /** Card */
  Card = 'CARD',
  /** Google Pay */
  GooglePay = 'GOOGLE_PAY',
  /** Mobile Money */
  MobileMoney = 'MOBILE_MONEY',
  /** M Pesa */
  MPesa = 'M_PESA',
  /** Uusd */
  Ussd = 'USSD'
}

/** An enumeration. */
export enum PaymentStatus {
  /** Failure */
  Failure = 'FAILURE',
  /** Pending */
  Pending = 'PENDING',
  /** Success */
  Success = 'SUCCESS'
}

/** Payment type */
export type PaymentType = {
  __typename?: 'PaymentType';
  appFee: Scalars['Decimal'];
  capturedAmount: Scalars['Decimal'];
  chargedAmount: Scalars['Decimal'];
  createdAt: Scalars['DateTime'];
  currency: Scalars['String'];
  customer?: Maybe<CustomerType>;
  extraData: Scalars['String'];
  id: Scalars['ID'];
  merchantFee: Scalars['Decimal'];
  metadata?: Maybe<Scalars['JSONString']>;
  modifiedAt: Scalars['DateTime'];
  narration?: Maybe<Scalars['String']>;
  order?: Maybe<OrderType>;
  paymentMethodType?: Maybe<PaymentPaymentMethodType>;
  privateMetadata?: Maybe<Scalars['JSONString']>;
  status: PaymentStatus;
  total: Scalars['Decimal'];
  txRef?: Maybe<Scalars['String']>;
  uuid: Scalars['UUID'];
};

export type PriceListInput = {
  /** This is required */
  currencyCode?: InputMaybe<Scalars['String']>;
  defaultCountry?: InputMaybe<Scalars['String']>;
  isActive?: InputMaybe<Scalars['Boolean']>;
  /** This is required */
  name?: InputMaybe<Scalars['String']>;
};

/** Price List type */
export type PriceListType = {
  __typename?: 'PriceListType';
  currencyCode: Scalars['String'];
  defaultCountry?: Maybe<Country>;
  id: Scalars['ID'];
  isActive: Scalars['Boolean'];
  name: Scalars['String'];
  slug: Scalars['String'];
  uuid: Scalars['UUID'];
};

export type ProductAttributeLineInput = {
  attributeValues?: InputMaybe<Array<Scalars['ID']>>;
  product?: InputMaybe<Scalars['ID']>;
};

export type ProductAttributeLineType = {
  __typename?: 'ProductAttributeLineType';
  attributeValues: Array<AttributeValueType>;
  id: Scalars['ID'];
  product: ProductGraphqlType;
  productvariantSet: Array<ProductVariantType>;
};

/** Product type */
export type ProductGraphqlType = {
  __typename?: 'ProductGraphqlType';
  category?: Maybe<CategoryType>;
  chargeTaxes: Scalars['Boolean'];
  collectionproduct: Array<CollectionProductType>;
  collections: Array<CollectionType>;
  createdAt: Scalars['DateTime'];
  currencyCode: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  image?: Maybe<Scalars['String']>;
  imageAlt: Scalars['String'];
  media: Array<ProductMediaGraphql>;
  metadata?: Maybe<Scalars['JSONString']>;
  name: Scalars['String'];
  orderLines: Array<OrderLineType>;
  price?: Maybe<Scalars['Float']>;
  privateMetadata?: Maybe<Scalars['JSONString']>;
  productattributeline?: Maybe<ProductAttributeLineType>;
  rating?: Maybe<Scalars['Float']>;
  searchDocument: Scalars['String'];
  seoDescription?: Maybe<Scalars['String']>;
  seoTitle?: Maybe<Scalars['String']>;
  sku?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
  stock: Scalars['Int'];
  tags: Array<TagType>;
  type: ProductType;
  unit?: Maybe<ProductUnit>;
  updatedAt: Scalars['DateTime'];
  uuid: Scalars['UUID'];
  variants: Array<ProductVariantType>;
};

export type ProductInput = {
  category?: InputMaybe<Scalars['ID']>;
  chargeTaxes?: InputMaybe<Scalars['Boolean']>;
  /** This is required */
  currencyCode?: InputMaybe<Scalars['String']>;
  description?: InputMaybe<Scalars['String']>;
  image?: InputMaybe<Scalars['Upload']>;
  imageAlt?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  /** This is required */
  name?: InputMaybe<Scalars['String']>;
  price?: InputMaybe<Scalars['Float']>;
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  productMedia?: InputMaybe<Array<InputMaybe<Scalars['Upload']>>>;
  rating?: InputMaybe<Scalars['Float']>;
  searchDocument?: InputMaybe<Scalars['String']>;
  /** Seo description */
  seoDescription?: InputMaybe<Scalars['String']>;
  /** Seo title */
  seoTitle?: InputMaybe<Scalars['String']>;
  sku?: InputMaybe<Scalars['String']>;
  stock?: InputMaybe<Scalars['Int']>;
  tags?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  /** This is required */
  type?: InputMaybe<Scalars['String']>;
  unit?: InputMaybe<Scalars['String']>;
};

/** Product Media type */
export type ProductMediaGraphql = {
  __typename?: 'ProductMediaGraphql';
  alt: Scalars['String'];
  id: Scalars['ID'];
  image?: Maybe<Scalars['String']>;
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  ppoi: Scalars['String'];
  product?: Maybe<ProductGraphqlType>;
  productVariant?: Maybe<ProductVariantType>;
  sortOrder?: Maybe<Scalars['Int']>;
  type: ProductMediaType;
  uuid: Scalars['UUID'];
};

export type ProductMediaInput = {
  alt?: InputMaybe<Scalars['String']>;
  image?: InputMaybe<Scalars['Upload']>;
  images?: InputMaybe<Array<InputMaybe<Scalars['Upload']>>>;
  product?: InputMaybe<Scalars['ID']>;
  productVariant?: InputMaybe<Scalars['ID']>;
  sortOrder?: InputMaybe<Scalars['Int']>;
  type?: InputMaybe<Scalars['String']>;
};

/** An enumeration. */
export enum ProductMediaType {
  /** An uploaded image or an URL to an image */
  Image = 'IMAGE',
  /** A URL to an external video */
  Video = 'VIDEO'
}

/** An enumeration. */
export enum ProductType {
  /** Consumable */
  Consumable = 'CONSUMABLE',
  /** Digital */
  Digital = 'DIGITAL',
  /** Service */
  Service = 'SERVICE',
  /** Storable */
  Storable = 'STORABLE'
}

/** An enumeration. */
export enum ProductUnit {
  /** Acre feet */
  AcreFt = 'ACRE_FT',
  /** Acre inch */
  AcreIn = 'ACRE_IN',
  /** Centimeter */
  Cm = 'CM',
  /** Cubic centimeter */
  CubicCentimeter = 'CUBIC_CENTIMETER',
  /** Cubic decimeter */
  CubicDecimeter = 'CUBIC_DECIMETER',
  /** Cubic foot */
  CubicFoot = 'CUBIC_FOOT',
  /** Cubic inch */
  CubicInch = 'CUBIC_INCH',
  /** Cubic meter */
  CubicMeter = 'CUBIC_METER',
  /** Cubic millimeter */
  CubicMillimeter = 'CUBIC_MILLIMETER',
  /** Cubic yard */
  CubicYard = 'CUBIC_YARD',
  /** Fluid ounce */
  FlOz = 'FL_OZ',
  /** Feet */
  Ft = 'FT',
  /** Gram */
  G = 'G',
  /** Inch */
  Inch = 'INCH',
  /** kg */
  Kg = 'KG',
  /** Kilometers */
  Km = 'KM',
  /** Pound */
  Lb = 'LB',
  /** Liter */
  Liter = 'LITER',
  /** Meter */
  M = 'M',
  /** Ounce */
  Oz = 'OZ',
  /** Pint */
  Pint = 'PINT',
  /** Quart */
  Qt = 'QT',
  /** Square centimeters */
  SqCm = 'SQ_CM',
  /** Square feet */
  SqFt = 'SQ_FT',
  /** Square inches */
  SqInch = 'SQ_INCH',
  /** Square kilometers */
  SqKm = 'SQ_KM',
  /** Square meters */
  SqM = 'SQ_M',
  /** Square yards */
  SqYd = 'SQ_YD',
  /** Tonne */
  Tonne = 'TONNE',
  /** Yard */
  Yd = 'YD'
}

export type ProductVariantInput = {
  attributeValues?: InputMaybe<Array<Scalars['ID']>>;
  extraPrice?: InputMaybe<Scalars['Float']>;
  product?: InputMaybe<Scalars['ID']>;
};

export type ProductVariantType = {
  __typename?: 'ProductVariantType';
  attributeLine?: Maybe<ProductAttributeLineType>;
  attributeValues: Array<AttributeValueType>;
  extraPrice: Scalars['Float'];
  id: Scalars['ID'];
  media: Array<ProductMediaGraphql>;
  product: ProductGraphqlType;
};

export type Query = {
  __typename?: 'Query';
  allAttributes?: Maybe<Array<AttributeType>>;
  allCategories?: Maybe<Array<CategoryType>>;
  allCollection?: Maybe<Array<CollectionType>>;
  allCollectionProduct?: Maybe<Array<CollectionProductType>>;
  allOrders?: Maybe<Array<OrderType>>;
  allPriceList?: Maybe<Array<PriceListType>>;
  allProductMedia?: Maybe<Array<ProductMediaGraphql>>;
  allProducts?: Maybe<Array<ProductGraphqlType>>;
  allShipping?: Maybe<Array<ShippingType>>;
  /** filter products by category or price */
  filterProducts?: Maybe<Array<Maybe<ProductGraphqlType>>>;
  /** get address by id */
  getAddress?: Maybe<AddressType>;
  /** Get category by id */
  getCategory?: Maybe<CategoryType>;
  /** Get collection by id */
  getCollection?: Maybe<CollectionType>;
  /** Get collection product by id */
  getCollectionProduct?: Maybe<CollectionProductType>;
  getCountries?: Maybe<Array<Maybe<Country>>>;
  /** Get customer by id or uuid */
  getCustomer?: Maybe<CustomerType>;
  /** Get customer by id or uuid */
  getCustomerAccount?: Maybe<UserType>;
  /** Get customer by email */
  getCustomerByEmail?: Maybe<CustomerType>;
  /** Get all users */
  getCustomers?: Maybe<Array<Maybe<CustomerType>>>;
  /** Get all users */
  getCustomersAccounts?: Maybe<Array<Maybe<UserType>>>;
  /** Get order by UUD */
  getGuestCustomerOrder?: Maybe<OrderType>;
  getLanguages?: Maybe<Array<Maybe<OptionType>>>;
  /** Get my addresses */
  getMyAddresses?: Maybe<Array<Maybe<AddressType>>>;
  /** Get order by id */
  getOrder?: Maybe<OrderType>;
  /** Get order line by id */
  getOrderLine?: Maybe<OrderLineType>;
  /** Get payment by id */
  getPayment?: Maybe<PaymentType>;
  /** Get price list by id */
  getPriceList?: Maybe<PriceListType>;
  /** Get product by id */
  getProduct?: Maybe<ProductGraphqlType>;
  /** Get product media by id */
  getProductMedia?: Maybe<ProductMediaGraphql>;
  getStoreInfo?: Maybe<StoreType>;
  getTimezones?: Maybe<Array<Maybe<OptionType>>>;
  /** Get all users */
  getUsers?: Maybe<Array<Maybe<UserType>>>;
  myOrderLines?: Maybe<Array<OrderLineType>>;
  myOrders?: Maybe<Array<OrderType>>;
  myPayments?: Maybe<Array<PaymentType>>;
  /** Get currently logged user information */
  myUserInfo?: Maybe<UserType>;
};


export type QueryFilterProductsArgs = {
  category?: InputMaybe<Scalars['UUID']>;
  price?: InputMaybe<Scalars['Float']>;
};


export type QueryGetAddressArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCategoryArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCollectionArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCollectionProductArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCustomerArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCustomerAccountArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetCustomerByEmailArgs = {
  email?: InputMaybe<Scalars['String']>;
};


export type QueryGetGuestCustomerOrderArgs = {
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetOrderArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetOrderLineArgs = {
  id?: InputMaybe<Scalars['UUID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetPaymentArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetPriceListArgs = {
  id: Scalars['ID'];
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetProductArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};


export type QueryGetProductMediaArgs = {
  id?: InputMaybe<Scalars['ID']>;
  uuid?: InputMaybe<Scalars['UUID']>;
};

export type RequestResetPassword = {
  __typename?: 'RequestResetPassword';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/** Resend phone verification */
export type ResendPhoneVerification = {
  __typename?: 'ResendPhoneVerification';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/** Reset password */
export type ResetPassword = {
  __typename?: 'ResetPassword';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type ShippingInput = {
  description?: InputMaybe<Scalars['String']>;
  estimatedDeliveryDaysFrom?: InputMaybe<Scalars['String']>;
  estimatedDeliveryDaysTo?: InputMaybe<Scalars['String']>;
  /** This is required */
  name?: InputMaybe<Scalars['String']>;
  price?: InputMaybe<Scalars['Float']>;
  shippingType?: InputMaybe<Scalars['String']>;
  showEstimatedDeliveryDays?: InputMaybe<Scalars['Boolean']>;
  visibleOnCheckout?: InputMaybe<Scalars['Boolean']>;
};

/** An enumeration. */
export enum ShippingShippingType {
  /** Flat Rate */
  FlatRate = 'FLAT_RATE',
  /** Pick Up */
  PickUp = 'PICK_UP',
  /** Shipping */
  Shipping = 'SHIPPING'
}

export type ShippingType = {
  __typename?: 'ShippingType';
  description?: Maybe<Scalars['String']>;
  estimatedDeliveryDaysFrom?: Maybe<Scalars['String']>;
  estimatedDeliveryDaysTo?: Maybe<Scalars['String']>;
  name: Scalars['String'];
  price?: Maybe<Scalars['Float']>;
  shippingRegion?: Maybe<Scalars['String']>;
  shippingType: ShippingShippingType;
  showEstimatedDeliveryDays: Scalars['Boolean'];
  uuid: Scalars['UUID'];
  visibleOnCheckout: Scalars['Boolean'];
};

export type StoreType = {
  __typename?: 'StoreType';
  accountHolder?: Maybe<Scalars['String']>;
  accountNumber?: Maybe<Scalars['String']>;
  address?: Maybe<Scalars['String']>;
  bank?: Maybe<Scalars['String']>;
  brandColor?: Maybe<Scalars['String']>;
  businessEmail?: Maybe<Scalars['String']>;
  businessName?: Maybe<Scalars['String']>;
  cacNumber?: Maybe<Scalars['String']>;
  city?: Maybe<Scalars['String']>;
  closingHour?: Maybe<Scalars['Time']>;
  country?: Maybe<Country>;
  dateFormat?: Maybe<Scalars['String']>;
  defaultWeightUnit?: Maybe<Scalars['String']>;
  facebookUrl?: Maybe<Scalars['String']>;
  homepageBanner?: Maybe<Scalars['String']>;
  homepageTexts?: Maybe<Array<Scalars['String']>>;
  id: Scalars['ID'];
  imagekitFaviconUrl: Scalars['String'];
  imagekitLogoUrl: Scalars['String'];
  instagramUrl?: Maybe<Scalars['String']>;
  linkedInUrl?: Maybe<Scalars['String']>;
  openingHour?: Maybe<Scalars['Time']>;
  phoneNumber?: Maybe<Scalars['String']>;
  postalZipCode?: Maybe<Scalars['String']>;
  state?: Maybe<Scalars['String']>;
  storeCurrency?: Maybe<Scalars['String']>;
  street?: Maybe<Scalars['String']>;
  tenant: TenantType;
  tiktokUrl?: Maybe<Scalars['String']>;
  timezone?: Maybe<Scalars['String']>;
  tinVat?: Maybe<Scalars['String']>;
  twitterUrl?: Maybe<Scalars['String']>;
  unitSystem?: Maybe<Scalars['String']>;
  user: UserType;
  uuid: Scalars['UUID'];
  whatsappUrl?: Maybe<Scalars['String']>;
  youtubeUrl?: Maybe<Scalars['String']>;
};

export type TagType = {
  __typename?: 'TagType';
  id: Scalars['ID'];
  productSet: Array<ProductGraphqlType>;
  tag: Scalars['String'];
  uuid: Scalars['UUID'];
};

export type TenantType = {
  __typename?: 'TenantType';
  businessName?: Maybe<Scalars['String']>;
  country?: Maybe<Country>;
  createdOn: Scalars['Date'];
  domains: Array<DomainType>;
  id: Scalars['ID'];
  isActive: Scalars['Boolean'];
  schemaName: Scalars['String'];
  storeSet: Array<StoreType>;
  timezone?: Maybe<Scalars['String']>;
  user?: Maybe<UserType>;
  uuid: Scalars['UUID'];
};

export enum UnitsEnum {
  /** Acre feet */
  AcreFt = 'ACRE_FT',
  /** Acre inch */
  AcreIn = 'ACRE_IN',
  /** Centimeter */
  Cm = 'CM',
  /** Cubic centimeter */
  CubicCentimeter = 'CUBIC_CENTIMETER',
  /** Cubic decimeter */
  CubicDecimeter = 'CUBIC_DECIMETER',
  /** Cubic foot */
  CubicFoot = 'CUBIC_FOOT',
  /** Cubic inch */
  CubicInch = 'CUBIC_INCH',
  /** Cubic meter */
  CubicMeter = 'CUBIC_METER',
  /** Cubic millimeter */
  CubicMillimeter = 'CUBIC_MILLIMETER',
  /** Cubic yard */
  CubicYard = 'CUBIC_YARD',
  /** Fluid ounce */
  FlOz = 'FL_OZ',
  /** Feet */
  Ft = 'FT',
  /** Gram */
  G = 'G',
  /** Inch */
  Inch = 'INCH',
  /** kg */
  Kg = 'KG',
  /** Kilometers */
  Km = 'KM',
  /** Pound */
  Lb = 'LB',
  /** Liter */
  Liter = 'LITER',
  /** Meter */
  M = 'M',
  /** Ounce */
  Oz = 'OZ',
  /** Pint */
  Pint = 'PINT',
  /** Quart */
  Qt = 'QT',
  /** Square centimeters */
  SqCm = 'SQ_CM',
  /** Square feet */
  SqFt = 'SQ_FT',
  /** Square inches */
  SqInch = 'SQ_INCH',
  /** Square kilometers */
  SqKm = 'SQ_KM',
  /** Square meters */
  SqM = 'SQ_M',
  /** Square yards */
  SqYd = 'SQ_YD',
  /** Tonne */
  Tonne = 'TONNE',
  /** Yard */
  Yd = 'YD'
}

export type UpdateAddress = {
  __typename?: 'UpdateAddress';
  address?: Maybe<AddressType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateAttribute = {
  __typename?: 'UpdateAttribute';
  attribute?: Maybe<AttributeType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateAttributeValue = {
  __typename?: 'UpdateAttributeValue';
  attributeValue?: Maybe<AttributeValueType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateCategory = {
  __typename?: 'UpdateCategory';
  category?: Maybe<CategoryType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateCollection = {
  __typename?: 'UpdateCollection';
  collection?: Maybe<CollectionType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateCollectionProduct = {
  __typename?: 'UpdateCollectionProduct';
  collectionProduct?: Maybe<CollectionProductType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateCustomer = {
  __typename?: 'UpdateCustomer';
  customer?: Maybe<CustomerType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateCustomerAccount = {
  __typename?: 'UpdateCustomerAccount';
  customer?: Maybe<UserType>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

export type UpdateOrder = {
  __typename?: 'UpdateOrder';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  order?: Maybe<OrderType>;
};

export type UpdateOrderLine = {
  __typename?: 'UpdateOrderLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  orderLine?: Maybe<OrderLineType>;
};

export type UpdatePayment = {
  __typename?: 'UpdatePayment';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  payment?: Maybe<PaymentType>;
};

export type UpdatePriceList = {
  __typename?: 'UpdatePriceList';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  priceList?: Maybe<PriceListType>;
};

export type UpdateProduct = {
  __typename?: 'UpdateProduct';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  product?: Maybe<ProductGraphqlType>;
};

export type UpdateProductAttributeLine = {
  __typename?: 'UpdateProductAttributeLine';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productAttributeLine?: Maybe<ProductAttributeLineType>;
};

export type UpdateProductMedia = {
  __typename?: 'UpdateProductMedia';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productMedia?: Maybe<ProductMediaGraphql>;
};

export type UpdateProductVariant = {
  __typename?: 'UpdateProductVariant';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productVariant?: Maybe<ProductVariantType>;
};

export type UpdateShipping = {
  __typename?: 'UpdateShipping';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  shipping?: Maybe<ShippingType>;
};

/** Update tenant */
export type UpdateStore = {
  __typename?: 'UpdateStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  store?: Maybe<StoreType>;
};

export type UpdateStoreInput = {
  accountHolder?: InputMaybe<Scalars['String']>;
  accountNumber?: InputMaybe<Scalars['String']>;
  bank?: InputMaybe<Scalars['String']>;
  brandColor?: InputMaybe<Scalars['String']>;
  businessName?: InputMaybe<Scalars['String']>;
  cacNumber?: InputMaybe<Scalars['String']>;
  city?: InputMaybe<Scalars['String']>;
  closingHour?: InputMaybe<Scalars['String']>;
  /** Must be country code */
  country?: InputMaybe<Scalars['String']>;
  dateFormat?: InputMaybe<Scalars['String']>;
  defaultWeightUnit?: InputMaybe<Scalars['String']>;
  facebookUrl?: InputMaybe<Scalars['String']>;
  favicon?: InputMaybe<Scalars['Upload']>;
  homepageBanner?: InputMaybe<Scalars['String']>;
  homepageTexts?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  imagekitFaviconUrl?: InputMaybe<Scalars['String']>;
  imagekitLogoUrl?: InputMaybe<Scalars['String']>;
  instagramUrl?: InputMaybe<Scalars['String']>;
  linkedInUrl?: InputMaybe<Scalars['String']>;
  logo?: InputMaybe<Scalars['Upload']>;
  openingHour?: InputMaybe<Scalars['String']>;
  phoneNumber?: InputMaybe<Scalars['String']>;
  postalZipCode?: InputMaybe<Scalars['String']>;
  province?: InputMaybe<Scalars['String']>;
  state?: InputMaybe<Scalars['String']>;
  storeCurrency?: InputMaybe<Scalars['String']>;
  street?: InputMaybe<Scalars['String']>;
  suiteApartment?: InputMaybe<Scalars['String']>;
  tiktokUrl?: InputMaybe<Scalars['String']>;
  timezone?: InputMaybe<Scalars['String']>;
  tinVat?: InputMaybe<Scalars['String']>;
  twitterUrl?: InputMaybe<Scalars['String']>;
  unitSystem?: InputMaybe<Scalars['String']>;
  whatsappUrl?: InputMaybe<Scalars['String']>;
  youtubeUrl?: InputMaybe<Scalars['String']>;
};

export type UpdateUserInput = {
  clientMutationId?: InputMaybe<Scalars['String']>;
  dateFormat?: InputMaybe<Scalars['String']>;
  email?: InputMaybe<Scalars['String']>;
  firstName?: InputMaybe<Scalars['String']>;
  language?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  nin?: InputMaybe<Scalars['String']>;
  notes?: InputMaybe<Scalars['String']>;
  password?: InputMaybe<Scalars['String']>;
  phoneNumber?: InputMaybe<Scalars['String']>;
  timezone?: InputMaybe<Scalars['String']>;
};

/** Update user */
export type UpdateUserPayload = {
  __typename?: 'UpdateUserPayload';
  clientMutationId?: Maybe<Scalars['String']>;
  dateFormat?: Maybe<Scalars['String']>;
  email?: Maybe<Scalars['String']>;
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  firstName?: Maybe<Scalars['String']>;
  language?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  nin?: Maybe<Scalars['String']>;
  notes?: Maybe<Scalars['String']>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  phoneNumber?: Maybe<Scalars['String']>;
  timezone?: Maybe<Scalars['String']>;
  uuid?: Maybe<Scalars['String']>;
};

/** User type */
export type UserType = {
  __typename?: 'UserType';
  addressSet: Array<AddressType>;
  customer?: Maybe<CustomerType>;
  dateFormat?: Maybe<Scalars['String']>;
  dateJoined: Scalars['DateTime'];
  email: Scalars['String'];
  emailVerified: Scalars['Boolean'];
  firstName: Scalars['String'];
  id: Scalars['ID'];
  language?: Maybe<Scalars['String']>;
  lastJwtIat?: Maybe<Scalars['DateTime']>;
  lastLogin?: Maybe<Scalars['DateTime']>;
  lastName: Scalars['String'];
  nin?: Maybe<Scalars['String']>;
  notes?: Maybe<Scalars['String']>;
  orders: Array<OrderType>;
  phoneNumber?: Maybe<Scalars['String']>;
  phoneVerified: Scalars['Boolean'];
  storeSet: Array<StoreType>;
  tenants: Array<TenantType>;
  timezone?: Maybe<Scalars['String']>;
  userType?: Maybe<Scalars['String']>;
  uuid: Scalars['UUID'];
};

export type Verify = {
  __typename?: 'Verify';
  payload: Scalars['GenericScalar'];
};

export enum VolumeUnitsEnum {
  /** Acre feet */
  AcreFt = 'ACRE_FT',
  /** Acre inch */
  AcreIn = 'ACRE_IN',
  /** Cubic centimeter */
  CubicCentimeter = 'CUBIC_CENTIMETER',
  /** Cubic decimeter */
  CubicDecimeter = 'CUBIC_DECIMETER',
  /** Cubic foot */
  CubicFoot = 'CUBIC_FOOT',
  /** Cubic inch */
  CubicInch = 'CUBIC_INCH',
  /** Cubic meter */
  CubicMeter = 'CUBIC_METER',
  /** Cubic millimeter */
  CubicMillimeter = 'CUBIC_MILLIMETER',
  /** Cubic yard */
  CubicYard = 'CUBIC_YARD',
  /** Fluid ounce */
  FlOz = 'FL_OZ',
  /** Liter */
  Liter = 'LITER',
  /** Pint */
  Pint = 'PINT',
  /** Quart */
  Qt = 'QT'
}

export enum WeightUnitsEnum {
  /** Gram */
  G = 'G',
  /** kg */
  Kg = 'KG',
  /** Pound */
  Lb = 'LB',
  /** Ounce */
  Oz = 'OZ',
  /** Tonne */
  Tonne = 'TONNE'
}

export type Register_BusinessMutationVariables = Exact<{
  input: CreateStoreInput;
}>;


export type Register_BusinessMutation = { __typename?: 'Mutation', createStore?: { __typename?: 'CreateStore', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string, field: string } | null> | null, store?: { __typename?: 'StoreType', uuid: any, tenant: { __typename?: 'TenantType', domains: Array<{ __typename?: 'DomainType', domain: string, url?: string | null }> } } | null } | null };

export type PhonenumberverificationMutationVariables = Exact<{
  code: Scalars['String'];
}>;


export type PhonenumberverificationMutation = { __typename?: 'Mutation', checkPhoneNumber?: { __typename?: 'CheckPhoneNumber', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type ResendphoneverificationotpMutationVariables = Exact<{ [key: string]: never; }>;


export type ResendphoneverificationotpMutation = { __typename?: 'Mutation', resendPhoneVerification?: { __typename?: 'ResendPhoneVerification', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type RequestresetpasswordMutationVariables = Exact<{
  email: Scalars['String'];
}>;


export type RequestresetpasswordMutation = { __typename?: 'Mutation', requestResetPassword?: { __typename?: 'RequestResetPassword', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type LoginMutationVariables = Exact<{
  email: Scalars['String'];
  password: Scalars['String'];
}>;


export type LoginMutation = { __typename?: 'Mutation', tokenAuth?: { __typename?: 'CustomJSONWebToken', token: string, refreshToken: string, refreshExpiresIn: number, payload: any, user?: { __typename?: 'UserType', id: string, firstName: string, lastName: string, dateJoined: any, email: string, phoneVerified: boolean, phoneNumber?: string | null, tenants: Array<{ __typename?: 'TenantType', id: string, businessName?: string | null, domains: Array<{ __typename?: 'DomainType', id: string, domain: string, isPrimary: boolean, url?: string | null }> }> } | null } | null };

export type Create_UserMutationVariables = Exact<{
  input: CreateUserInput;
}>;


export type Create_UserMutation = { __typename?: 'Mutation', createUser?: { __typename?: 'CreateUserPayload', email?: string | null, firstName?: string | null, lastName?: string | null, phoneNumber?: string | null, ok?: boolean | null, clientMutationId?: string | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };


export const Register_BusinessDocument = gql`
    mutation REGISTER_BUSINESS($input: CreateStoreInput!) {
  createStore(input: $input) {
    ok
    errors {
      messages
      field
    }
    store {
      uuid
      tenant {
        domains {
          domain
          url
        }
      }
    }
  }
}
    `;
export type Register_BusinessMutationFn = Apollo.MutationFunction<Register_BusinessMutation, Register_BusinessMutationVariables>;

/**
 * __useRegister_BusinessMutation__
 *
 * To run a mutation, you first call `useRegister_BusinessMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegister_BusinessMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerBusinessMutation, { data, loading, error }] = useRegister_BusinessMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRegister_BusinessMutation(baseOptions?: Apollo.MutationHookOptions<Register_BusinessMutation, Register_BusinessMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<Register_BusinessMutation, Register_BusinessMutationVariables>(Register_BusinessDocument, options);
      }
export type Register_BusinessMutationHookResult = ReturnType<typeof useRegister_BusinessMutation>;
export type Register_BusinessMutationResult = Apollo.MutationResult<Register_BusinessMutation>;
export type Register_BusinessMutationOptions = Apollo.BaseMutationOptions<Register_BusinessMutation, Register_BusinessMutationVariables>;
export const PhonenumberverificationDocument = gql`
    mutation PHONENUMBERVERIFICATION($code: String!) {
  checkPhoneNumber(code: $code) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type PhonenumberverificationMutationFn = Apollo.MutationFunction<PhonenumberverificationMutation, PhonenumberverificationMutationVariables>;

/**
 * __usePhonenumberverificationMutation__
 *
 * To run a mutation, you first call `usePhonenumberverificationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `usePhonenumberverificationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [phonenumberverificationMutation, { data, loading, error }] = usePhonenumberverificationMutation({
 *   variables: {
 *      code: // value for 'code'
 *   },
 * });
 */
export function usePhonenumberverificationMutation(baseOptions?: Apollo.MutationHookOptions<PhonenumberverificationMutation, PhonenumberverificationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<PhonenumberverificationMutation, PhonenumberverificationMutationVariables>(PhonenumberverificationDocument, options);
      }
export type PhonenumberverificationMutationHookResult = ReturnType<typeof usePhonenumberverificationMutation>;
export type PhonenumberverificationMutationResult = Apollo.MutationResult<PhonenumberverificationMutation>;
export type PhonenumberverificationMutationOptions = Apollo.BaseMutationOptions<PhonenumberverificationMutation, PhonenumberverificationMutationVariables>;
export const ResendphoneverificationotpDocument = gql`
    mutation RESENDPHONEVERIFICATIONOTP {
  resendPhoneVerification {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type ResendphoneverificationotpMutationFn = Apollo.MutationFunction<ResendphoneverificationotpMutation, ResendphoneverificationotpMutationVariables>;

/**
 * __useResendphoneverificationotpMutation__
 *
 * To run a mutation, you first call `useResendphoneverificationotpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useResendphoneverificationotpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [resendphoneverificationotpMutation, { data, loading, error }] = useResendphoneverificationotpMutation({
 *   variables: {
 *   },
 * });
 */
export function useResendphoneverificationotpMutation(baseOptions?: Apollo.MutationHookOptions<ResendphoneverificationotpMutation, ResendphoneverificationotpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ResendphoneverificationotpMutation, ResendphoneverificationotpMutationVariables>(ResendphoneverificationotpDocument, options);
      }
export type ResendphoneverificationotpMutationHookResult = ReturnType<typeof useResendphoneverificationotpMutation>;
export type ResendphoneverificationotpMutationResult = Apollo.MutationResult<ResendphoneverificationotpMutation>;
export type ResendphoneverificationotpMutationOptions = Apollo.BaseMutationOptions<ResendphoneverificationotpMutation, ResendphoneverificationotpMutationVariables>;
export const RequestresetpasswordDocument = gql`
    mutation REQUESTRESETPASSWORD($email: String!) {
  requestResetPassword(email: $email) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type RequestresetpasswordMutationFn = Apollo.MutationFunction<RequestresetpasswordMutation, RequestresetpasswordMutationVariables>;

/**
 * __useRequestresetpasswordMutation__
 *
 * To run a mutation, you first call `useRequestresetpasswordMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRequestresetpasswordMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [requestresetpasswordMutation, { data, loading, error }] = useRequestresetpasswordMutation({
 *   variables: {
 *      email: // value for 'email'
 *   },
 * });
 */
export function useRequestresetpasswordMutation(baseOptions?: Apollo.MutationHookOptions<RequestresetpasswordMutation, RequestresetpasswordMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RequestresetpasswordMutation, RequestresetpasswordMutationVariables>(RequestresetpasswordDocument, options);
      }
export type RequestresetpasswordMutationHookResult = ReturnType<typeof useRequestresetpasswordMutation>;
export type RequestresetpasswordMutationResult = Apollo.MutationResult<RequestresetpasswordMutation>;
export type RequestresetpasswordMutationOptions = Apollo.BaseMutationOptions<RequestresetpasswordMutation, RequestresetpasswordMutationVariables>;
export const LoginDocument = gql`
    mutation LOGIN($email: String!, $password: String!) {
  tokenAuth(email: $email, password: $password) {
    token
    refreshToken
    refreshExpiresIn
    payload
    user {
      id
      firstName
      lastName
      dateJoined
      email
      phoneVerified
      phoneNumber
      tenants {
        id
        businessName
        domains {
          id
          domain
          isPrimary
          url
        }
      }
    }
  }
}
    `;
export type LoginMutationFn = Apollo.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: Apollo.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = Apollo.MutationResult<LoginMutation>;
export type LoginMutationOptions = Apollo.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const Create_UserDocument = gql`
    mutation CREATE_USER($input: CreateUserInput!) {
  createUser(input: $input) {
    email
    firstName
    lastName
    phoneNumber
    errors {
      field
      messages
    }
    ok
    clientMutationId
  }
}
    `;
export type Create_UserMutationFn = Apollo.MutationFunction<Create_UserMutation, Create_UserMutationVariables>;

/**
 * __useCreate_UserMutation__
 *
 * To run a mutation, you first call `useCreate_UserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreate_UserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUserMutation, { data, loading, error }] = useCreate_UserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreate_UserMutation(baseOptions?: Apollo.MutationHookOptions<Create_UserMutation, Create_UserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<Create_UserMutation, Create_UserMutationVariables>(Create_UserDocument, options);
      }
export type Create_UserMutationHookResult = ReturnType<typeof useCreate_UserMutation>;
export type Create_UserMutationResult = Apollo.MutationResult<Create_UserMutation>;
export type Create_UserMutationOptions = Apollo.BaseMutationOptions<Create_UserMutation, Create_UserMutationVariables>;