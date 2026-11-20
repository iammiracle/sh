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
  /**
   * The `Date` scalar type represents a Date
   * value as specified by
   * [iso8601](https://en.wikipedia.org/wiki/ISO_8601).
   */
  Date: any;
  /**
   * The `DateTime` scalar type represents a DateTime
   * value as specified by
   * [iso8601](https://en.wikipedia.org/wiki/ISO_8601).
   */
  DateTime: any;
  /** The `Decimal` scalar type represents a python Decimal. */
  Decimal: any;
  /**
   * The `GenericScalar` scalar type represents a generic
   * GraphQL scalar value that could be:
   * String, Boolean, Int, Float, List or Object.
   */
  GenericScalar: any;
  /**
   * Allows use of a JSON String for input / output from the GraphQL schema.
   *
   * Use of this type is *not recommended* as you lose the benefits of having a defined, static
   * schema (one of the key benefits of GraphQL).
   */
  JSONString: any;
  /**
   * The `Time` scalar type represents a Time value as
   * specified by
   * [iso8601](https://en.wikipedia.org/wiki/ISO_8601).
   */
  Time: any;
  /**
   * Leverages the internal Python implementation of UUID (uuid.UUID) to provide native UUID objects
   * in fields, resolvers and input.
   */
  UUID: any;
  /**
   * Create scalar that ignores normal serialization/deserialization, since
   * that will be handled by the multipart request spec
   */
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

export type CategoryType = {
  __typename?: 'CategoryType';
  children: Array<CategoryType>;
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  imageAlt: Scalars['String'];
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  metadata?: Maybe<Scalars['JSONString']>;
  name: Scalars['String'];
  parent?: Maybe<CategoryType>;
  productSet: Array<ProductGraphqlType>;
  seoDescription?: Maybe<Scalars['String']>;
  seoTitle?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
  uuid: Scalars['UUID'];
};

/** Change password */
export type ChangePassword = {
  __typename?: 'ChangePassword';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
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
  bgColor?: InputMaybe<Scalars['String']>;
  createProducts?: InputMaybe<Array<InputMaybe<Scalars['UUID']>>>;
  deleteProducts?: InputMaybe<Array<InputMaybe<Scalars['UUID']>>>;
  description?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  /** This is required */
  name: Scalars['String'];
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  /** Seo description */
  seoDescription?: InputMaybe<Scalars['String']>;
  /** Seo title */
  seoTitle?: InputMaybe<Scalars['String']>;
};

export type CollectionProductInput = {
  collection: Scalars['UUID'];
  product: Scalars['UUID'];
};

export type CollectionProductType = {
  __typename?: 'CollectionProductType';
  collection: CollectionType;
  id: Scalars['ID'];
  product: ProductGraphqlType;
  sortOrder?: Maybe<Scalars['Int']>;
  uuid: Scalars['UUID'];
};

export type CollectionType = {
  __typename?: 'CollectionType';
  backgroundImageAlt: Scalars['String'];
  bgColor: Scalars['String'];
  collectionproduct: Array<CollectionProductType>;
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  metadata?: Maybe<Scalars['JSONString']>;
  name: Scalars['String'];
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

export type CreateEmailSubscriber = {
  __typename?: 'CreateEmailSubscriber';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  subscribers?: Maybe<EmailSubscribersType>;
};

export type CreateEmailSubscribersInput = {
  /** Email */
  email: Scalars['String'];
  name?: InputMaybe<Scalars['String']>;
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

export type CreatePayout = {
  __typename?: 'CreatePayout';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  payout?: Maybe<PayoutType>;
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

export type CreateProductRate = {
  __typename?: 'CreateProductRate';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  productRate?: Maybe<ProductRateType>;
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

export type CreateStockNotification = {
  __typename?: 'CreateStockNotification';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  stockNotification?: Maybe<StockNotificationType>;
};

export type CreateStore = {
  __typename?: 'CreateStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  store?: Maybe<StoreType>;
};

/** Input for creating a new merchant store. */
export type CreateStoreInput = {
  businessEmail?: InputMaybe<Scalars['String']>;
  city?: InputMaybe<Scalars['String']>;
  /** Must be country code */
  country?: InputMaybe<Scalars['String']>;
  /** Store name */
  name: Scalars['String'];
  phoneNumber?: InputMaybe<Scalars['String']>;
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
  email: Scalars['String'];
  firstName: Scalars['String'];
  id: Scalars['ID'];
  lastName: Scalars['String'];
  lastOrder?: Maybe<OrderType>;
  lastTenOrders?: Maybe<Array<Maybe<OrderType>>>;
  lastUnfulfilledOrder?: Maybe<OrderType>;
  notes?: Maybe<Scalars['String']>;
  phoneNumber?: Maybe<Scalars['String']>;
  uuid: Scalars['UUID'];
};

/** Temporarily disable a store and block requests to its subdomain. */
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

export type DeleteEmailSubscriber = {
  __typename?: 'DeleteEmailSubscriber';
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

export type DeletePayout = {
  __typename?: 'DeletePayout';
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

export type DeleteStockNotification = {
  __typename?: 'DeleteStockNotification';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
};

/**
 * Permanently delete a store and its PostgreSQL schema.
 *
 * The merchant must repeat the store name. The row and schema are removed
 * together so a later store with the same subdomain cannot inherit data from
 * an orphaned schema.
 */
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

export type EmailSubscribersType = {
  __typename?: 'EmailSubscribersType';
  email: Scalars['String'];
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
};

export type ListCreateCollectionProductMutation = {
  __typename?: 'ListCreateCollectionProductMutation';
  listCollectionProduct?: Maybe<Array<Maybe<CollectionProductType>>>;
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
  /** Change password */
  changePassword?: Maybe<ChangePassword>;
  /** Check phone number */
  checkPhoneNumber?: Maybe<CheckPhoneNumber>;
  /** create address */
  createAddress?: Maybe<CreateAddress>;
  createAttribute?: Maybe<CreateAttribute>;
  createAttributeValue?: Maybe<CreateAttributeValue>;
  createCategory?: Maybe<CreateCategory>;
  createCollection?: Maybe<CreateCollection>;
  createCollectionProduct?: Maybe<CreateCollectionProduct>;
  createCollectionProductList?: Maybe<ListCreateCollectionProductMutation>;
  /** Create Customer */
  createCustomer?: Maybe<CreateCustomer>;
  /** Subscribe to store */
  createEmailSubscribers?: Maybe<CreateEmailSubscriber>;
  createOrder?: Maybe<CreateOrder>;
  createOrderLine?: Maybe<CreateOrderLine>;
  createPayment?: Maybe<CreatePayment>;
  createPayout?: Maybe<CreatePayout>;
  createPriceList?: Maybe<CreatePriceList>;
  createProduct?: Maybe<CreateProduct>;
  createProductAttributeLine?: Maybe<CreateProductAttributeLine>;
  createProductMedia?: Maybe<CreateProductMedia>;
  createProductRate?: Maybe<CreateProductRate>;
  createProductVariant?: Maybe<CreateProductVariant>;
  createShipping?: Maybe<CreateShipping>;
  /** Stock Notification */
  createStockNotification?: Maybe<CreateStockNotification>;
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
  /** Delete Email Subscriber */
  deleteEmailSubscriber?: Maybe<DeleteEmailSubscriber>;
  /** Delete my own account */
  deleteMyAccount?: Maybe<DeleteMyAccount>;
  deleteOrder?: Maybe<DeleteOrder>;
  deleteOrderLine?: Maybe<DeleteOrderLine>;
  deletePayment?: Maybe<DeletePayment>;
  deletePayout?: Maybe<DeletePayout>;
  deletePriceList?: Maybe<DeletePriceList>;
  deleteProduct?: Maybe<DeleteProduct>;
  deleteProductAttributeLine?: Maybe<DeleteProductAttributeLine>;
  deleteProductMedia?: Maybe<DeleteProductMedia>;
  deleteProductVariant?: Maybe<DeleteProductVariant>;
  deleteShipping?: Maybe<DeleteShipping>;
  /** Delete Stock Notification */
  deleteStockNotification?: Maybe<DeleteStockNotification>;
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
  updatePayout?: Maybe<UpdatePayout>;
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


export type MutationChangePasswordArgs = {
  currentPassword: Scalars['String'];
  newPassword: Scalars['String'];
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


export type MutationCreateCollectionProductListArgs = {
  collectionProductList: Array<InputMaybe<CollectionProductInput>>;
};


export type MutationCreateCustomerArgs = {
  input: CustomerInput;
};


export type MutationCreateEmailSubscribersArgs = {
  input?: InputMaybe<CreateEmailSubscribersInput>;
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


export type MutationCreatePayoutArgs = {
  input: PayoutInput;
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


export type MutationCreateProductRateArgs = {
  input: ProductRateInput;
};


export type MutationCreateProductVariantArgs = {
  input: ProductVariantInput;
};


export type MutationCreateShippingArgs = {
  input: ShippingInput;
};


export type MutationCreateStockNotificationArgs = {
  input?: InputMaybe<StockNotificationInput>;
};


export type MutationCreateStoreArgs = {
  input: CreateStoreInput;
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


export type MutationDeleteEmailSubscriberArgs = {
  id: Scalars['ID'];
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


export type MutationDeletePayoutArgs = {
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


export type MutationDeleteStockNotificationArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteStoreArgs = {
  confirmName: Scalars['String'];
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


export type MutationUpdatePayoutArgs = {
  input: PayoutInput;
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
  customer?: InputMaybe<Scalars['UUID']>;
  customerNote?: InputMaybe<Scalars['String']>;
  /** This is required */
  languageCode?: InputMaybe<Scalars['String']>;
  /** order_lines */
  orderLines?: InputMaybe<Array<InputMaybe<OrderLineInput>>>;
  /** Shipping Option */
  shipping?: InputMaybe<Scalars['UUID']>;
  /** Shipping Address */
  shippingAddress?: InputMaybe<Scalars['UUID']>;
  status?: InputMaybe<Scalars['String']>;
  trackingId?: InputMaybe<Scalars['String']>;
  weight?: InputMaybe<MeasurementInput>;
};

export type OrderLineInput = {
  /** This is required */
  order?: InputMaybe<Scalars['UUID']>;
  /** product id */
  product?: InputMaybe<Scalars['UUID']>;
  /** This is required */
  quantity?: InputMaybe<Scalars['Int']>;
};

/** Order Line Type */
export type OrderLineType = {
  __typename?: 'OrderLineType';
  createdAt: Scalars['DateTime'];
  currency: Scalars['String'];
  discount: Scalars['Decimal'];
  discountType: OrderOrderLineDiscountTypeChoices;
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
export enum OrderOrderLanguageCodeChoices {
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
  /** Central Kurdish (Sorani) */
  Ckb = 'CKB',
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
  /** Haitian Creole */
  Ht = 'HT',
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
  /** Malay */
  Ms = 'MS',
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
  /** Uyghur */
  Ug = 'UG',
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
export enum OrderOrderLineDiscountTypeChoices {
  /** fixed */
  Fixed = 'FIXED',
  /** % */
  Percentage = 'PERCENTAGE'
}

/** An enumeration. */
export enum OrderOrderStatusChoices {
  /** Canceled */
  Canceled = 'CANCELED',
  /** Confirmed */
  Confirmed = 'CONFIRMED',
  /** Delivered */
  Delivered = 'DELIVERED',
  /** Draft */
  Draft = 'DRAFT',
  /** Packed */
  Packed = 'PACKED',
  /** Returned */
  Returned = 'RETURNED',
  /** Shipped */
  Shipped = 'SHIPPED'
}

export type OrderReportType = {
  __typename?: 'OrderReportType';
  orderStatics?: Maybe<OrderStaticsType>;
  recentOrders?: Maybe<Array<Maybe<OrderType>>>;
  todayCustomers?: Maybe<Scalars['Int']>;
  todayOrders?: Maybe<Scalars['Int']>;
  todayProducts?: Maybe<Scalars['Int']>;
  todayRevenue?: Maybe<Scalars['Float']>;
  todaySoldProducts?: Maybe<Scalars['Int']>;
  topSoldProducts?: Maybe<Array<Maybe<SoldProductType>>>;
  totalCategories?: Maybe<Scalars['Int']>;
  totalCustomers?: Maybe<Scalars['Int']>;
  totalOrders?: Maybe<Scalars['Int']>;
  totalProducts?: Maybe<Scalars['Int']>;
  weekCustomers?: Maybe<Scalars['Int']>;
  weekOrders?: Maybe<Scalars['Int']>;
  weekRevenue?: Maybe<Scalars['Float']>;
  weekTopSoldProducts?: Maybe<Array<Maybe<SoldProductType>>>;
};

export type OrderStaticsType = {
  __typename?: 'OrderStaticsType';
  cancelled?: Maybe<Scalars['Int']>;
  confirmed?: Maybe<Scalars['Int']>;
  delivered?: Maybe<Scalars['Int']>;
};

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
  languageCode?: Maybe<OrderOrderLanguageCodeChoices>;
  lines: Array<OrderLineType>;
  number: Scalars['String'];
  orderSet: Array<OrderType>;
  original?: Maybe<OrderType>;
  payments: Array<PaymentType>;
  shipping?: Maybe<ShippingType>;
  shippingAddress?: Maybe<AddressType>;
  status: OrderOrderStatusChoices;
  totalPrice: Scalars['Decimal'];
  trackingId?: Maybe<Scalars['String']>;
  updatedAt: Scalars['DateTime'];
  user?: Maybe<UserType>;
  userEmail: Scalars['String'];
  uuid: Scalars['UUID'];
  weight?: Maybe<MeasurementType>;
};

/** Input for verifying a completed Flutterwave payment against an order. */
export type PaymentInput = {
  customer?: InputMaybe<Scalars['UUID']>;
  metadata?: InputMaybe<Scalars['JSONString']>;
  narration?: InputMaybe<Scalars['String']>;
  /** Order UUID */
  order: Scalars['UUID'];
  privateMetadata?: InputMaybe<Scalars['JSONString']>;
  /** Flutterwave transaction ID for server-side verification */
  transactionId: Scalars['String'];
  /** Unique transaction reference */
  txRef: Scalars['String'];
};

/** An enumeration. */
export enum PaymentPaymentPaymentMethodTypeChoices {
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
export enum PaymentPaymentStatusChoices {
  /** Failure */
  Failure = 'FAILURE',
  /** Pending */
  Pending = 'PENDING',
  /** Success */
  Success = 'SUCCESS'
}

/** An enumeration. */
export enum PaymentPayoutAccountCountryChoices {
  /** Andorra */
  Ad = 'AD',
  /** United Arab Emirates */
  Ae = 'AE',
  /** Afghanistan */
  Af = 'AF',
  /** Antigua and Barbuda */
  Ag = 'AG',
  /** Anguilla */
  Ai = 'AI',
  /** Albania */
  Al = 'AL',
  /** Armenia */
  Am = 'AM',
  /** Angola */
  Ao = 'AO',
  /** Antarctica */
  Aq = 'AQ',
  /** Argentina */
  Ar = 'AR',
  /** American Samoa */
  As = 'AS',
  /** Austria */
  At = 'AT',
  /** Australia */
  Au = 'AU',
  /** Aruba */
  Aw = 'AW',
  /** Åland Islands */
  Ax = 'AX',
  /** Azerbaijan */
  Az = 'AZ',
  /** Bosnia and Herzegovina */
  Ba = 'BA',
  /** Barbados */
  Bb = 'BB',
  /** Bangladesh */
  Bd = 'BD',
  /** Belgium */
  Be = 'BE',
  /** Burkina Faso */
  Bf = 'BF',
  /** Bulgaria */
  Bg = 'BG',
  /** Bahrain */
  Bh = 'BH',
  /** Burundi */
  Bi = 'BI',
  /** Benin */
  Bj = 'BJ',
  /** Saint Barthélemy */
  Bl = 'BL',
  /** Bermuda */
  Bm = 'BM',
  /** Brunei */
  Bn = 'BN',
  /** Bolivia */
  Bo = 'BO',
  /** Bonaire, Sint Eustatius and Saba */
  Bq = 'BQ',
  /** Brazil */
  Br = 'BR',
  /** Bahamas (The) */
  Bs = 'BS',
  /** Bhutan */
  Bt = 'BT',
  /** Bouvet Island */
  Bv = 'BV',
  /** Botswana */
  Bw = 'BW',
  /** Belarus */
  By = 'BY',
  /** Belize */
  Bz = 'BZ',
  /** Canada */
  Ca = 'CA',
  /** Cocos (Keeling) Islands */
  Cc = 'CC',
  /** Democratic Republic of the Congo */
  Cd = 'CD',
  /** Central African Republic */
  Cf = 'CF',
  /** Congo */
  Cg = 'CG',
  /** Switzerland */
  Ch = 'CH',
  /** Côte d'Ivoire */
  Ci = 'CI',
  /** Cook Islands */
  Ck = 'CK',
  /** Chile */
  Cl = 'CL',
  /** Cameroon */
  Cm = 'CM',
  /** China */
  Cn = 'CN',
  /** Colombia */
  Co = 'CO',
  /** Costa Rica */
  Cr = 'CR',
  /** Cuba */
  Cu = 'CU',
  /** Cabo Verde */
  Cv = 'CV',
  /** Curaçao */
  Cw = 'CW',
  /** Christmas Island */
  Cx = 'CX',
  /** Cyprus */
  Cy = 'CY',
  /** Czechia */
  Cz = 'CZ',
  /** Germany */
  De = 'DE',
  /** Djibouti */
  Dj = 'DJ',
  /** Denmark */
  Dk = 'DK',
  /** Dominica */
  Dm = 'DM',
  /** Dominican Republic */
  Do = 'DO',
  /** Algeria */
  Dz = 'DZ',
  /** Ecuador */
  Ec = 'EC',
  /** Estonia */
  Ee = 'EE',
  /** Egypt */
  Eg = 'EG',
  /** Western Sahara */
  Eh = 'EH',
  /** Eritrea */
  Er = 'ER',
  /** Spain */
  Es = 'ES',
  /** Ethiopia */
  Et = 'ET',
  /** Finland */
  Fi = 'FI',
  /** Fiji */
  Fj = 'FJ',
  /** Falkland Islands (Malvinas) */
  Fk = 'FK',
  /** Micronesia */
  Fm = 'FM',
  /** Faroe Islands */
  Fo = 'FO',
  /** France */
  Fr = 'FR',
  /** Gabon */
  Ga = 'GA',
  /** United Kingdom */
  Gb = 'GB',
  /** Grenada */
  Gd = 'GD',
  /** Georgia */
  Ge = 'GE',
  /** French Guiana */
  Gf = 'GF',
  /** Guernsey */
  Gg = 'GG',
  /** Ghana */
  Gh = 'GH',
  /** Gibraltar */
  Gi = 'GI',
  /** Greenland */
  Gl = 'GL',
  /** Gambia */
  Gm = 'GM',
  /** Guinea */
  Gn = 'GN',
  /** Guadeloupe */
  Gp = 'GP',
  /** Equatorial Guinea */
  Gq = 'GQ',
  /** Greece */
  Gr = 'GR',
  /** South Georgia */
  Gs = 'GS',
  /** Guatemala */
  Gt = 'GT',
  /** Guam */
  Gu = 'GU',
  /** Guinea-Bissau */
  Gw = 'GW',
  /** Guyana */
  Gy = 'GY',
  /** Hong Kong */
  Hk = 'HK',
  /** Heard Island and McDonald Islands */
  Hm = 'HM',
  /** Honduras */
  Hn = 'HN',
  /** Croatia */
  Hr = 'HR',
  /** Haiti */
  Ht = 'HT',
  /** Hungary */
  Hu = 'HU',
  /** Indonesia */
  Id = 'ID',
  /** Ireland */
  Ie = 'IE',
  /** Israel */
  Il = 'IL',
  /** Isle of Man */
  Im = 'IM',
  /** India */
  In = 'IN',
  /** British Indian Ocean Territory */
  Io = 'IO',
  /** Iraq */
  Iq = 'IQ',
  /** Iran */
  Ir = 'IR',
  /** Iceland */
  Is = 'IS',
  /** Italy */
  It = 'IT',
  /** Jersey */
  Je = 'JE',
  /** Jamaica */
  Jm = 'JM',
  /** Jordan */
  Jo = 'JO',
  /** Japan */
  Jp = 'JP',
  /** Kenya */
  Ke = 'KE',
  /** Kyrgyzstan */
  Kg = 'KG',
  /** Cambodia */
  Kh = 'KH',
  /** Kiribati */
  Ki = 'KI',
  /** Comoros */
  Km = 'KM',
  /** Saint Kitts and Nevis */
  Kn = 'KN',
  /** North Korea */
  Kp = 'KP',
  /** South Korea */
  Kr = 'KR',
  /** Kuwait */
  Kw = 'KW',
  /** Cayman Islands */
  Ky = 'KY',
  /** Kazakhstan */
  Kz = 'KZ',
  /** Laos */
  La = 'LA',
  /** Lebanon */
  Lb = 'LB',
  /** Saint Lucia */
  Lc = 'LC',
  /** Liechtenstein */
  Li = 'LI',
  /** Sri Lanka */
  Lk = 'LK',
  /** Liberia */
  Lr = 'LR',
  /** Lesotho */
  Ls = 'LS',
  /** Lithuania */
  Lt = 'LT',
  /** Luxembourg */
  Lu = 'LU',
  /** Latvia */
  Lv = 'LV',
  /** Libya */
  Ly = 'LY',
  /** Morocco */
  Ma = 'MA',
  /** Monaco */
  Mc = 'MC',
  /** Moldova */
  Md = 'MD',
  /** Montenegro */
  Me = 'ME',
  /** Saint Martin (French part) */
  Mf = 'MF',
  /** Madagascar */
  Mg = 'MG',
  /** Marshall Islands */
  Mh = 'MH',
  /** North Macedonia */
  Mk = 'MK',
  /** Mali */
  Ml = 'ML',
  /** Myanmar */
  Mm = 'MM',
  /** Mongolia */
  Mn = 'MN',
  /** Macao */
  Mo = 'MO',
  /** Northern Mariana Islands */
  Mp = 'MP',
  /** Martinique */
  Mq = 'MQ',
  /** Mauritania */
  Mr = 'MR',
  /** Montserrat */
  Ms = 'MS',
  /** Malta */
  Mt = 'MT',
  /** Mauritius */
  Mu = 'MU',
  /** Maldives */
  Mv = 'MV',
  /** Malawi */
  Mw = 'MW',
  /** Mexico */
  Mx = 'MX',
  /** Malaysia */
  My = 'MY',
  /** Mozambique */
  Mz = 'MZ',
  /** Namibia */
  Na = 'NA',
  /** New Caledonia */
  Nc = 'NC',
  /** Niger */
  Ne = 'NE',
  /** Norfolk Island */
  Nf = 'NF',
  /** Nigeria */
  Ng = 'NG',
  /** Nicaragua */
  Ni = 'NI',
  /** Netherlands */
  Nl = 'NL',
  /** Norway */
  No = 'NO',
  /** Nepal */
  Np = 'NP',
  /** Naoero */
  Nr = 'NR',
  /** Niue */
  Nu = 'NU',
  /** New Zealand */
  Nz = 'NZ',
  /** Oman */
  Om = 'OM',
  /** Panama */
  Pa = 'PA',
  /** Peru */
  Pe = 'PE',
  /** French Polynesia */
  Pf = 'PF',
  /** Papua New Guinea */
  Pg = 'PG',
  /** Philippines */
  Ph = 'PH',
  /** Pakistan */
  Pk = 'PK',
  /** Poland */
  Pl = 'PL',
  /** Saint Pierre and Miquelon */
  Pm = 'PM',
  /** Pitcairn */
  Pn = 'PN',
  /** Puerto Rico */
  Pr = 'PR',
  /** Palestine */
  Ps = 'PS',
  /** Portugal */
  Pt = 'PT',
  /** Palau */
  Pw = 'PW',
  /** Paraguay */
  Py = 'PY',
  /** Qatar */
  Qa = 'QA',
  /** Réunion */
  Re = 'RE',
  /** Romania */
  Ro = 'RO',
  /** Serbia */
  Rs = 'RS',
  /** Russia */
  Ru = 'RU',
  /** Rwanda */
  Rw = 'RW',
  /** Saudi Arabia */
  Sa = 'SA',
  /** Solomon Islands */
  Sb = 'SB',
  /** Seychelles */
  Sc = 'SC',
  /** Sudan */
  Sd = 'SD',
  /** Sweden */
  Se = 'SE',
  /** Singapore */
  Sg = 'SG',
  /** Saint Helena */
  Sh = 'SH',
  /** Slovenia */
  Si = 'SI',
  /** Svalbard and Jan Mayen */
  Sj = 'SJ',
  /** Slovakia */
  Sk = 'SK',
  /** Sierra Leone */
  Sl = 'SL',
  /** San Marino */
  Sm = 'SM',
  /** Senegal */
  Sn = 'SN',
  /** Somalia */
  So = 'SO',
  /** Suriname */
  Sr = 'SR',
  /** South Sudan */
  Ss = 'SS',
  /** Sao Tome and Principe */
  St = 'ST',
  /** El Salvador */
  Sv = 'SV',
  /** Sint Maarten (Dutch part) */
  Sx = 'SX',
  /** Syria */
  Sy = 'SY',
  /** Eswatini */
  Sz = 'SZ',
  /** Turks and Caicos Islands */
  Tc = 'TC',
  /** Chad */
  Td = 'TD',
  /** French Southern Territories */
  Tf = 'TF',
  /** Togo */
  Tg = 'TG',
  /** Thailand */
  Th = 'TH',
  /** Tajikistan */
  Tj = 'TJ',
  /** Tokelau */
  Tk = 'TK',
  /** Timor-Leste */
  Tl = 'TL',
  /** Turkmenistan */
  Tm = 'TM',
  /** Tunisia */
  Tn = 'TN',
  /** Tonga */
  To = 'TO',
  /** Türkiye */
  Tr = 'TR',
  /** Trinidad and Tobago */
  Tt = 'TT',
  /** Tuvalu */
  Tv = 'TV',
  /** Taiwan */
  Tw = 'TW',
  /** Tanzania */
  Tz = 'TZ',
  /** Ukraine */
  Ua = 'UA',
  /** Uganda */
  Ug = 'UG',
  /** United States Minor Outlying Islands */
  Um = 'UM',
  /** United States of America */
  Us = 'US',
  /** Uruguay */
  Uy = 'UY',
  /** Uzbekistan */
  Uz = 'UZ',
  /** Vatican City */
  Va = 'VA',
  /** Saint Vincent and the Grenadines */
  Vc = 'VC',
  /** Venezuela */
  Ve = 'VE',
  /** Virgin Islands (British) */
  Vg = 'VG',
  /** Virgin Islands (U.S.) */
  Vi = 'VI',
  /** Vietnam */
  Vn = 'VN',
  /** Vanuatu */
  Vu = 'VU',
  /** Wallis and Futuna */
  Wf = 'WF',
  /** Samoa */
  Ws = 'WS',
  /** Yemen */
  Ye = 'YE',
  /** Mayotte */
  Yt = 'YT',
  /** South Africa */
  Za = 'ZA',
  /** Zambia */
  Zm = 'ZM',
  /** Zimbabwe */
  Zw = 'ZW'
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
  paymentMethodType?: Maybe<PaymentPaymentPaymentMethodTypeChoices>;
  privateMetadata?: Maybe<Scalars['JSONString']>;
  providerTransactionId?: Maybe<Scalars['String']>;
  status: PaymentPaymentStatusChoices;
  total: Scalars['Decimal'];
  txRef?: Maybe<Scalars['String']>;
  uuid: Scalars['UUID'];
};

export type PayoutInput = {
  accountBankCode?: InputMaybe<Scalars['String']>;
  accountBankName?: InputMaybe<Scalars['String']>;
  accountCountry?: InputMaybe<Scalars['String']>;
  accountCurrency?: InputMaybe<Scalars['String']>;
  accountHolderName?: InputMaybe<Scalars['String']>;
  accountNumber?: InputMaybe<Scalars['String']>;
};

export type PayoutType = {
  __typename?: 'PayoutType';
  accountBankCode?: Maybe<Scalars['String']>;
  accountBankName?: Maybe<Scalars['String']>;
  accountCountry?: Maybe<PaymentPayoutAccountCountryChoices>;
  accountCurrency?: Maybe<Scalars['String']>;
  accountHolderName?: Maybe<Scalars['String']>;
  accountNumber?: Maybe<Scalars['String']>;
  createdOn: Scalars['Date'];
  id: Scalars['ID'];
  isPrimary: Scalars['Boolean'];
  subAccountCode?: Maybe<Scalars['String']>;
  subAccountId?: Maybe<Scalars['String']>;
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

export type PriceListType = {
  __typename?: 'PriceListType';
  defaultCountry?: Maybe<Country>;
  id: Scalars['ID'];
  name: Scalars['String'];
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
};

/**
 * Catalog Product type with explicit allowlist: excludes private_metadata,
 * order_lines, stocknotification, productrate, and search_vector.
 */
export type ProductGraphqlType = {
  __typename?: 'ProductGraphqlType';
  averageRate?: Maybe<Scalars['Float']>;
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
  price?: Maybe<Scalars['Float']>;
  productattributeline?: Maybe<ProductAttributeLineType>;
  qtyOnHand?: Maybe<Scalars['Float']>;
  rating?: Maybe<Scalars['Float']>;
  ratings?: Maybe<Array<Maybe<ProductRateType>>>;
  searchDocument: Scalars['String'];
  seoDescription?: Maybe<Scalars['String']>;
  seoTitle?: Maybe<Scalars['String']>;
  sku?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
  stock: Scalars['Int'];
  tags: Array<TagType>;
  type: ProductProductTypeChoices;
  unit?: Maybe<ProductProductUnitChoices>;
  updatedAt: Scalars['DateTime'];
  uuid: Scalars['UUID'];
  variants: Array<ProductVariantType>;
};

export type ProductInput = {
  category?: InputMaybe<Scalars['ID']>;
  chargeTaxes?: InputMaybe<Scalars['Boolean']>;
  collections?: InputMaybe<Array<InputMaybe<Scalars['UUID']>>>;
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

export type ProductMediaGraphql = {
  __typename?: 'ProductMediaGraphql';
  alt: Scalars['String'];
  id: Scalars['ID'];
  image?: Maybe<Scalars['String']>;
  imagekitFileid: Scalars['String'];
  imagekitUrl: Scalars['String'];
  product?: Maybe<ProductGraphqlType>;
  sortOrder?: Maybe<Scalars['Int']>;
  type: ProductProductMediaTypeChoices;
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
export enum ProductProductMediaTypeChoices {
  /** An uploaded image or an URL to an image */
  Image = 'IMAGE',
  /** A URL to an external video */
  Video = 'VIDEO'
}

/** An enumeration. */
export enum ProductProductTypeChoices {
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
export enum ProductProductUnitChoices {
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

export type ProductRateInput = {
  comment?: InputMaybe<Scalars['String']>;
  customer: Scalars['UUID'];
  product: Scalars['UUID'];
  rate?: InputMaybe<Scalars['Int']>;
};

/** Public product rating (excludes customer PII traversal). */
export type ProductRateType = {
  __typename?: 'ProductRateType';
  comment?: Maybe<Scalars['String']>;
  rate: Scalars['Float'];
  updatedAt: Scalars['DateTime'];
};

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
  allPayments?: Maybe<Array<PaymentType>>;
  allPriceList?: Maybe<Array<PriceListType>>;
  allProductMedia?: Maybe<Array<ProductMediaGraphql>>;
  allProductRatings?: Maybe<Array<ProductRateType>>;
  allProducts?: Maybe<Array<ProductGraphqlType>>;
  allShipping?: Maybe<Array<ShippingType>>;
  allStockNotification?: Maybe<Array<Maybe<StockNotificationType>>>;
  dashboardReport?: Maybe<OrderReportType>;
  /** filter products by category or price */
  filterProducts?: Maybe<Array<Maybe<ProductGraphqlType>>>;
  /** Get address by id or uuid */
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
  /** Get customer account by id or uuid */
  getCustomerAccount?: Maybe<UserType>;
  /** Get customer by email */
  getCustomerByEmail?: Maybe<CustomerType>;
  /** Get all store customers */
  getCustomers?: Maybe<Array<Maybe<CustomerType>>>;
  /** Get store customer accounts */
  getCustomersAccounts?: Maybe<Array<Maybe<UserType>>>;
  getEmailSubscribers?: Maybe<Array<Maybe<EmailSubscribersType>>>;
  /** Get draft guest order by UUID */
  getGuestCustomerOrder?: Maybe<OrderType>;
  getLanguages?: Maybe<Array<Maybe<OptionType>>>;
  /** Get my addresses */
  getMyAddresses?: Maybe<Array<Maybe<AddressType>>>;
  /** Get order by id or uuid */
  getOrder?: Maybe<OrderType>;
  /** Get order line by id or uuid */
  getOrderLine?: Maybe<OrderLineType>;
  /** Get payment by id or uuid */
  getPayment?: Maybe<PaymentType>;
  getPayouts?: Maybe<Array<PayoutType>>;
  /** Get price list by id */
  getPriceList?: Maybe<PriceListType>;
  /** Get product by id */
  getProduct?: Maybe<ProductGraphqlType>;
  /** Get product media by id */
  getProductMedia?: Maybe<ProductMediaGraphql>;
  getStoreInfo?: Maybe<StoreType>;
  getTimezones?: Maybe<Array<Maybe<OptionType>>>;
  /** Get store customer users */
  getUsers?: Maybe<Array<Maybe<UserType>>>;
  myOrderLines?: Maybe<Array<OrderLineType>>;
  myOrders?: Maybe<Array<OrderType>>;
  myPayments?: Maybe<Array<PaymentType>>;
  myStores?: Maybe<Array<Maybe<StoreType>>>;
  /** Get currently logged user information */
  myUserInfo?: Maybe<UserType>;
  /** Search order */
  searchOrder?: Maybe<Array<Maybe<OrderType>>>;
  searchProduct?: Maybe<Array<ProductGraphqlType>>;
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
  email?: InputMaybe<Scalars['String']>;
  uuid: Scalars['UUID'];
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


export type QuerySearchOrderArgs = {
  email: Scalars['String'];
  number: Scalars['String'];
};


export type QuerySearchProductArgs = {
  name: Scalars['String'];
  page?: InputMaybe<Scalars['Int']>;
  perPage?: InputMaybe<Scalars['Int']>;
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
export enum ShippingShippingShippingTypeChoices {
  /** Flat Rate */
  FlatRate = 'FLAT_RATE',
  /** Free */
  Free = 'FREE',
  /** Pick Up */
  PickUp = 'PICK_UP'
}

export type ShippingType = {
  __typename?: 'ShippingType';
  description?: Maybe<Scalars['String']>;
  estimatedDeliveryDaysFrom?: Maybe<Scalars['String']>;
  estimatedDeliveryDaysTo?: Maybe<Scalars['String']>;
  name: Scalars['String'];
  price?: Maybe<Scalars['Float']>;
  shipping: Array<OrderType>;
  shippingRegion?: Maybe<Scalars['String']>;
  shippingType: ShippingShippingShippingTypeChoices;
  showEstimatedDeliveryDays: Scalars['Boolean'];
  uuid: Scalars['UUID'];
  visibleOnCheckout: Scalars['Boolean'];
};

export type SoldProductType = {
  __typename?: 'SoldProductType';
  product?: Maybe<ProductGraphqlType>;
  soldAmount?: Maybe<Scalars['Int']>;
};

export type StockNotificationInput = {
  /** Email */
  email: Scalars['String'];
  name?: InputMaybe<Scalars['String']>;
  product: Scalars['UUID'];
};

export type StockNotificationType = {
  __typename?: 'StockNotificationType';
  email: Scalars['String'];
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  product?: Maybe<ProductGraphqlType>;
};

export type StoreMembershipType = {
  __typename?: 'StoreMembershipType';
  createdAt: Scalars['DateTime'];
  id: Scalars['ID'];
  role: TenantStoreMembershipRoleChoices;
  store: StoreType;
  user: UserType;
};

export type StoreType = {
  __typename?: 'StoreType';
  address?: Maybe<Scalars['String']>;
  brandColor?: Maybe<Scalars['String']>;
  businessEmail?: Maybe<Scalars['String']>;
  cacNumber?: Maybe<Scalars['String']>;
  city?: Maybe<Scalars['String']>;
  closingHour?: Maybe<Scalars['Time']>;
  country?: Maybe<Country>;
  dateFormat?: Maybe<Scalars['String']>;
  defaultWeightUnit?: Maybe<Scalars['String']>;
  domains?: Maybe<Array<Maybe<DomainType>>>;
  facebookUrl?: Maybe<Scalars['String']>;
  homepageBannerImagekitUrl: Scalars['String'];
  homepageTexts?: Maybe<Array<Scalars['String']>>;
  id: Scalars['ID'];
  imagekitFaviconUrl: Scalars['String'];
  imagekitLogoUrl: Scalars['String'];
  instagramUrl?: Maybe<Scalars['String']>;
  linkedinUrl?: Maybe<Scalars['String']>;
  name?: Maybe<Scalars['String']>;
  openingHour?: Maybe<Scalars['Time']>;
  phoneNumber?: Maybe<Scalars['String']>;
  postalZipCode?: Maybe<Scalars['String']>;
  state?: Maybe<Scalars['String']>;
  storeCurrency?: Maybe<Scalars['String']>;
  street?: Maybe<Scalars['String']>;
  tiktokUrl?: Maybe<Scalars['String']>;
  timezone?: Maybe<Scalars['String']>;
  tinVat?: Maybe<Scalars['String']>;
  twitterUrl?: Maybe<Scalars['String']>;
  unitSystem?: Maybe<Scalars['String']>;
  uuid: Scalars['UUID'];
  whatsappUrl?: Maybe<Scalars['String']>;
  youtubeUrl?: Maybe<Scalars['String']>;
};

export type TagType = {
  __typename?: 'TagType';
  id: Scalars['ID'];
  tag: Scalars['String'];
};

/** An enumeration. */
export enum TenantStoreMembershipRoleChoices {
  /** Admin */
  Admin = 'ADMIN',
  /** Owner */
  Owner = 'OWNER',
  /** Staff */
  Staff = 'STAFF'
}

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

export type UpdatePayout = {
  __typename?: 'UpdatePayout';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  payout?: Maybe<PayoutType>;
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

/** Update a store's profile or branding settings. */
export type UpdateStore = {
  __typename?: 'UpdateStore';
  /** May contain more than one error for same field. */
  errors?: Maybe<Array<Maybe<CustomErrorType>>>;
  /** Mutation was successfully */
  ok?: Maybe<Scalars['Boolean']>;
  store?: Maybe<StoreType>;
};

/** Input for updating store profile and branding settings. */
export type UpdateStoreInput = {
  address?: InputMaybe<Scalars['String']>;
  brandColor?: InputMaybe<Scalars['String']>;
  businessEmail?: InputMaybe<Scalars['String']>;
  cacNumber?: InputMaybe<Scalars['String']>;
  city?: InputMaybe<Scalars['String']>;
  closingHour?: InputMaybe<Scalars['String']>;
  /** Must be country code */
  country?: InputMaybe<Scalars['String']>;
  dateFormat?: InputMaybe<Scalars['String']>;
  defaultWeightUnit?: InputMaybe<Scalars['String']>;
  facebookUrl?: InputMaybe<Scalars['String']>;
  favicon?: InputMaybe<Scalars['Upload']>;
  homepageBanner?: InputMaybe<Scalars['Upload']>;
  homepageTexts?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  imagekitFaviconUrl?: InputMaybe<Scalars['String']>;
  imagekitLogoUrl?: InputMaybe<Scalars['String']>;
  instagramUrl?: InputMaybe<Scalars['String']>;
  linkedinUrl?: InputMaybe<Scalars['String']>;
  logo?: InputMaybe<Scalars['Upload']>;
  name?: InputMaybe<Scalars['String']>;
  openingHour?: InputMaybe<Scalars['String']>;
  phoneNumber?: InputMaybe<Scalars['String']>;
  postalZipCode?: InputMaybe<Scalars['String']>;
  state?: InputMaybe<Scalars['String']>;
  storeCurrency?: InputMaybe<Scalars['String']>;
  street?: InputMaybe<Scalars['String']>;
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

/**
 * Global User type with explicit allowlist: excludes password, nin, notes,
 * last_jwt_iat, refresh_tokens, and cross-tenant reverse relations.
 */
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
  lastLogin?: Maybe<Scalars['DateTime']>;
  lastName: Scalars['String'];
  orders: Array<OrderType>;
  phoneNumber?: Maybe<Scalars['String']>;
  phoneVerified: Scalars['Boolean'];
  stores?: Maybe<Array<Maybe<StoreType>>>;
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

/** One possible value for a given Enum. Enum values are unique values, not a placeholder for a string or numeric value. However an Enum value is returned in a JSON response as a string. */
export type __EnumValue = {
  __typename?: '__EnumValue';
  name: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  isDeprecated: Scalars['Boolean'];
  deprecationReason?: Maybe<Scalars['String']>;
};

/** Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type. */
export type __Field = {
  __typename?: '__Field';
  name: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  args: Array<__InputValue>;
  type: __Type;
  isDeprecated: Scalars['Boolean'];
  deprecationReason?: Maybe<Scalars['String']>;
};


/** Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type. */
export type __FieldArgsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']>;
};

/** Arguments provided to Fields or Directives and the input fields of an InputObject are represented as Input Values which describe their type and optionally a default value. */
export type __InputValue = {
  __typename?: '__InputValue';
  name: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  type: __Type;
  /** A GraphQL-formatted string representing the default value for this input value. */
  defaultValue?: Maybe<Scalars['String']>;
  isDeprecated: Scalars['Boolean'];
  deprecationReason?: Maybe<Scalars['String']>;
};

/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __Type = {
  __typename?: '__Type';
  kind: __TypeKind;
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  specifiedByURL?: Maybe<Scalars['String']>;
  fields?: Maybe<Array<__Field>>;
  interfaces?: Maybe<Array<__Type>>;
  possibleTypes?: Maybe<Array<__Type>>;
  enumValues?: Maybe<Array<__EnumValue>>;
  inputFields?: Maybe<Array<__InputValue>>;
  ofType?: Maybe<__Type>;
  isOneOf?: Maybe<Scalars['Boolean']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeFieldsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeEnumValuesArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeInputFieldsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']>;
};

/** An enum describing what kind of type a given `__Type` is. */
export enum __TypeKind {
  /** Indicates this type is a scalar. */
  Scalar = 'SCALAR',
  /** Indicates this type is an object. `fields` and `interfaces` are valid fields. */
  Object = 'OBJECT',
  /** Indicates this type is an interface. `fields`, `interfaces`, and `possibleTypes` are valid fields. */
  Interface = 'INTERFACE',
  /** Indicates this type is a union. `possibleTypes` is a valid field. */
  Union = 'UNION',
  /** Indicates this type is an enum. `enumValues` is a valid field. */
  Enum = 'ENUM',
  /** Indicates this type is an input object. `inputFields` is a valid field. */
  InputObject = 'INPUT_OBJECT',
  /** Indicates this type is a list. `ofType` is a valid field. */
  List = 'LIST',
  /** Indicates this type is a non-null. `ofType` is a valid field. */
  NonNull = 'NON_NULL'
}

export type GetcustomerbyuuidQueryVariables = Exact<{
  uuid?: InputMaybe<Scalars['UUID']>;
}>;


export type GetcustomerbyuuidQuery = { __typename?: 'Query', getCustomer?: { __typename?: 'CustomerType', id: string, uuid: any, firstName: string, createdAt: any, lastName: string, email: string, phoneNumber?: string | null, notes?: string | null, lastTenOrders?: Array<{ __typename?: 'OrderType', id: string, updatedAt: any, status: OrderOrderStatusChoices, totalPrice: any, lines: Array<{ __typename?: 'OrderLineType', uuid: any }> } | null> | null, addressSet: Array<{ __typename?: 'AddressType', id: string, uuid: any, postalCode: string, streetAddress: string, city: string, addressType?: string | null, state?: string | null, country?: { __typename?: 'Country', name?: string | null } | null }> } | null };

export type DeletecustomerMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeletecustomerMutation = { __typename?: 'Mutation', deleteCustomer?: { __typename?: 'DeleteCustomer', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type UpdatecustomerMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: CustomerInput;
}>;


export type UpdatecustomerMutation = { __typename?: 'Mutation', updateCustomer?: { __typename?: 'UpdateCustomer', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any } | null } | null };

export type CreatecustomerMutationVariables = Exact<{
  input: CustomerInput;
}>;


export type CreatecustomerMutation = { __typename?: 'Mutation', createCustomer?: { __typename?: 'CreateCustomer', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any } | null } | null };

export type GetallcustomersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallcustomersQuery = { __typename?: 'Query', getCustomers?: Array<{ __typename?: 'CustomerType', id: string, firstName: string, lastName: string, phoneNumber?: string | null, email: string, uuid: any, lastOrder?: { __typename?: 'OrderType', id: string, totalPrice: any, updatedAt: any } | null, addressSet: Array<{ __typename?: 'AddressType', id: string, postalCode: string, country?: { __typename?: 'Country', name?: string | null } | null }> } | null> | null };

export type GethomeQueryVariables = Exact<{ [key: string]: never; }>;


export type GethomeQuery = { __typename?: 'Query', allOrders?: Array<{ __typename?: 'OrderType', id: string, uuid: any, number: string, currency: string, updatedAt: any, status: OrderOrderStatusChoices, customer?: { __typename?: 'CustomerType', id: string, uuid: any, firstName: string, lastName: string } | null, orderSet: Array<{ __typename?: 'OrderType', id: string }>, payments: Array<{ __typename?: 'PaymentType', total: any }> }> | null };

export type CreatecollectionproductMutationVariables = Exact<{
  input: CollectionProductInput;
}>;


export type CreatecollectionproductMutation = { __typename?: 'Mutation', createCollectionProduct?: { __typename?: 'CreateCollectionProduct', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, collectionProduct?: { __typename?: 'CollectionProductType', id: string, uuid: any, collection: { __typename?: 'CollectionType', id: string, name: string }, product: { __typename?: 'ProductGraphqlType', name: string, uuid: any, price?: number | null, id: string } } | null } | null };

export type DeletecollectionproductMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeletecollectionproductMutation = { __typename?: 'Mutation', deleteCollectionProduct?: { __typename?: 'DeleteCollectionProduct', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type GetproductsbycollectionuuidQueryVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type GetproductsbycollectionuuidQuery = { __typename?: 'Query', selectProducts?: Array<{ __typename?: 'ProductGraphqlType', id: string, uuid: any, name: string }> | null, getCollection?: { __typename?: 'CollectionType', collectionproduct: Array<{ __typename?: 'CollectionProductType', uuid: any, product: { __typename?: 'ProductGraphqlType', id: string } }> } | null };

export type DeleteproductmediaMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteproductmediaMutation = { __typename?: 'Mutation', deleteProductMedia?: { __typename?: 'DeleteProductMedia', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type CreateproductmediaMutationVariables = Exact<{
  input: ProductMediaInput;
}>;


export type CreateproductmediaMutation = { __typename?: 'Mutation', createProductMedia?: { __typename?: 'CreateProductMedia', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, productMedia?: { __typename?: 'ProductMediaGraphql', id: string, uuid: any, product?: { __typename?: 'ProductGraphqlType', id: string, uuid: any } | null } | null } | null };

export type GetcategoriesandcollectionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetcategoriesandcollectionsQuery = { __typename?: 'Query', allCategories?: Array<{ __typename?: 'CategoryType', name: string, id: string }> | null, allCollection?: Array<{ __typename?: 'CollectionType', id: string, name: string }> | null, types?: { __typename?: '__Type', enumValues?: Array<{ __typename?: '__EnumValue', name: string, description?: string | null }> | null } | null, units?: { __typename?: '__Type', enumValues?: Array<{ __typename?: '__EnumValue', name: string, description?: string | null }> | null } | null };

export type CreateattributeMutationVariables = Exact<{
  input: AttributeInput;
}>;


export type CreateattributeMutation = { __typename?: 'Mutation', createAttribute?: { __typename?: 'CreateAttribute', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, attribute?: { __typename?: 'AttributeType', id: string, name: string } | null } | null };

export type GetallattributesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallattributesQuery = { __typename?: 'Query', allAttributes?: Array<{ __typename?: 'AttributeType', id: string, name: string, values: Array<{ __typename?: 'AttributeValueType', id: string, value: string }> }> | null };

export type CreateattributevalueMutationVariables = Exact<{
  input: AttributeValueInput;
}>;


export type CreateattributevalueMutation = { __typename?: 'Mutation', createAttributeValue?: { __typename?: 'CreateAttributeValue', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, attributeValue?: { __typename?: 'AttributeValueType', id: string, value: string } | null } | null };

export type GetproductvariantsQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetproductvariantsQuery = { __typename?: 'Query', getProduct?: { __typename?: 'ProductGraphqlType', id: string, uuid: any, variants: Array<{ __typename?: 'ProductVariantType', id: string, extraPrice: number, attributeValues: Array<{ __typename?: 'AttributeValueType', value: string }>, media: Array<{ __typename?: 'ProductMediaGraphql', image?: string | null }> }> } | null };

export type UpdateproductattributelineMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: ProductAttributeLineInput;
}>;


export type UpdateproductattributelineMutation = { __typename?: 'Mutation', updateProductAttributeLine?: { __typename?: 'UpdateProductAttributeLine', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, productAttributeLine?: { __typename?: 'ProductAttributeLineType', id: string } | null } | null };

export type UpdateproductvariantMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: ProductVariantInput;
}>;


export type UpdateproductvariantMutation = { __typename?: 'Mutation', updateProductVariant?: { __typename?: 'UpdateProductVariant', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, productVariant?: { __typename?: 'ProductVariantType', id: string } | null } | null };

export type GetuserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetuserQuery = { __typename?: 'Query', myUserInfo?: { __typename?: 'UserType', id: string, firstName: string, lastName: string, email: string, phoneNumber?: string | null, language?: string | null, uuid: any, timezone?: string | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any } | null, addressSet: Array<{ __typename?: 'AddressType', id: string, uuid: any, streetAddress: string, city: string, postalCode: string, countryArea: string, state?: string | null, country?: { __typename?: 'Country', name?: string | null } | null }> } | null };

export type UpdateuserMutationVariables = Exact<{
  user: UpdateUserInput;
}>;


export type UpdateuserMutation = { __typename?: 'Mutation', updateUser?: { __typename?: 'UpdateUserPayload', email?: string | null, firstName?: string | null, lastName?: string | null, phoneNumber?: string | null, ok?: boolean | null, clientMutationId?: string | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type GetallusersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallusersQuery = { __typename?: 'Query', getUsers?: Array<{ __typename?: 'UserType', id: string, firstName: string, lastName: string, dateJoined: any, email: string, phoneNumber?: string | null, phoneVerified: boolean, lastLogin?: any | null } | null> | null };

export type RefreshtokenMutationVariables = Exact<{
  input: Scalars['String'];
}>;


export type RefreshtokenMutation = { __typename?: 'Mutation', refreshToken?: { __typename?: 'CustomRefresh', token: string, refreshToken: string } | null };

export type GetmeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetmeQuery = { __typename?: 'Query', myUserInfo?: { __typename?: 'UserType', id: string, firstName: string, lastName: string, phoneNumber?: string | null, email: string, uuid: any } | null };

export type CreatecategoryMutationVariables = Exact<{
  input: CategoryInput;
}>;


export type CreatecategoryMutation = { __typename?: 'Mutation', createCategory?: { __typename?: 'CreateCategory', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, category?: { __typename?: 'CategoryType', uuid: any, id: string, name: string, description?: string | null, imagekitUrl: string, productSet: Array<{ __typename?: 'ProductGraphqlType', id: string }>, children: Array<{ __typename?: 'CategoryType', id: string }> } | null } | null };

export type GetallcategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallcategoriesQuery = { __typename?: 'Query', allCategories?: Array<{ __typename?: 'CategoryType', id: string, uuid: any, name: string, imagekitUrl: string, imageAlt: string, productSet: Array<{ __typename?: 'ProductGraphqlType', id: string }>, children: Array<{ __typename?: 'CategoryType', id: string }> }> | null };

export type DeletecategoryMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeletecategoryMutation = { __typename?: 'Mutation', deleteCategory?: { __typename?: 'DeleteCategory', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type UpdatecategoryMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: CategoryInput;
}>;


export type UpdatecategoryMutation = { __typename?: 'Mutation', updateCategory?: { __typename?: 'UpdateCategory', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, category?: { __typename?: 'CategoryType', id: string, uuid: any, imagekitUrl: string, productSet: Array<{ __typename?: 'ProductGraphqlType', id: string }>, children: Array<{ __typename?: 'CategoryType', id: string }> } | null } | null };

export type GetcategorybyuuidQueryVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type GetcategorybyuuidQuery = { __typename?: 'Query', getCategory?: { __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string, imagekitUrl: string, imageAlt: string, description?: string | null, seoDescription?: string | null, seoTitle?: string | null, parent?: { __typename?: 'CategoryType', id: string } | null, productSet: Array<{ __typename?: 'ProductGraphqlType', id: string, name: string, stock: number, category?: { __typename?: 'CategoryType', id: string, name: string } | null }>, children: Array<{ __typename?: 'CategoryType', id: string, name: string, children: Array<{ __typename?: 'CategoryType', id: string }>, productSet: Array<{ __typename?: 'ProductGraphqlType', id: string }> }> } | null };

export type GetallcollectionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallcollectionsQuery = { __typename?: 'Query', allCollection?: Array<{ __typename?: 'CollectionType', id: string, name: string, uuid: any, products: Array<{ __typename?: 'ProductGraphqlType', id: string }> }> | null };

export type DeletecollectionMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeletecollectionMutation = { __typename?: 'Mutation', deleteCollection?: { __typename?: 'DeleteCollection', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string, field: string } | null> | null } | null };

export type CreatecollectionMutationVariables = Exact<{
  input: CollectionInput;
}>;


export type CreatecollectionMutation = { __typename?: 'Mutation', createCollection?: { __typename?: 'CreateCollection', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, collection?: { __typename?: 'CollectionType', id: string } | null } | null };

export type UpdatecollectionMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: CollectionInput;
}>;


export type UpdatecollectionMutation = { __typename?: 'Mutation', updateCollection?: { __typename?: 'UpdateCollection', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, collection?: { __typename?: 'CollectionType', id: string, uuid: any } | null } | null };

export type GetcollectionbyuuidQueryVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type GetcollectionbyuuidQuery = { __typename?: 'Query', getCollection?: { __typename?: 'CollectionType', id: string, name: string, uuid: any, imagekitUrl: string, description?: string | null } | null };

export type CreateaddressMutationVariables = Exact<{
  input: AddressInput;
}>;


export type CreateaddressMutation = { __typename?: 'Mutation', createAddress?: { __typename?: 'CreateAddress', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, address?: { __typename?: 'AddressType', id: string, uuid: any, addressType?: string | null } | null } | null };

export type UpdateaddressMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  AddressInput: AddressInput;
}>;


export type UpdateaddressMutation = { __typename?: 'Mutation', updateAddress?: { __typename?: 'UpdateAddress', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string, field: string } | null> | null, address?: { __typename?: 'AddressType', id: string, uuid: any, addressType?: string | null } | null } | null };

export type DeleteaddressMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteaddressMutation = { __typename?: 'Mutation', deleteAddress?: { __typename?: 'DeleteAddress', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type GetstoreQueryVariables = Exact<{ [key: string]: never; }>;


export type GetstoreQuery = { __typename?: 'Query', getStoreInfo?: { __typename?: 'StoreType', id: string, name?: string | null, city?: string | null, phoneNumber?: string | null, state?: string | null, storeCurrency?: string | null, openingHour?: any | null, closingHour?: any | null, timezone?: string | null, uuid: any, businessEmail?: string | null, dateFormat?: string | null, postalZipCode?: string | null, street?: string | null, imagekitFaviconUrl: string, whatsappUrl?: string | null, homepageTexts?: Array<string> | null, homepageBannerImagekitUrl: string, tiktokUrl?: string | null, instagramUrl?: string | null, twitterUrl?: string | null, facebookUrl?: string | null, youtubeUrl?: string | null, imagekitLogoUrl: string, brandColor?: string | null, country?: { __typename?: 'Country', name?: string | null } | null } | null };

export type GetorderbyuuidQueryVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type GetorderbyuuidQuery = { __typename?: 'Query', getOrder?: { __typename?: 'OrderType', id: string, uuid: any, totalPrice: any, number: string, currency: string, updatedAt: any, status: OrderOrderStatusChoices, customer?: { __typename?: 'CustomerType', id: string, uuid: any, firstName: string, lastName: string, phoneNumber?: string | null } | null, payments: Array<{ __typename?: 'PaymentType', total: any }>, lines: Array<{ __typename?: 'OrderLineType', priceSubtotal: any, uuid: any, taxRate: any, quantity: number, unitPrice: any, discount: any, product?: { __typename?: 'ProductGraphqlType', name: string, id: string, media: Array<{ __typename?: 'ProductMediaGraphql', imagekitUrl: string }> } | null }>, shippingAddress?: { __typename?: 'AddressType', id: string, uuid: any, streetAddress: string, city: string, postalCode: string, state?: string | null, addressLine?: string | null, country?: { __typename?: 'Country', name?: string | null } | null, user?: { __typename?: 'UserType', firstName: string, lastName: string, email: string, phoneNumber?: string | null } | null } | null } | null };

export type GetallordersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallordersQuery = { __typename?: 'Query', allOrders?: Array<{ __typename?: 'OrderType', id: string, uuid: any, number: string, totalPrice: any, currency: string, updatedAt: any, status: OrderOrderStatusChoices, customer?: { __typename?: 'CustomerType', id: string, uuid: any, firstName: string, lastName: string } | null, lines: Array<{ __typename?: 'OrderLineType', uuid: any }>, payments: Array<{ __typename?: 'PaymentType', total: any }> }> | null };

export type UpdateorderMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: OrderInput;
}>;


export type UpdateorderMutation = { __typename?: 'Mutation', updateOrder?: { __typename?: 'UpdateOrder', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, order?: { __typename?: 'OrderType', id: string, uuid: any } | null } | null };

export type DeleteorderMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteorderMutation = { __typename?: 'Mutation', deleteOrder?: { __typename?: 'DeleteOrder', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type CreateproductMutationVariables = Exact<{
  input: ProductInput;
}>;


export type CreateproductMutation = { __typename?: 'Mutation', createProduct?: { __typename?: 'CreateProduct', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, product?: { __typename?: 'ProductGraphqlType', id: string, uuid: any } | null } | null };

export type GetallproductsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetallproductsQuery = { __typename?: 'Query', allProducts?: Array<{ __typename?: 'ProductGraphqlType', id: string, name: string, uuid: any, price?: number | null, image?: string | null, sku?: string | null, stock: number, category?: { __typename?: 'CategoryType', name: string } | null }> | null };

export type DeleteproductMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteproductMutation = { __typename?: 'Mutation', deleteProduct?: { __typename?: 'DeleteProduct', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string, field: string } | null> | null } | null };

export type UpdateproductMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: ProductInput;
}>;


export type UpdateproductMutation = { __typename?: 'Mutation', updateProduct?: { __typename?: 'UpdateProduct', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, product?: { __typename?: 'ProductGraphqlType', id: string } | null } | null };

export type GetproductbyuuidQueryVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type GetproductbyuuidQuery = { __typename?: 'Query', getProduct?: { __typename?: 'ProductGraphqlType', id: string, uuid: any, seoTitle?: string | null, seoDescription?: string | null, name: string, description?: string | null, slug: string, price?: number | null, type: ProductProductTypeChoices, sku?: string | null, stock: number, image?: string | null, collectionproduct: Array<{ __typename?: 'CollectionProductType', id: string, uuid: any, collection: { __typename?: 'CollectionType', id: string, name: string } }>, category?: { __typename?: 'CategoryType', id: string, name: string } | null, tags: Array<{ __typename?: 'TagType', id: string, tag: string }>, media: Array<{ __typename?: 'ProductMediaGraphql', uuid: any, imagekitUrl: string }>, productattributeline?: { __typename?: 'ProductAttributeLineType', id: string, attributeValues: Array<{ __typename?: 'AttributeValueType', id: string, value: string, attribute: { __typename?: 'AttributeType', id: string, name: string } }> } | null } | null, allAttributes?: Array<{ __typename?: 'AttributeType', id: string, name: string, values: Array<{ __typename?: 'AttributeValueType', id: string, value: string }> }> | null };

export type CreateproductattributelineMutationVariables = Exact<{
  input: ProductAttributeLineInput;
}>;


export type CreateproductattributelineMutation = { __typename?: 'Mutation', createProductAttributeLine?: { __typename?: 'CreateProductAttributeLine', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, productAttributeLine?: { __typename?: 'ProductAttributeLineType', id: string } | null } | null };

export type UpdatestoreMutationVariables = Exact<{
  storeId: Scalars['UUID'];
  input: UpdateStoreInput;
}>;


export type UpdatestoreMutation = { __typename?: 'Mutation', updateStore?: { __typename?: 'UpdateStore', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type CreatepayoutMutationVariables = Exact<{
  input: PayoutInput;
}>;


export type CreatepayoutMutation = { __typename?: 'Mutation', createPayout?: { __typename?: 'CreatePayout', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, payout?: { __typename?: 'PayoutType', uuid: any, accountHolderName?: string | null } | null } | null };

export type UpdatepayoutMutationVariables = Exact<{
  input: PayoutInput;
  uuid: Scalars['UUID'];
}>;


export type UpdatepayoutMutation = { __typename?: 'Mutation', updatePayout?: { __typename?: 'UpdatePayout', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, payout?: { __typename?: 'PayoutType', uuid: any, accountHolderName?: string | null } | null } | null };

export type GetpayoutQueryVariables = Exact<{ [key: string]: never; }>;


export type GetpayoutQuery = { __typename?: 'Query', getPayouts?: Array<{ __typename?: 'PayoutType', accountBankCode?: string | null, accountNumber?: string | null, accountBankName?: string | null, accountCountry?: PaymentPayoutAccountCountryChoices | null, accountCurrency?: string | null, accountHolderName?: string | null, uuid: any }> | null };

export type CreateshippingoptionMutationVariables = Exact<{
  shipping: ShippingInput;
}>;


export type CreateshippingoptionMutation = { __typename?: 'Mutation', createShipping?: { __typename?: 'CreateShipping', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string } | null> | null, shipping?: { __typename?: 'ShippingType', name: string, uuid: any, shippingType: ShippingShippingShippingTypeChoices } | null } | null };

export type UpdateshippingoptionMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  shipping: ShippingInput;
}>;


export type UpdateshippingoptionMutation = { __typename?: 'Mutation', updateShipping?: { __typename?: 'UpdateShipping', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string } | null> | null, shipping?: { __typename?: 'ShippingType', name: string, uuid: any, visibleOnCheckout: boolean, price?: number | null, description?: string | null, shippingType: ShippingShippingShippingTypeChoices } | null } | null };

export type DeleteshippingoptionMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteshippingoptionMutation = { __typename?: 'Mutation', deleteShipping?: { __typename?: 'DeleteShipping', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string } | null> | null } | null };

export type GetshippingoptionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetshippingoptionsQuery = { __typename?: 'Query', allShipping?: Array<{ __typename?: 'ShippingType', name: string, uuid: any, description?: string | null, price?: number | null, shippingType: ShippingShippingShippingTypeChoices, visibleOnCheckout: boolean }> | null };

export type UpdatepasswordMutationVariables = Exact<{
  currentPassword: Scalars['String'];
  newPassword: Scalars['String'];
}>;


export type UpdatepasswordMutation = { __typename?: 'Mutation', changePassword?: { __typename?: 'ChangePassword', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', messages: string } | null> | null } | null };

export type GettimezoneslanguagescountriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GettimezoneslanguagescountriesQuery = { __typename?: 'Query', getTimezones?: Array<{ __typename?: 'OptionType', label?: string | null, value?: string | null } | null> | null, getLanguages?: Array<{ __typename?: 'OptionType', label?: string | null, value?: string | null } | null> | null, getCountries?: Array<{ __typename?: 'Country', code?: string | null, name?: string | null } | null> | null };


export const GetcustomerbyuuidDocument = gql`
    query GETCUSTOMERBYUUID($uuid: UUID) {
  getCustomer(uuid: $uuid) {
    id
    uuid
    firstName
    createdAt
    lastName
    lastTenOrders {
      id
      updatedAt
      lines {
        uuid
      }
      status
      totalPrice
    }
    email
    phoneNumber
    notes
    addressSet {
      id
      uuid
      postalCode
      streetAddress
      city
      country {
        name
      }
      addressType
      state
    }
    phoneNumber
  }
}
    `;

/**
 * __useGetcustomerbyuuidQuery__
 *
 * To run a query within a React component, call `useGetcustomerbyuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetcustomerbyuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetcustomerbyuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetcustomerbyuuidQuery(baseOptions?: Apollo.QueryHookOptions<GetcustomerbyuuidQuery, GetcustomerbyuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetcustomerbyuuidQuery, GetcustomerbyuuidQueryVariables>(GetcustomerbyuuidDocument, options);
      }
export function useGetcustomerbyuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetcustomerbyuuidQuery, GetcustomerbyuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetcustomerbyuuidQuery, GetcustomerbyuuidQueryVariables>(GetcustomerbyuuidDocument, options);
        }
export type GetcustomerbyuuidQueryHookResult = ReturnType<typeof useGetcustomerbyuuidQuery>;
export type GetcustomerbyuuidLazyQueryHookResult = ReturnType<typeof useGetcustomerbyuuidLazyQuery>;
export type GetcustomerbyuuidQueryResult = Apollo.QueryResult<GetcustomerbyuuidQuery, GetcustomerbyuuidQueryVariables>;
export const DeletecustomerDocument = gql`
    mutation DELETECUSTOMER($uuid: UUID!) {
  deleteCustomer(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeletecustomerMutationFn = Apollo.MutationFunction<DeletecustomerMutation, DeletecustomerMutationVariables>;

/**
 * __useDeletecustomerMutation__
 *
 * To run a mutation, you first call `useDeletecustomerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletecustomerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletecustomerMutation, { data, loading, error }] = useDeletecustomerMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeletecustomerMutation(baseOptions?: Apollo.MutationHookOptions<DeletecustomerMutation, DeletecustomerMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletecustomerMutation, DeletecustomerMutationVariables>(DeletecustomerDocument, options);
      }
export type DeletecustomerMutationHookResult = ReturnType<typeof useDeletecustomerMutation>;
export type DeletecustomerMutationResult = Apollo.MutationResult<DeletecustomerMutation>;
export type DeletecustomerMutationOptions = Apollo.BaseMutationOptions<DeletecustomerMutation, DeletecustomerMutationVariables>;
export const UpdatecustomerDocument = gql`
    mutation UPDATECUSTOMER($uuid: UUID!, $input: CustomerInput!) {
  updateCustomer(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    customer {
      id
      uuid
    }
  }
}
    `;
export type UpdatecustomerMutationFn = Apollo.MutationFunction<UpdatecustomerMutation, UpdatecustomerMutationVariables>;

/**
 * __useUpdatecustomerMutation__
 *
 * To run a mutation, you first call `useUpdatecustomerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatecustomerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatecustomerMutation, { data, loading, error }] = useUpdatecustomerMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatecustomerMutation(baseOptions?: Apollo.MutationHookOptions<UpdatecustomerMutation, UpdatecustomerMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatecustomerMutation, UpdatecustomerMutationVariables>(UpdatecustomerDocument, options);
      }
export type UpdatecustomerMutationHookResult = ReturnType<typeof useUpdatecustomerMutation>;
export type UpdatecustomerMutationResult = Apollo.MutationResult<UpdatecustomerMutation>;
export type UpdatecustomerMutationOptions = Apollo.BaseMutationOptions<UpdatecustomerMutation, UpdatecustomerMutationVariables>;
export const CreatecustomerDocument = gql`
    mutation CREATECUSTOMER($input: CustomerInput!) {
  createCustomer(input: $input) {
    ok
    errors {
      field
      messages
    }
    customer {
      id
      uuid
    }
  }
}
    `;
export type CreatecustomerMutationFn = Apollo.MutationFunction<CreatecustomerMutation, CreatecustomerMutationVariables>;

/**
 * __useCreatecustomerMutation__
 *
 * To run a mutation, you first call `useCreatecustomerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatecustomerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createcustomerMutation, { data, loading, error }] = useCreatecustomerMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatecustomerMutation(baseOptions?: Apollo.MutationHookOptions<CreatecustomerMutation, CreatecustomerMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatecustomerMutation, CreatecustomerMutationVariables>(CreatecustomerDocument, options);
      }
export type CreatecustomerMutationHookResult = ReturnType<typeof useCreatecustomerMutation>;
export type CreatecustomerMutationResult = Apollo.MutationResult<CreatecustomerMutation>;
export type CreatecustomerMutationOptions = Apollo.BaseMutationOptions<CreatecustomerMutation, CreatecustomerMutationVariables>;
export const GetallcustomersDocument = gql`
    query GETALLCUSTOMERS {
  getCustomers {
    id
    firstName
    lastName
    phoneNumber
    email
    uuid
    lastOrder {
      id
      totalPrice
      updatedAt
    }
    addressSet {
      id
      postalCode
      country {
        name
      }
    }
  }
}
    `;

/**
 * __useGetallcustomersQuery__
 *
 * To run a query within a React component, call `useGetallcustomersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallcustomersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallcustomersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallcustomersQuery(baseOptions?: Apollo.QueryHookOptions<GetallcustomersQuery, GetallcustomersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallcustomersQuery, GetallcustomersQueryVariables>(GetallcustomersDocument, options);
      }
export function useGetallcustomersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallcustomersQuery, GetallcustomersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallcustomersQuery, GetallcustomersQueryVariables>(GetallcustomersDocument, options);
        }
export type GetallcustomersQueryHookResult = ReturnType<typeof useGetallcustomersQuery>;
export type GetallcustomersLazyQueryHookResult = ReturnType<typeof useGetallcustomersLazyQuery>;
export type GetallcustomersQueryResult = Apollo.QueryResult<GetallcustomersQuery, GetallcustomersQueryVariables>;
export const GethomeDocument = gql`
    query GETHOME {
  allOrders {
    id
    uuid
    number
    currency
    customer {
      id
      uuid
      firstName
      lastName
    }
    orderSet {
      id
    }
    updatedAt
    payments {
      total
    }
    status
  }
}
    `;

/**
 * __useGethomeQuery__
 *
 * To run a query within a React component, call `useGethomeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGethomeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGethomeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGethomeQuery(baseOptions?: Apollo.QueryHookOptions<GethomeQuery, GethomeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GethomeQuery, GethomeQueryVariables>(GethomeDocument, options);
      }
export function useGethomeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GethomeQuery, GethomeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GethomeQuery, GethomeQueryVariables>(GethomeDocument, options);
        }
export type GethomeQueryHookResult = ReturnType<typeof useGethomeQuery>;
export type GethomeLazyQueryHookResult = ReturnType<typeof useGethomeLazyQuery>;
export type GethomeQueryResult = Apollo.QueryResult<GethomeQuery, GethomeQueryVariables>;
export const CreatecollectionproductDocument = gql`
    mutation CREATECOLLECTIONPRODUCT($input: CollectionProductInput!) {
  createCollectionProduct(input: $input) {
    ok
    errors {
      field
      messages
    }
    collectionProduct {
      id
      uuid
      collection {
        id
        name
      }
      product {
        name
        uuid
        price
        id
      }
    }
  }
}
    `;
export type CreatecollectionproductMutationFn = Apollo.MutationFunction<CreatecollectionproductMutation, CreatecollectionproductMutationVariables>;

/**
 * __useCreatecollectionproductMutation__
 *
 * To run a mutation, you first call `useCreatecollectionproductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatecollectionproductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createcollectionproductMutation, { data, loading, error }] = useCreatecollectionproductMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatecollectionproductMutation(baseOptions?: Apollo.MutationHookOptions<CreatecollectionproductMutation, CreatecollectionproductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatecollectionproductMutation, CreatecollectionproductMutationVariables>(CreatecollectionproductDocument, options);
      }
export type CreatecollectionproductMutationHookResult = ReturnType<typeof useCreatecollectionproductMutation>;
export type CreatecollectionproductMutationResult = Apollo.MutationResult<CreatecollectionproductMutation>;
export type CreatecollectionproductMutationOptions = Apollo.BaseMutationOptions<CreatecollectionproductMutation, CreatecollectionproductMutationVariables>;
export const DeletecollectionproductDocument = gql`
    mutation DELETECOLLECTIONPRODUCT($uuid: UUID!) {
  deleteCollectionProduct(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeletecollectionproductMutationFn = Apollo.MutationFunction<DeletecollectionproductMutation, DeletecollectionproductMutationVariables>;

/**
 * __useDeletecollectionproductMutation__
 *
 * To run a mutation, you first call `useDeletecollectionproductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletecollectionproductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletecollectionproductMutation, { data, loading, error }] = useDeletecollectionproductMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeletecollectionproductMutation(baseOptions?: Apollo.MutationHookOptions<DeletecollectionproductMutation, DeletecollectionproductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletecollectionproductMutation, DeletecollectionproductMutationVariables>(DeletecollectionproductDocument, options);
      }
export type DeletecollectionproductMutationHookResult = ReturnType<typeof useDeletecollectionproductMutation>;
export type DeletecollectionproductMutationResult = Apollo.MutationResult<DeletecollectionproductMutation>;
export type DeletecollectionproductMutationOptions = Apollo.BaseMutationOptions<DeletecollectionproductMutation, DeletecollectionproductMutationVariables>;
export const GetproductsbycollectionuuidDocument = gql`
    query GETPRODUCTSBYCOLLECTIONUUID($uuid: UUID!) {
  selectProducts: allProducts {
    id
    uuid
    name
  }
  getCollection(uuid: $uuid) {
    collectionproduct {
      uuid
      product {
        id
      }
    }
  }
}
    `;

/**
 * __useGetproductsbycollectionuuidQuery__
 *
 * To run a query within a React component, call `useGetproductsbycollectionuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetproductsbycollectionuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetproductsbycollectionuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetproductsbycollectionuuidQuery(baseOptions: Apollo.QueryHookOptions<GetproductsbycollectionuuidQuery, GetproductsbycollectionuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetproductsbycollectionuuidQuery, GetproductsbycollectionuuidQueryVariables>(GetproductsbycollectionuuidDocument, options);
      }
export function useGetproductsbycollectionuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetproductsbycollectionuuidQuery, GetproductsbycollectionuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetproductsbycollectionuuidQuery, GetproductsbycollectionuuidQueryVariables>(GetproductsbycollectionuuidDocument, options);
        }
export type GetproductsbycollectionuuidQueryHookResult = ReturnType<typeof useGetproductsbycollectionuuidQuery>;
export type GetproductsbycollectionuuidLazyQueryHookResult = ReturnType<typeof useGetproductsbycollectionuuidLazyQuery>;
export type GetproductsbycollectionuuidQueryResult = Apollo.QueryResult<GetproductsbycollectionuuidQuery, GetproductsbycollectionuuidQueryVariables>;
export const DeleteproductmediaDocument = gql`
    mutation DELETEPRODUCTMEDIA($uuid: UUID!) {
  deleteProductMedia(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeleteproductmediaMutationFn = Apollo.MutationFunction<DeleteproductmediaMutation, DeleteproductmediaMutationVariables>;

/**
 * __useDeleteproductmediaMutation__
 *
 * To run a mutation, you first call `useDeleteproductmediaMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteproductmediaMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteproductmediaMutation, { data, loading, error }] = useDeleteproductmediaMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteproductmediaMutation(baseOptions?: Apollo.MutationHookOptions<DeleteproductmediaMutation, DeleteproductmediaMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteproductmediaMutation, DeleteproductmediaMutationVariables>(DeleteproductmediaDocument, options);
      }
export type DeleteproductmediaMutationHookResult = ReturnType<typeof useDeleteproductmediaMutation>;
export type DeleteproductmediaMutationResult = Apollo.MutationResult<DeleteproductmediaMutation>;
export type DeleteproductmediaMutationOptions = Apollo.BaseMutationOptions<DeleteproductmediaMutation, DeleteproductmediaMutationVariables>;
export const CreateproductmediaDocument = gql`
    mutation CREATEPRODUCTMEDIA($input: ProductMediaInput!) {
  createProductMedia(input: $input) {
    ok
    errors {
      field
      messages
    }
    productMedia {
      id
      uuid
      product {
        id
        uuid
      }
    }
  }
}
    `;
export type CreateproductmediaMutationFn = Apollo.MutationFunction<CreateproductmediaMutation, CreateproductmediaMutationVariables>;

/**
 * __useCreateproductmediaMutation__
 *
 * To run a mutation, you first call `useCreateproductmediaMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateproductmediaMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createproductmediaMutation, { data, loading, error }] = useCreateproductmediaMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateproductmediaMutation(baseOptions?: Apollo.MutationHookOptions<CreateproductmediaMutation, CreateproductmediaMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateproductmediaMutation, CreateproductmediaMutationVariables>(CreateproductmediaDocument, options);
      }
export type CreateproductmediaMutationHookResult = ReturnType<typeof useCreateproductmediaMutation>;
export type CreateproductmediaMutationResult = Apollo.MutationResult<CreateproductmediaMutation>;
export type CreateproductmediaMutationOptions = Apollo.BaseMutationOptions<CreateproductmediaMutation, CreateproductmediaMutationVariables>;
export const GetcategoriesandcollectionsDocument = gql`
    query GETCATEGORIESANDCOLLECTIONS {
  allCategories {
    name
    id
  }
  allCollection {
    id
    name
  }
  types: __type(name: "ProductType") {
    enumValues {
      name
      description
    }
  }
  units: __type(name: "UnitsEnum") {
    enumValues {
      name
      description
    }
  }
}
    `;

/**
 * __useGetcategoriesandcollectionsQuery__
 *
 * To run a query within a React component, call `useGetcategoriesandcollectionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetcategoriesandcollectionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetcategoriesandcollectionsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetcategoriesandcollectionsQuery(baseOptions?: Apollo.QueryHookOptions<GetcategoriesandcollectionsQuery, GetcategoriesandcollectionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetcategoriesandcollectionsQuery, GetcategoriesandcollectionsQueryVariables>(GetcategoriesandcollectionsDocument, options);
      }
export function useGetcategoriesandcollectionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetcategoriesandcollectionsQuery, GetcategoriesandcollectionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetcategoriesandcollectionsQuery, GetcategoriesandcollectionsQueryVariables>(GetcategoriesandcollectionsDocument, options);
        }
export type GetcategoriesandcollectionsQueryHookResult = ReturnType<typeof useGetcategoriesandcollectionsQuery>;
export type GetcategoriesandcollectionsLazyQueryHookResult = ReturnType<typeof useGetcategoriesandcollectionsLazyQuery>;
export type GetcategoriesandcollectionsQueryResult = Apollo.QueryResult<GetcategoriesandcollectionsQuery, GetcategoriesandcollectionsQueryVariables>;
export const CreateattributeDocument = gql`
    mutation CREATEATTRIBUTE($input: AttributeInput!) {
  createAttribute(input: $input) {
    ok
    errors {
      field
      messages
    }
    attribute {
      id
      name
    }
  }
}
    `;
export type CreateattributeMutationFn = Apollo.MutationFunction<CreateattributeMutation, CreateattributeMutationVariables>;

/**
 * __useCreateattributeMutation__
 *
 * To run a mutation, you first call `useCreateattributeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateattributeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createattributeMutation, { data, loading, error }] = useCreateattributeMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateattributeMutation(baseOptions?: Apollo.MutationHookOptions<CreateattributeMutation, CreateattributeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateattributeMutation, CreateattributeMutationVariables>(CreateattributeDocument, options);
      }
export type CreateattributeMutationHookResult = ReturnType<typeof useCreateattributeMutation>;
export type CreateattributeMutationResult = Apollo.MutationResult<CreateattributeMutation>;
export type CreateattributeMutationOptions = Apollo.BaseMutationOptions<CreateattributeMutation, CreateattributeMutationVariables>;
export const GetallattributesDocument = gql`
    query GETALLATTRIBUTES {
  allAttributes {
    id
    name
    values {
      id
      value
    }
  }
}
    `;

/**
 * __useGetallattributesQuery__
 *
 * To run a query within a React component, call `useGetallattributesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallattributesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallattributesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallattributesQuery(baseOptions?: Apollo.QueryHookOptions<GetallattributesQuery, GetallattributesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallattributesQuery, GetallattributesQueryVariables>(GetallattributesDocument, options);
      }
export function useGetallattributesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallattributesQuery, GetallattributesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallattributesQuery, GetallattributesQueryVariables>(GetallattributesDocument, options);
        }
export type GetallattributesQueryHookResult = ReturnType<typeof useGetallattributesQuery>;
export type GetallattributesLazyQueryHookResult = ReturnType<typeof useGetallattributesLazyQuery>;
export type GetallattributesQueryResult = Apollo.QueryResult<GetallattributesQuery, GetallattributesQueryVariables>;
export const CreateattributevalueDocument = gql`
    mutation CREATEATTRIBUTEVALUE($input: AttributeValueInput!) {
  createAttributeValue(input: $input) {
    ok
    errors {
      field
      messages
    }
    attributeValue {
      id
      value
    }
  }
}
    `;
export type CreateattributevalueMutationFn = Apollo.MutationFunction<CreateattributevalueMutation, CreateattributevalueMutationVariables>;

/**
 * __useCreateattributevalueMutation__
 *
 * To run a mutation, you first call `useCreateattributevalueMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateattributevalueMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createattributevalueMutation, { data, loading, error }] = useCreateattributevalueMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateattributevalueMutation(baseOptions?: Apollo.MutationHookOptions<CreateattributevalueMutation, CreateattributevalueMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateattributevalueMutation, CreateattributevalueMutationVariables>(CreateattributevalueDocument, options);
      }
export type CreateattributevalueMutationHookResult = ReturnType<typeof useCreateattributevalueMutation>;
export type CreateattributevalueMutationResult = Apollo.MutationResult<CreateattributevalueMutation>;
export type CreateattributevalueMutationOptions = Apollo.BaseMutationOptions<CreateattributevalueMutation, CreateattributevalueMutationVariables>;
export const GetproductvariantsDocument = gql`
    query GETPRODUCTVARIANTS($id: ID!) {
  getProduct(id: $id) {
    id
    uuid
    variants {
      id
      extraPrice
      attributeValues {
        value
      }
      media {
        image
      }
    }
  }
}
    `;

/**
 * __useGetproductvariantsQuery__
 *
 * To run a query within a React component, call `useGetproductvariantsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetproductvariantsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetproductvariantsQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetproductvariantsQuery(baseOptions: Apollo.QueryHookOptions<GetproductvariantsQuery, GetproductvariantsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetproductvariantsQuery, GetproductvariantsQueryVariables>(GetproductvariantsDocument, options);
      }
export function useGetproductvariantsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetproductvariantsQuery, GetproductvariantsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetproductvariantsQuery, GetproductvariantsQueryVariables>(GetproductvariantsDocument, options);
        }
export type GetproductvariantsQueryHookResult = ReturnType<typeof useGetproductvariantsQuery>;
export type GetproductvariantsLazyQueryHookResult = ReturnType<typeof useGetproductvariantsLazyQuery>;
export type GetproductvariantsQueryResult = Apollo.QueryResult<GetproductvariantsQuery, GetproductvariantsQueryVariables>;
export const UpdateproductattributelineDocument = gql`
    mutation UPDATEPRODUCTATTRIBUTELINE($uuid: UUID!, $input: ProductAttributeLineInput!) {
  updateProductAttributeLine(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    productAttributeLine {
      id
    }
  }
}
    `;
export type UpdateproductattributelineMutationFn = Apollo.MutationFunction<UpdateproductattributelineMutation, UpdateproductattributelineMutationVariables>;

/**
 * __useUpdateproductattributelineMutation__
 *
 * To run a mutation, you first call `useUpdateproductattributelineMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateproductattributelineMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateproductattributelineMutation, { data, loading, error }] = useUpdateproductattributelineMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateproductattributelineMutation(baseOptions?: Apollo.MutationHookOptions<UpdateproductattributelineMutation, UpdateproductattributelineMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateproductattributelineMutation, UpdateproductattributelineMutationVariables>(UpdateproductattributelineDocument, options);
      }
export type UpdateproductattributelineMutationHookResult = ReturnType<typeof useUpdateproductattributelineMutation>;
export type UpdateproductattributelineMutationResult = Apollo.MutationResult<UpdateproductattributelineMutation>;
export type UpdateproductattributelineMutationOptions = Apollo.BaseMutationOptions<UpdateproductattributelineMutation, UpdateproductattributelineMutationVariables>;
export const UpdateproductvariantDocument = gql`
    mutation UPDATEPRODUCTVARIANT($uuid: UUID!, $input: ProductVariantInput!) {
  updateProductVariant(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    productVariant {
      id
    }
  }
}
    `;
export type UpdateproductvariantMutationFn = Apollo.MutationFunction<UpdateproductvariantMutation, UpdateproductvariantMutationVariables>;

/**
 * __useUpdateproductvariantMutation__
 *
 * To run a mutation, you first call `useUpdateproductvariantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateproductvariantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateproductvariantMutation, { data, loading, error }] = useUpdateproductvariantMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateproductvariantMutation(baseOptions?: Apollo.MutationHookOptions<UpdateproductvariantMutation, UpdateproductvariantMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateproductvariantMutation, UpdateproductvariantMutationVariables>(UpdateproductvariantDocument, options);
      }
export type UpdateproductvariantMutationHookResult = ReturnType<typeof useUpdateproductvariantMutation>;
export type UpdateproductvariantMutationResult = Apollo.MutationResult<UpdateproductvariantMutation>;
export type UpdateproductvariantMutationOptions = Apollo.BaseMutationOptions<UpdateproductvariantMutation, UpdateproductvariantMutationVariables>;
export const GetuserDocument = gql`
    query GETUSER {
  myUserInfo {
    id
    firstName
    lastName
    email
    phoneNumber
    language
    uuid
    customer {
      id
      uuid
    }
    timezone
    addressSet {
      id
      uuid
      country {
        name
      }
      streetAddress
      city
      postalCode
      countryArea
      state
    }
  }
}
    `;

/**
 * __useGetuserQuery__
 *
 * To run a query within a React component, call `useGetuserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetuserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetuserQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetuserQuery(baseOptions?: Apollo.QueryHookOptions<GetuserQuery, GetuserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetuserQuery, GetuserQueryVariables>(GetuserDocument, options);
      }
export function useGetuserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetuserQuery, GetuserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetuserQuery, GetuserQueryVariables>(GetuserDocument, options);
        }
export type GetuserQueryHookResult = ReturnType<typeof useGetuserQuery>;
export type GetuserLazyQueryHookResult = ReturnType<typeof useGetuserLazyQuery>;
export type GetuserQueryResult = Apollo.QueryResult<GetuserQuery, GetuserQueryVariables>;
export const UpdateuserDocument = gql`
    mutation UPDATEUSER($user: UpdateUserInput!) {
  updateUser(input: $user) {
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
export type UpdateuserMutationFn = Apollo.MutationFunction<UpdateuserMutation, UpdateuserMutationVariables>;

/**
 * __useUpdateuserMutation__
 *
 * To run a mutation, you first call `useUpdateuserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateuserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateuserMutation, { data, loading, error }] = useUpdateuserMutation({
 *   variables: {
 *      user: // value for 'user'
 *   },
 * });
 */
export function useUpdateuserMutation(baseOptions?: Apollo.MutationHookOptions<UpdateuserMutation, UpdateuserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateuserMutation, UpdateuserMutationVariables>(UpdateuserDocument, options);
      }
export type UpdateuserMutationHookResult = ReturnType<typeof useUpdateuserMutation>;
export type UpdateuserMutationResult = Apollo.MutationResult<UpdateuserMutation>;
export type UpdateuserMutationOptions = Apollo.BaseMutationOptions<UpdateuserMutation, UpdateuserMutationVariables>;
export const GetallusersDocument = gql`
    query GETALLUSERS {
  getUsers {
    id
    firstName
    lastName
    dateJoined
    email
    phoneNumber
    phoneVerified
    lastLogin
  }
}
    `;

/**
 * __useGetallusersQuery__
 *
 * To run a query within a React component, call `useGetallusersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallusersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallusersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallusersQuery(baseOptions?: Apollo.QueryHookOptions<GetallusersQuery, GetallusersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallusersQuery, GetallusersQueryVariables>(GetallusersDocument, options);
      }
export function useGetallusersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallusersQuery, GetallusersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallusersQuery, GetallusersQueryVariables>(GetallusersDocument, options);
        }
export type GetallusersQueryHookResult = ReturnType<typeof useGetallusersQuery>;
export type GetallusersLazyQueryHookResult = ReturnType<typeof useGetallusersLazyQuery>;
export type GetallusersQueryResult = Apollo.QueryResult<GetallusersQuery, GetallusersQueryVariables>;
export const RefreshtokenDocument = gql`
    mutation REFRESHTOKEN($input: String!) {
  refreshToken(refreshToken: $input) {
    token
    refreshToken
  }
}
    `;
export type RefreshtokenMutationFn = Apollo.MutationFunction<RefreshtokenMutation, RefreshtokenMutationVariables>;

/**
 * __useRefreshtokenMutation__
 *
 * To run a mutation, you first call `useRefreshtokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshtokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshtokenMutation, { data, loading, error }] = useRefreshtokenMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRefreshtokenMutation(baseOptions?: Apollo.MutationHookOptions<RefreshtokenMutation, RefreshtokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RefreshtokenMutation, RefreshtokenMutationVariables>(RefreshtokenDocument, options);
      }
export type RefreshtokenMutationHookResult = ReturnType<typeof useRefreshtokenMutation>;
export type RefreshtokenMutationResult = Apollo.MutationResult<RefreshtokenMutation>;
export type RefreshtokenMutationOptions = Apollo.BaseMutationOptions<RefreshtokenMutation, RefreshtokenMutationVariables>;

export type ExchangeauthcodeMutationVariables = Exact<{
  code: Scalars['String'];
}>;

export type ExchangeauthcodeMutation = { __typename?: 'Mutation', exchangeAuthCode?: { __typename?: 'ExchangeAuthCode', token: string, refreshToken: string } | null };

export const ExchangeauthcodeDocument = gql`
    mutation EXCHANGEAUTHCODE($code: String!) {
  exchangeAuthCode(code: $code) {
    token
    refreshToken
  }
}
    `;
export type ExchangeauthcodeMutationFn = Apollo.MutationFunction<ExchangeauthcodeMutation, ExchangeauthcodeMutationVariables>;

export function useExchangeauthcodeMutation(baseOptions?: Apollo.MutationHookOptions<ExchangeauthcodeMutation, ExchangeauthcodeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ExchangeauthcodeMutation, ExchangeauthcodeMutationVariables>(ExchangeauthcodeDocument, options);
      }
export type ExchangeauthcodeMutationHookResult = ReturnType<typeof useExchangeauthcodeMutation>;
export type ExchangeauthcodeMutationResult = Apollo.MutationResult<ExchangeauthcodeMutation>;
export type ExchangeauthcodeMutationOptions = Apollo.BaseMutationOptions<ExchangeauthcodeMutation, ExchangeauthcodeMutationVariables>;
export const GetmeDocument = gql`
    query GETME {
  myUserInfo {
    id
    firstName
    lastName
    phoneNumber
    email
    uuid
  }
}
    `;

/**
 * __useGetmeQuery__
 *
 * To run a query within a React component, call `useGetmeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetmeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetmeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetmeQuery(baseOptions?: Apollo.QueryHookOptions<GetmeQuery, GetmeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetmeQuery, GetmeQueryVariables>(GetmeDocument, options);
      }
export function useGetmeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetmeQuery, GetmeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetmeQuery, GetmeQueryVariables>(GetmeDocument, options);
        }
export type GetmeQueryHookResult = ReturnType<typeof useGetmeQuery>;
export type GetmeLazyQueryHookResult = ReturnType<typeof useGetmeLazyQuery>;
export type GetmeQueryResult = Apollo.QueryResult<GetmeQuery, GetmeQueryVariables>;
export const CreatecategoryDocument = gql`
    mutation CREATECATEGORY($input: CategoryInput!) {
  createCategory(input: $input) {
    ok
    errors {
      field
      messages
    }
    category {
      uuid
      id
      productSet {
        id
      }
      children {
        id
      }
      name
      description
      imagekitUrl
    }
  }
}
    `;
export type CreatecategoryMutationFn = Apollo.MutationFunction<CreatecategoryMutation, CreatecategoryMutationVariables>;

/**
 * __useCreatecategoryMutation__
 *
 * To run a mutation, you first call `useCreatecategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatecategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createcategoryMutation, { data, loading, error }] = useCreatecategoryMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatecategoryMutation(baseOptions?: Apollo.MutationHookOptions<CreatecategoryMutation, CreatecategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatecategoryMutation, CreatecategoryMutationVariables>(CreatecategoryDocument, options);
      }
export type CreatecategoryMutationHookResult = ReturnType<typeof useCreatecategoryMutation>;
export type CreatecategoryMutationResult = Apollo.MutationResult<CreatecategoryMutation>;
export type CreatecategoryMutationOptions = Apollo.BaseMutationOptions<CreatecategoryMutation, CreatecategoryMutationVariables>;
export const GetallcategoriesDocument = gql`
    query GETALLCATEGORIES {
  allCategories {
    id
    uuid
    name
    imagekitUrl
    imageAlt
    productSet {
      id
    }
    children {
      id
    }
  }
}
    `;

/**
 * __useGetallcategoriesQuery__
 *
 * To run a query within a React component, call `useGetallcategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallcategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallcategoriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallcategoriesQuery(baseOptions?: Apollo.QueryHookOptions<GetallcategoriesQuery, GetallcategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallcategoriesQuery, GetallcategoriesQueryVariables>(GetallcategoriesDocument, options);
      }
export function useGetallcategoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallcategoriesQuery, GetallcategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallcategoriesQuery, GetallcategoriesQueryVariables>(GetallcategoriesDocument, options);
        }
export type GetallcategoriesQueryHookResult = ReturnType<typeof useGetallcategoriesQuery>;
export type GetallcategoriesLazyQueryHookResult = ReturnType<typeof useGetallcategoriesLazyQuery>;
export type GetallcategoriesQueryResult = Apollo.QueryResult<GetallcategoriesQuery, GetallcategoriesQueryVariables>;
export const DeletecategoryDocument = gql`
    mutation DELETECATEGORY($uuid: UUID!) {
  deleteCategory(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeletecategoryMutationFn = Apollo.MutationFunction<DeletecategoryMutation, DeletecategoryMutationVariables>;

/**
 * __useDeletecategoryMutation__
 *
 * To run a mutation, you first call `useDeletecategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletecategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletecategoryMutation, { data, loading, error }] = useDeletecategoryMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeletecategoryMutation(baseOptions?: Apollo.MutationHookOptions<DeletecategoryMutation, DeletecategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletecategoryMutation, DeletecategoryMutationVariables>(DeletecategoryDocument, options);
      }
export type DeletecategoryMutationHookResult = ReturnType<typeof useDeletecategoryMutation>;
export type DeletecategoryMutationResult = Apollo.MutationResult<DeletecategoryMutation>;
export type DeletecategoryMutationOptions = Apollo.BaseMutationOptions<DeletecategoryMutation, DeletecategoryMutationVariables>;
export const UpdatecategoryDocument = gql`
    mutation UPDATECATEGORY($uuid: UUID!, $input: CategoryInput!) {
  updateCategory(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    category {
      id
      uuid
      imagekitUrl
      productSet {
        id
      }
      children {
        id
      }
    }
  }
}
    `;
export type UpdatecategoryMutationFn = Apollo.MutationFunction<UpdatecategoryMutation, UpdatecategoryMutationVariables>;

/**
 * __useUpdatecategoryMutation__
 *
 * To run a mutation, you first call `useUpdatecategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatecategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatecategoryMutation, { data, loading, error }] = useUpdatecategoryMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatecategoryMutation(baseOptions?: Apollo.MutationHookOptions<UpdatecategoryMutation, UpdatecategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatecategoryMutation, UpdatecategoryMutationVariables>(UpdatecategoryDocument, options);
      }
export type UpdatecategoryMutationHookResult = ReturnType<typeof useUpdatecategoryMutation>;
export type UpdatecategoryMutationResult = Apollo.MutationResult<UpdatecategoryMutation>;
export type UpdatecategoryMutationOptions = Apollo.BaseMutationOptions<UpdatecategoryMutation, UpdatecategoryMutationVariables>;
export const GetcategorybyuuidDocument = gql`
    query GETCATEGORYBYUUID($uuid: UUID!) {
  getCategory(uuid: $uuid) {
    id
    uuid
    name
    slug
    imagekitUrl
    imageAlt
    description
    seoDescription
    seoTitle
    parent {
      id
    }
    productSet {
      id
      name
      stock
      category {
        id
        name
      }
    }
    children {
      id
      name
      children {
        id
      }
      productSet {
        id
      }
    }
  }
}
    `;

/**
 * __useGetcategorybyuuidQuery__
 *
 * To run a query within a React component, call `useGetcategorybyuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetcategorybyuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetcategorybyuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetcategorybyuuidQuery(baseOptions: Apollo.QueryHookOptions<GetcategorybyuuidQuery, GetcategorybyuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetcategorybyuuidQuery, GetcategorybyuuidQueryVariables>(GetcategorybyuuidDocument, options);
      }
export function useGetcategorybyuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetcategorybyuuidQuery, GetcategorybyuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetcategorybyuuidQuery, GetcategorybyuuidQueryVariables>(GetcategorybyuuidDocument, options);
        }
export type GetcategorybyuuidQueryHookResult = ReturnType<typeof useGetcategorybyuuidQuery>;
export type GetcategorybyuuidLazyQueryHookResult = ReturnType<typeof useGetcategorybyuuidLazyQuery>;
export type GetcategorybyuuidQueryResult = Apollo.QueryResult<GetcategorybyuuidQuery, GetcategorybyuuidQueryVariables>;
export const GetallcollectionsDocument = gql`
    query GETALLCOLLECTIONS {
  allCollection {
    id
    name
    uuid
    products {
      id
    }
  }
}
    `;

/**
 * __useGetallcollectionsQuery__
 *
 * To run a query within a React component, call `useGetallcollectionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallcollectionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallcollectionsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallcollectionsQuery(baseOptions?: Apollo.QueryHookOptions<GetallcollectionsQuery, GetallcollectionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallcollectionsQuery, GetallcollectionsQueryVariables>(GetallcollectionsDocument, options);
      }
export function useGetallcollectionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallcollectionsQuery, GetallcollectionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallcollectionsQuery, GetallcollectionsQueryVariables>(GetallcollectionsDocument, options);
        }
export type GetallcollectionsQueryHookResult = ReturnType<typeof useGetallcollectionsQuery>;
export type GetallcollectionsLazyQueryHookResult = ReturnType<typeof useGetallcollectionsLazyQuery>;
export type GetallcollectionsQueryResult = Apollo.QueryResult<GetallcollectionsQuery, GetallcollectionsQueryVariables>;
export const DeletecollectionDocument = gql`
    mutation DELETECOLLECTION($uuid: UUID!) {
  deleteCollection(uuid: $uuid) {
    ok
    errors {
      messages
      field
    }
  }
}
    `;
export type DeletecollectionMutationFn = Apollo.MutationFunction<DeletecollectionMutation, DeletecollectionMutationVariables>;

/**
 * __useDeletecollectionMutation__
 *
 * To run a mutation, you first call `useDeletecollectionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletecollectionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletecollectionMutation, { data, loading, error }] = useDeletecollectionMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeletecollectionMutation(baseOptions?: Apollo.MutationHookOptions<DeletecollectionMutation, DeletecollectionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletecollectionMutation, DeletecollectionMutationVariables>(DeletecollectionDocument, options);
      }
export type DeletecollectionMutationHookResult = ReturnType<typeof useDeletecollectionMutation>;
export type DeletecollectionMutationResult = Apollo.MutationResult<DeletecollectionMutation>;
export type DeletecollectionMutationOptions = Apollo.BaseMutationOptions<DeletecollectionMutation, DeletecollectionMutationVariables>;
export const CreatecollectionDocument = gql`
    mutation CREATECOLLECTION($input: CollectionInput!) {
  createCollection(input: $input) {
    ok
    errors {
      field
      messages
    }
    collection {
      id
    }
  }
}
    `;
export type CreatecollectionMutationFn = Apollo.MutationFunction<CreatecollectionMutation, CreatecollectionMutationVariables>;

/**
 * __useCreatecollectionMutation__
 *
 * To run a mutation, you first call `useCreatecollectionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatecollectionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createcollectionMutation, { data, loading, error }] = useCreatecollectionMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatecollectionMutation(baseOptions?: Apollo.MutationHookOptions<CreatecollectionMutation, CreatecollectionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatecollectionMutation, CreatecollectionMutationVariables>(CreatecollectionDocument, options);
      }
export type CreatecollectionMutationHookResult = ReturnType<typeof useCreatecollectionMutation>;
export type CreatecollectionMutationResult = Apollo.MutationResult<CreatecollectionMutation>;
export type CreatecollectionMutationOptions = Apollo.BaseMutationOptions<CreatecollectionMutation, CreatecollectionMutationVariables>;
export const UpdatecollectionDocument = gql`
    mutation UPDATECOLLECTION($uuid: UUID!, $input: CollectionInput!) {
  updateCollection(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    collection {
      id
      uuid
    }
  }
}
    `;
export type UpdatecollectionMutationFn = Apollo.MutationFunction<UpdatecollectionMutation, UpdatecollectionMutationVariables>;

/**
 * __useUpdatecollectionMutation__
 *
 * To run a mutation, you first call `useUpdatecollectionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatecollectionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatecollectionMutation, { data, loading, error }] = useUpdatecollectionMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatecollectionMutation(baseOptions?: Apollo.MutationHookOptions<UpdatecollectionMutation, UpdatecollectionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatecollectionMutation, UpdatecollectionMutationVariables>(UpdatecollectionDocument, options);
      }
export type UpdatecollectionMutationHookResult = ReturnType<typeof useUpdatecollectionMutation>;
export type UpdatecollectionMutationResult = Apollo.MutationResult<UpdatecollectionMutation>;
export type UpdatecollectionMutationOptions = Apollo.BaseMutationOptions<UpdatecollectionMutation, UpdatecollectionMutationVariables>;
export const GetcollectionbyuuidDocument = gql`
    query GETCOLLECTIONBYUUID($uuid: UUID!) {
  getCollection(uuid: $uuid) {
    id
    name
    uuid
    imagekitUrl
    description
  }
}
    `;

/**
 * __useGetcollectionbyuuidQuery__
 *
 * To run a query within a React component, call `useGetcollectionbyuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetcollectionbyuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetcollectionbyuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetcollectionbyuuidQuery(baseOptions: Apollo.QueryHookOptions<GetcollectionbyuuidQuery, GetcollectionbyuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetcollectionbyuuidQuery, GetcollectionbyuuidQueryVariables>(GetcollectionbyuuidDocument, options);
      }
export function useGetcollectionbyuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetcollectionbyuuidQuery, GetcollectionbyuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetcollectionbyuuidQuery, GetcollectionbyuuidQueryVariables>(GetcollectionbyuuidDocument, options);
        }
export type GetcollectionbyuuidQueryHookResult = ReturnType<typeof useGetcollectionbyuuidQuery>;
export type GetcollectionbyuuidLazyQueryHookResult = ReturnType<typeof useGetcollectionbyuuidLazyQuery>;
export type GetcollectionbyuuidQueryResult = Apollo.QueryResult<GetcollectionbyuuidQuery, GetcollectionbyuuidQueryVariables>;
export const CreateaddressDocument = gql`
    mutation CREATEADDRESS($input: AddressInput!) {
  createAddress(input: $input) {
    ok
    errors {
      field
      messages
    }
    address {
      id
      uuid
      addressType
    }
  }
}
    `;
export type CreateaddressMutationFn = Apollo.MutationFunction<CreateaddressMutation, CreateaddressMutationVariables>;

/**
 * __useCreateaddressMutation__
 *
 * To run a mutation, you first call `useCreateaddressMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateaddressMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createaddressMutation, { data, loading, error }] = useCreateaddressMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateaddressMutation(baseOptions?: Apollo.MutationHookOptions<CreateaddressMutation, CreateaddressMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateaddressMutation, CreateaddressMutationVariables>(CreateaddressDocument, options);
      }
export type CreateaddressMutationHookResult = ReturnType<typeof useCreateaddressMutation>;
export type CreateaddressMutationResult = Apollo.MutationResult<CreateaddressMutation>;
export type CreateaddressMutationOptions = Apollo.BaseMutationOptions<CreateaddressMutation, CreateaddressMutationVariables>;
export const UpdateaddressDocument = gql`
    mutation UPDATEADDRESS($uuid: UUID!, $AddressInput: AddressInput!) {
  updateAddress(uuid: $uuid, input: $AddressInput) {
    ok
    errors {
      messages
      field
    }
    address {
      id
      uuid
      addressType
    }
  }
}
    `;
export type UpdateaddressMutationFn = Apollo.MutationFunction<UpdateaddressMutation, UpdateaddressMutationVariables>;

/**
 * __useUpdateaddressMutation__
 *
 * To run a mutation, you first call `useUpdateaddressMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateaddressMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateaddressMutation, { data, loading, error }] = useUpdateaddressMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      AddressInput: // value for 'AddressInput'
 *   },
 * });
 */
export function useUpdateaddressMutation(baseOptions?: Apollo.MutationHookOptions<UpdateaddressMutation, UpdateaddressMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateaddressMutation, UpdateaddressMutationVariables>(UpdateaddressDocument, options);
      }
export type UpdateaddressMutationHookResult = ReturnType<typeof useUpdateaddressMutation>;
export type UpdateaddressMutationResult = Apollo.MutationResult<UpdateaddressMutation>;
export type UpdateaddressMutationOptions = Apollo.BaseMutationOptions<UpdateaddressMutation, UpdateaddressMutationVariables>;
export const DeleteaddressDocument = gql`
    mutation DELETEADDRESS($uuid: UUID!) {
  deleteAddress(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeleteaddressMutationFn = Apollo.MutationFunction<DeleteaddressMutation, DeleteaddressMutationVariables>;

/**
 * __useDeleteaddressMutation__
 *
 * To run a mutation, you first call `useDeleteaddressMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteaddressMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteaddressMutation, { data, loading, error }] = useDeleteaddressMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteaddressMutation(baseOptions?: Apollo.MutationHookOptions<DeleteaddressMutation, DeleteaddressMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteaddressMutation, DeleteaddressMutationVariables>(DeleteaddressDocument, options);
      }
export type DeleteaddressMutationHookResult = ReturnType<typeof useDeleteaddressMutation>;
export type DeleteaddressMutationResult = Apollo.MutationResult<DeleteaddressMutation>;
export type DeleteaddressMutationOptions = Apollo.BaseMutationOptions<DeleteaddressMutation, DeleteaddressMutationVariables>;
export const GetstoreDocument = gql`
    query GETSTORE {
  getStoreInfo {
    id
    name
    city
    phoneNumber
    country {
      name
    }
    state
    storeCurrency
    openingHour
    closingHour
    timezone
    uuid
    businessEmail
    dateFormat
    postalZipCode
    street
    imagekitFaviconUrl
    whatsappUrl
    homepageTexts
    homepageBannerImagekitUrl
    tiktokUrl
    instagramUrl
    twitterUrl
    facebookUrl
    youtubeUrl
    imagekitLogoUrl
    brandColor
  }
}
    `;

/**
 * __useGetstoreQuery__
 *
 * To run a query within a React component, call `useGetstoreQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetstoreQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetstoreQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetstoreQuery(baseOptions?: Apollo.QueryHookOptions<GetstoreQuery, GetstoreQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetstoreQuery, GetstoreQueryVariables>(GetstoreDocument, options);
      }
export function useGetstoreLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetstoreQuery, GetstoreQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetstoreQuery, GetstoreQueryVariables>(GetstoreDocument, options);
        }
export type GetstoreQueryHookResult = ReturnType<typeof useGetstoreQuery>;
export type GetstoreLazyQueryHookResult = ReturnType<typeof useGetstoreLazyQuery>;
export type GetstoreQueryResult = Apollo.QueryResult<GetstoreQuery, GetstoreQueryVariables>;
export const GetorderbyuuidDocument = gql`
    query GETORDERBYUUID($uuid: UUID!) {
  getOrder(uuid: $uuid) {
    id
    uuid
    totalPrice
    number
    currency
    customer {
      id
      uuid
      firstName
      lastName
      phoneNumber
    }
    updatedAt
    payments {
      total
    }
    status
    lines {
      priceSubtotal
      product {
        name
        id
        media {
          imagekitUrl
        }
      }
      uuid
      taxRate
      quantity
      unitPrice
      discount
    }
    shippingAddress {
      id
      uuid
      streetAddress
      city
      country {
        name
      }
      postalCode
      state
      addressLine
      user {
        firstName
        lastName
        email
        phoneNumber
      }
    }
  }
}
    `;

/**
 * __useGetorderbyuuidQuery__
 *
 * To run a query within a React component, call `useGetorderbyuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetorderbyuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetorderbyuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetorderbyuuidQuery(baseOptions: Apollo.QueryHookOptions<GetorderbyuuidQuery, GetorderbyuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetorderbyuuidQuery, GetorderbyuuidQueryVariables>(GetorderbyuuidDocument, options);
      }
export function useGetorderbyuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetorderbyuuidQuery, GetorderbyuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetorderbyuuidQuery, GetorderbyuuidQueryVariables>(GetorderbyuuidDocument, options);
        }
export type GetorderbyuuidQueryHookResult = ReturnType<typeof useGetorderbyuuidQuery>;
export type GetorderbyuuidLazyQueryHookResult = ReturnType<typeof useGetorderbyuuidLazyQuery>;
export type GetorderbyuuidQueryResult = Apollo.QueryResult<GetorderbyuuidQuery, GetorderbyuuidQueryVariables>;
export const GetallordersDocument = gql`
    query GETALLORDERS {
  allOrders {
    id
    uuid
    number
    totalPrice
    currency
    customer {
      id
      uuid
      firstName
      lastName
    }
    lines {
      uuid
    }
    updatedAt
    payments {
      total
    }
    status
  }
}
    `;

/**
 * __useGetallordersQuery__
 *
 * To run a query within a React component, call `useGetallordersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallordersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallordersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallordersQuery(baseOptions?: Apollo.QueryHookOptions<GetallordersQuery, GetallordersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallordersQuery, GetallordersQueryVariables>(GetallordersDocument, options);
      }
export function useGetallordersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallordersQuery, GetallordersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallordersQuery, GetallordersQueryVariables>(GetallordersDocument, options);
        }
export type GetallordersQueryHookResult = ReturnType<typeof useGetallordersQuery>;
export type GetallordersLazyQueryHookResult = ReturnType<typeof useGetallordersLazyQuery>;
export type GetallordersQueryResult = Apollo.QueryResult<GetallordersQuery, GetallordersQueryVariables>;
export const UpdateorderDocument = gql`
    mutation UPDATEORDER($uuid: UUID!, $input: OrderInput!) {
  updateOrder(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    order {
      id
      uuid
    }
  }
}
    `;
export type UpdateorderMutationFn = Apollo.MutationFunction<UpdateorderMutation, UpdateorderMutationVariables>;

/**
 * __useUpdateorderMutation__
 *
 * To run a mutation, you first call `useUpdateorderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateorderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateorderMutation, { data, loading, error }] = useUpdateorderMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateorderMutation(baseOptions?: Apollo.MutationHookOptions<UpdateorderMutation, UpdateorderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateorderMutation, UpdateorderMutationVariables>(UpdateorderDocument, options);
      }
export type UpdateorderMutationHookResult = ReturnType<typeof useUpdateorderMutation>;
export type UpdateorderMutationResult = Apollo.MutationResult<UpdateorderMutation>;
export type UpdateorderMutationOptions = Apollo.BaseMutationOptions<UpdateorderMutation, UpdateorderMutationVariables>;
export const DeleteorderDocument = gql`
    mutation DELETEORDER($uuid: UUID!) {
  deleteOrder(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeleteorderMutationFn = Apollo.MutationFunction<DeleteorderMutation, DeleteorderMutationVariables>;

/**
 * __useDeleteorderMutation__
 *
 * To run a mutation, you first call `useDeleteorderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteorderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteorderMutation, { data, loading, error }] = useDeleteorderMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteorderMutation(baseOptions?: Apollo.MutationHookOptions<DeleteorderMutation, DeleteorderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteorderMutation, DeleteorderMutationVariables>(DeleteorderDocument, options);
      }
export type DeleteorderMutationHookResult = ReturnType<typeof useDeleteorderMutation>;
export type DeleteorderMutationResult = Apollo.MutationResult<DeleteorderMutation>;
export type DeleteorderMutationOptions = Apollo.BaseMutationOptions<DeleteorderMutation, DeleteorderMutationVariables>;
export const CreateproductDocument = gql`
    mutation CREATEPRODUCT($input: ProductInput!) {
  createProduct(input: $input) {
    ok
    errors {
      field
      messages
    }
    product {
      id
      uuid
    }
  }
}
    `;
export type CreateproductMutationFn = Apollo.MutationFunction<CreateproductMutation, CreateproductMutationVariables>;

/**
 * __useCreateproductMutation__
 *
 * To run a mutation, you first call `useCreateproductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateproductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createproductMutation, { data, loading, error }] = useCreateproductMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateproductMutation(baseOptions?: Apollo.MutationHookOptions<CreateproductMutation, CreateproductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateproductMutation, CreateproductMutationVariables>(CreateproductDocument, options);
      }
export type CreateproductMutationHookResult = ReturnType<typeof useCreateproductMutation>;
export type CreateproductMutationResult = Apollo.MutationResult<CreateproductMutation>;
export type CreateproductMutationOptions = Apollo.BaseMutationOptions<CreateproductMutation, CreateproductMutationVariables>;
export const GetallproductsDocument = gql`
    query GETALLPRODUCTS {
  allProducts {
    id
    name
    uuid
    category {
      name
    }
    price
    image
    sku
    stock
  }
}
    `;

/**
 * __useGetallproductsQuery__
 *
 * To run a query within a React component, call `useGetallproductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetallproductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetallproductsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetallproductsQuery(baseOptions?: Apollo.QueryHookOptions<GetallproductsQuery, GetallproductsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetallproductsQuery, GetallproductsQueryVariables>(GetallproductsDocument, options);
      }
export function useGetallproductsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetallproductsQuery, GetallproductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetallproductsQuery, GetallproductsQueryVariables>(GetallproductsDocument, options);
        }
export type GetallproductsQueryHookResult = ReturnType<typeof useGetallproductsQuery>;
export type GetallproductsLazyQueryHookResult = ReturnType<typeof useGetallproductsLazyQuery>;
export type GetallproductsQueryResult = Apollo.QueryResult<GetallproductsQuery, GetallproductsQueryVariables>;
export const DeleteproductDocument = gql`
    mutation DELETEPRODUCT($uuid: UUID!) {
  deleteProduct(uuid: $uuid) {
    ok
    errors {
      messages
      field
    }
  }
}
    `;
export type DeleteproductMutationFn = Apollo.MutationFunction<DeleteproductMutation, DeleteproductMutationVariables>;

/**
 * __useDeleteproductMutation__
 *
 * To run a mutation, you first call `useDeleteproductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteproductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteproductMutation, { data, loading, error }] = useDeleteproductMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteproductMutation(baseOptions?: Apollo.MutationHookOptions<DeleteproductMutation, DeleteproductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteproductMutation, DeleteproductMutationVariables>(DeleteproductDocument, options);
      }
export type DeleteproductMutationHookResult = ReturnType<typeof useDeleteproductMutation>;
export type DeleteproductMutationResult = Apollo.MutationResult<DeleteproductMutation>;
export type DeleteproductMutationOptions = Apollo.BaseMutationOptions<DeleteproductMutation, DeleteproductMutationVariables>;
export const UpdateproductDocument = gql`
    mutation UPDATEPRODUCT($uuid: UUID!, $input: ProductInput!) {
  updateProduct(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    product {
      id
    }
  }
}
    `;
export type UpdateproductMutationFn = Apollo.MutationFunction<UpdateproductMutation, UpdateproductMutationVariables>;

/**
 * __useUpdateproductMutation__
 *
 * To run a mutation, you first call `useUpdateproductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateproductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateproductMutation, { data, loading, error }] = useUpdateproductMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateproductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateproductMutation, UpdateproductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateproductMutation, UpdateproductMutationVariables>(UpdateproductDocument, options);
      }
export type UpdateproductMutationHookResult = ReturnType<typeof useUpdateproductMutation>;
export type UpdateproductMutationResult = Apollo.MutationResult<UpdateproductMutation>;
export type UpdateproductMutationOptions = Apollo.BaseMutationOptions<UpdateproductMutation, UpdateproductMutationVariables>;
export const GetproductbyuuidDocument = gql`
    query GETPRODUCTBYUUID($uuid: UUID!) {
  getProduct(uuid: $uuid) {
    id
    uuid
    collectionproduct {
      id
      uuid
      collection {
        id
        name
      }
    }
    seoTitle
    seoDescription
    name
    description
    slug
    category {
      id
      name
    }
    tags {
      id
      tag
    }
    price
    type
    sku
    stock
    image
    media {
      uuid
      imagekitUrl
    }
    productattributeline {
      id
      attributeValues {
        id
        value
        attribute {
          id
          name
        }
      }
    }
  }
  allAttributes {
    id
    name
    values {
      id
      value
    }
  }
}
    `;

/**
 * __useGetproductbyuuidQuery__
 *
 * To run a query within a React component, call `useGetproductbyuuidQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetproductbyuuidQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetproductbyuuidQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useGetproductbyuuidQuery(baseOptions: Apollo.QueryHookOptions<GetproductbyuuidQuery, GetproductbyuuidQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetproductbyuuidQuery, GetproductbyuuidQueryVariables>(GetproductbyuuidDocument, options);
      }
export function useGetproductbyuuidLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetproductbyuuidQuery, GetproductbyuuidQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetproductbyuuidQuery, GetproductbyuuidQueryVariables>(GetproductbyuuidDocument, options);
        }
export type GetproductbyuuidQueryHookResult = ReturnType<typeof useGetproductbyuuidQuery>;
export type GetproductbyuuidLazyQueryHookResult = ReturnType<typeof useGetproductbyuuidLazyQuery>;
export type GetproductbyuuidQueryResult = Apollo.QueryResult<GetproductbyuuidQuery, GetproductbyuuidQueryVariables>;
export const CreateproductattributelineDocument = gql`
    mutation CREATEPRODUCTATTRIBUTELINE($input: ProductAttributeLineInput!) {
  createProductAttributeLine(input: $input) {
    ok
    errors {
      field
      messages
    }
    productAttributeLine {
      id
    }
  }
}
    `;
export type CreateproductattributelineMutationFn = Apollo.MutationFunction<CreateproductattributelineMutation, CreateproductattributelineMutationVariables>;

/**
 * __useCreateproductattributelineMutation__
 *
 * To run a mutation, you first call `useCreateproductattributelineMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateproductattributelineMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createproductattributelineMutation, { data, loading, error }] = useCreateproductattributelineMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateproductattributelineMutation(baseOptions?: Apollo.MutationHookOptions<CreateproductattributelineMutation, CreateproductattributelineMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateproductattributelineMutation, CreateproductattributelineMutationVariables>(CreateproductattributelineDocument, options);
      }
export type CreateproductattributelineMutationHookResult = ReturnType<typeof useCreateproductattributelineMutation>;
export type CreateproductattributelineMutationResult = Apollo.MutationResult<CreateproductattributelineMutation>;
export type CreateproductattributelineMutationOptions = Apollo.BaseMutationOptions<CreateproductattributelineMutation, CreateproductattributelineMutationVariables>;
export const UpdatestoreDocument = gql`
    mutation UPDATESTORE($storeId: UUID!, $input: UpdateStoreInput!) {
  updateStore(storeId: $storeId, input: $input) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type UpdatestoreMutationFn = Apollo.MutationFunction<UpdatestoreMutation, UpdatestoreMutationVariables>;

/**
 * __useUpdatestoreMutation__
 *
 * To run a mutation, you first call `useUpdatestoreMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatestoreMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatestoreMutation, { data, loading, error }] = useUpdatestoreMutation({
 *   variables: {
 *      storeId: // value for 'storeId'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatestoreMutation(baseOptions?: Apollo.MutationHookOptions<UpdatestoreMutation, UpdatestoreMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatestoreMutation, UpdatestoreMutationVariables>(UpdatestoreDocument, options);
      }
export type UpdatestoreMutationHookResult = ReturnType<typeof useUpdatestoreMutation>;
export type UpdatestoreMutationResult = Apollo.MutationResult<UpdatestoreMutation>;
export type UpdatestoreMutationOptions = Apollo.BaseMutationOptions<UpdatestoreMutation, UpdatestoreMutationVariables>;
export const CreatepayoutDocument = gql`
    mutation CREATEPAYOUT($input: PayoutInput!) {
  createPayout(input: $input) {
    ok
    errors {
      field
      messages
    }
    payout {
      uuid
      accountHolderName
    }
  }
}
    `;
export type CreatepayoutMutationFn = Apollo.MutationFunction<CreatepayoutMutation, CreatepayoutMutationVariables>;

/**
 * __useCreatepayoutMutation__
 *
 * To run a mutation, you first call `useCreatepayoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatepayoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createpayoutMutation, { data, loading, error }] = useCreatepayoutMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatepayoutMutation(baseOptions?: Apollo.MutationHookOptions<CreatepayoutMutation, CreatepayoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatepayoutMutation, CreatepayoutMutationVariables>(CreatepayoutDocument, options);
      }
export type CreatepayoutMutationHookResult = ReturnType<typeof useCreatepayoutMutation>;
export type CreatepayoutMutationResult = Apollo.MutationResult<CreatepayoutMutation>;
export type CreatepayoutMutationOptions = Apollo.BaseMutationOptions<CreatepayoutMutation, CreatepayoutMutationVariables>;
export const UpdatepayoutDocument = gql`
    mutation UPDATEPAYOUT($input: PayoutInput!, $uuid: UUID!) {
  updatePayout(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    payout {
      uuid
      accountHolderName
    }
  }
}
    `;
export type UpdatepayoutMutationFn = Apollo.MutationFunction<UpdatepayoutMutation, UpdatepayoutMutationVariables>;

/**
 * __useUpdatepayoutMutation__
 *
 * To run a mutation, you first call `useUpdatepayoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatepayoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatepayoutMutation, { data, loading, error }] = useUpdatepayoutMutation({
 *   variables: {
 *      input: // value for 'input'
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useUpdatepayoutMutation(baseOptions?: Apollo.MutationHookOptions<UpdatepayoutMutation, UpdatepayoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatepayoutMutation, UpdatepayoutMutationVariables>(UpdatepayoutDocument, options);
      }
export type UpdatepayoutMutationHookResult = ReturnType<typeof useUpdatepayoutMutation>;
export type UpdatepayoutMutationResult = Apollo.MutationResult<UpdatepayoutMutation>;
export type UpdatepayoutMutationOptions = Apollo.BaseMutationOptions<UpdatepayoutMutation, UpdatepayoutMutationVariables>;
export const GetpayoutDocument = gql`
    query GETPAYOUT {
  getPayouts {
    accountBankCode
    accountNumber
    accountBankName
    accountCountry
    accountCurrency
    accountHolderName
    uuid
  }
}
    `;

/**
 * __useGetpayoutQuery__
 *
 * To run a query within a React component, call `useGetpayoutQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetpayoutQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetpayoutQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetpayoutQuery(baseOptions?: Apollo.QueryHookOptions<GetpayoutQuery, GetpayoutQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetpayoutQuery, GetpayoutQueryVariables>(GetpayoutDocument, options);
      }
export function useGetpayoutLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetpayoutQuery, GetpayoutQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetpayoutQuery, GetpayoutQueryVariables>(GetpayoutDocument, options);
        }
export type GetpayoutQueryHookResult = ReturnType<typeof useGetpayoutQuery>;
export type GetpayoutLazyQueryHookResult = ReturnType<typeof useGetpayoutLazyQuery>;
export type GetpayoutQueryResult = Apollo.QueryResult<GetpayoutQuery, GetpayoutQueryVariables>;
export const CreateshippingoptionDocument = gql`
    mutation CREATESHIPPINGOPTION($shipping: ShippingInput!) {
  createShipping(input: $shipping) {
    ok
    errors {
      messages
    }
    shipping {
      name
      uuid
      shippingType
    }
  }
}
    `;
export type CreateshippingoptionMutationFn = Apollo.MutationFunction<CreateshippingoptionMutation, CreateshippingoptionMutationVariables>;

/**
 * __useCreateshippingoptionMutation__
 *
 * To run a mutation, you first call `useCreateshippingoptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateshippingoptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createshippingoptionMutation, { data, loading, error }] = useCreateshippingoptionMutation({
 *   variables: {
 *      shipping: // value for 'shipping'
 *   },
 * });
 */
export function useCreateshippingoptionMutation(baseOptions?: Apollo.MutationHookOptions<CreateshippingoptionMutation, CreateshippingoptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateshippingoptionMutation, CreateshippingoptionMutationVariables>(CreateshippingoptionDocument, options);
      }
export type CreateshippingoptionMutationHookResult = ReturnType<typeof useCreateshippingoptionMutation>;
export type CreateshippingoptionMutationResult = Apollo.MutationResult<CreateshippingoptionMutation>;
export type CreateshippingoptionMutationOptions = Apollo.BaseMutationOptions<CreateshippingoptionMutation, CreateshippingoptionMutationVariables>;
export const UpdateshippingoptionDocument = gql`
    mutation UPDATESHIPPINGOPTION($uuid: UUID!, $shipping: ShippingInput!) {
  updateShipping(input: $shipping, uuid: $uuid) {
    ok
    errors {
      messages
    }
    shipping {
      name
      uuid
      visibleOnCheckout
      price
      description
      shippingType
    }
  }
}
    `;
export type UpdateshippingoptionMutationFn = Apollo.MutationFunction<UpdateshippingoptionMutation, UpdateshippingoptionMutationVariables>;

/**
 * __useUpdateshippingoptionMutation__
 *
 * To run a mutation, you first call `useUpdateshippingoptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateshippingoptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateshippingoptionMutation, { data, loading, error }] = useUpdateshippingoptionMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      shipping: // value for 'shipping'
 *   },
 * });
 */
export function useUpdateshippingoptionMutation(baseOptions?: Apollo.MutationHookOptions<UpdateshippingoptionMutation, UpdateshippingoptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateshippingoptionMutation, UpdateshippingoptionMutationVariables>(UpdateshippingoptionDocument, options);
      }
export type UpdateshippingoptionMutationHookResult = ReturnType<typeof useUpdateshippingoptionMutation>;
export type UpdateshippingoptionMutationResult = Apollo.MutationResult<UpdateshippingoptionMutation>;
export type UpdateshippingoptionMutationOptions = Apollo.BaseMutationOptions<UpdateshippingoptionMutation, UpdateshippingoptionMutationVariables>;
export const DeleteshippingoptionDocument = gql`
    mutation DELETESHIPPINGOPTION($uuid: UUID!) {
  deleteShipping(uuid: $uuid) {
    ok
    errors {
      messages
    }
  }
}
    `;
export type DeleteshippingoptionMutationFn = Apollo.MutationFunction<DeleteshippingoptionMutation, DeleteshippingoptionMutationVariables>;

/**
 * __useDeleteshippingoptionMutation__
 *
 * To run a mutation, you first call `useDeleteshippingoptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteshippingoptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteshippingoptionMutation, { data, loading, error }] = useDeleteshippingoptionMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteshippingoptionMutation(baseOptions?: Apollo.MutationHookOptions<DeleteshippingoptionMutation, DeleteshippingoptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteshippingoptionMutation, DeleteshippingoptionMutationVariables>(DeleteshippingoptionDocument, options);
      }
export type DeleteshippingoptionMutationHookResult = ReturnType<typeof useDeleteshippingoptionMutation>;
export type DeleteshippingoptionMutationResult = Apollo.MutationResult<DeleteshippingoptionMutation>;
export type DeleteshippingoptionMutationOptions = Apollo.BaseMutationOptions<DeleteshippingoptionMutation, DeleteshippingoptionMutationVariables>;
export const GetshippingoptionsDocument = gql`
    query GETSHIPPINGOPTIONS {
  allShipping {
    name
    uuid
    description
    price
    shippingType
    visibleOnCheckout
  }
}
    `;

/**
 * __useGetshippingoptionsQuery__
 *
 * To run a query within a React component, call `useGetshippingoptionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetshippingoptionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetshippingoptionsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetshippingoptionsQuery(baseOptions?: Apollo.QueryHookOptions<GetshippingoptionsQuery, GetshippingoptionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetshippingoptionsQuery, GetshippingoptionsQueryVariables>(GetshippingoptionsDocument, options);
      }
export function useGetshippingoptionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetshippingoptionsQuery, GetshippingoptionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetshippingoptionsQuery, GetshippingoptionsQueryVariables>(GetshippingoptionsDocument, options);
        }
export type GetshippingoptionsQueryHookResult = ReturnType<typeof useGetshippingoptionsQuery>;
export type GetshippingoptionsLazyQueryHookResult = ReturnType<typeof useGetshippingoptionsLazyQuery>;
export type GetshippingoptionsQueryResult = Apollo.QueryResult<GetshippingoptionsQuery, GetshippingoptionsQueryVariables>;
export const UpdatepasswordDocument = gql`
    mutation UPDATEPASSWORD($currentPassword: String!, $newPassword: String!) {
  changePassword(currentPassword: $currentPassword, newPassword: $newPassword) {
    ok
    errors {
      messages
    }
  }
}
    `;
export type UpdatepasswordMutationFn = Apollo.MutationFunction<UpdatepasswordMutation, UpdatepasswordMutationVariables>;

/**
 * __useUpdatepasswordMutation__
 *
 * To run a mutation, you first call `useUpdatepasswordMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatepasswordMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatepasswordMutation, { data, loading, error }] = useUpdatepasswordMutation({
 *   variables: {
 *      currentPassword: // value for 'currentPassword'
 *      newPassword: // value for 'newPassword'
 *   },
 * });
 */
export function useUpdatepasswordMutation(baseOptions?: Apollo.MutationHookOptions<UpdatepasswordMutation, UpdatepasswordMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatepasswordMutation, UpdatepasswordMutationVariables>(UpdatepasswordDocument, options);
      }
export type UpdatepasswordMutationHookResult = ReturnType<typeof useUpdatepasswordMutation>;
export type UpdatepasswordMutationResult = Apollo.MutationResult<UpdatepasswordMutation>;
export type UpdatepasswordMutationOptions = Apollo.BaseMutationOptions<UpdatepasswordMutation, UpdatepasswordMutationVariables>;
export const GettimezoneslanguagescountriesDocument = gql`
    query GETTIMEZONESLANGUAGESCOUNTRIES {
  getTimezones {
    label
    value
  }
  getLanguages {
    label
    value
  }
  getCountries {
    code
    name
  }
}
    `;

/**
 * __useGettimezoneslanguagescountriesQuery__
 *
 * To run a query within a React component, call `useGettimezoneslanguagescountriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGettimezoneslanguagescountriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGettimezoneslanguagescountriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGettimezoneslanguagescountriesQuery(baseOptions?: Apollo.QueryHookOptions<GettimezoneslanguagescountriesQuery, GettimezoneslanguagescountriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GettimezoneslanguagescountriesQuery, GettimezoneslanguagescountriesQueryVariables>(GettimezoneslanguagescountriesDocument, options);
      }
export function useGettimezoneslanguagescountriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GettimezoneslanguagescountriesQuery, GettimezoneslanguagescountriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GettimezoneslanguagescountriesQuery, GettimezoneslanguagescountriesQueryVariables>(GettimezoneslanguagescountriesDocument, options);
        }
export type GettimezoneslanguagescountriesQueryHookResult = ReturnType<typeof useGettimezoneslanguagescountriesQuery>;
export type GettimezoneslanguagescountriesLazyQueryHookResult = ReturnType<typeof useGettimezoneslanguagescountriesLazyQuery>;
export type GettimezoneslanguagescountriesQueryResult = Apollo.QueryResult<GettimezoneslanguagescountriesQuery, GettimezoneslanguagescountriesQueryVariables>;