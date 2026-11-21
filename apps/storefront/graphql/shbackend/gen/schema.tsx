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
  /** Short-lived, single-use exchange code for cross-subdomain SSO. */
  authCode?: Maybe<Scalars['String']>;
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
  /** Short-lived, single-use exchange code for cross-subdomain SSO. */
  authCode?: Maybe<Scalars['String']>;
  payload: Scalars['GenericScalar'];
  refreshExpiresIn: Scalars['Int'];
  user?: Maybe<UserType>;
};

export type CustomRefresh = {
  __typename?: 'CustomRefresh';
  payload: Scalars['GenericScalar'];
  refreshExpiresIn: Scalars['Int'];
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

/**
 * Exchange a short-lived, single-use authCode for HttpOnly browser cookies.
 * No token is returned in the JSON response.
 */
export type ExchangeAuthCode = {
  __typename?: 'ExchangeAuthCode';
  user?: Maybe<UserType>;
};

export type ListCreateCollectionProductMutation = {
  __typename?: 'ListCreateCollectionProductMutation';
  listCollectionProduct?: Maybe<Array<Maybe<CollectionProductType>>>;
};

/** Clear both HttpOnly auth cookies. */
export type Logout = {
  __typename?: 'Logout';
  ok: Scalars['Boolean'];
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
  /**
   * Exchange a short-lived, single-use authCode for HttpOnly browser cookies.
   * No token is returned in the JSON response.
   */
  exchangeAuthCode?: Maybe<ExchangeAuthCode>;
  /** Clear both HttpOnly auth cookies. */
  logout?: Maybe<Logout>;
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


export type MutationExchangeAuthCodeArgs = {
  code: Scalars['String'];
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
  /** Get a guest order by its UUID and customer email */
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

export type StoreCoreQueryVariables = Exact<{ [key: string]: never; }>;


export type StoreCoreQuery = { __typename?: 'Query', getStoreInfo?: { __typename?: 'StoreType', uuid: any, name?: string | null, city?: string | null, state?: string | null, phoneNumber?: string | null, businessEmail?: string | null, street?: string | null, postalZipCode?: string | null, storeCurrency?: string | null, imagekitFaviconUrl: string, imagekitLogoUrl: string, homepageBannerImagekitUrl: string, brandColor?: string | null, openingHour?: any | null, closingHour?: any | null, facebookUrl?: string | null, instagramUrl?: string | null, twitterUrl?: string | null, tiktokUrl?: string | null, youtubeUrl?: string | null, whatsappUrl?: string | null, country?: { __typename?: 'Country', name?: string | null } | null } | null, allCategories?: Array<{ __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string, imagekitUrl: string, children: Array<{ __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string, imagekitUrl: string }> }> | null, allShipping?: Array<{ __typename?: 'ShippingType', uuid: any, name: string, description?: string | null, price?: number | null, visibleOnCheckout: boolean }> | null };

export type StoreCatalogQueryVariables = Exact<{ [key: string]: never; }>;


export type StoreCatalogQuery = { __typename?: 'Query', getStoreInfo?: { __typename?: 'StoreType', uuid: any, name?: string | null, city?: string | null, state?: string | null, phoneNumber?: string | null, businessEmail?: string | null, street?: string | null, postalZipCode?: string | null, storeCurrency?: string | null, imagekitFaviconUrl: string, imagekitLogoUrl: string, homepageBannerImagekitUrl: string, brandColor?: string | null, openingHour?: any | null, closingHour?: any | null, facebookUrl?: string | null, instagramUrl?: string | null, twitterUrl?: string | null, tiktokUrl?: string | null, youtubeUrl?: string | null, whatsappUrl?: string | null, country?: { __typename?: 'Country', name?: string | null } | null } | null, allProducts?: Array<{ __typename?: 'ProductGraphqlType', id: string, uuid: any, name: string, description?: string | null, seoTitle?: string | null, seoDescription?: string | null, slug: string, price?: number | null, qtyOnHand?: number | null, stock: number, rating?: number | null, type: ProductProductTypeChoices, createdAt: any, unit?: ProductProductUnitChoices | null, sku?: string | null, chargeTaxes: boolean, collections: Array<{ __typename?: 'CollectionType', id: string, uuid: any, name: string, slug: string }>, category?: { __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string } | null, media: Array<{ __typename?: 'ProductMediaGraphql', imagekitUrl: string }>, tags: Array<{ __typename?: 'TagType', id: string, tag: string }> }> | null, allCategories?: Array<{ __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string, imagekitUrl: string, children: Array<{ __typename?: 'CategoryType', id: string, uuid: any, name: string, slug: string, imagekitUrl: string }> }> | null, allCollection?: Array<{ __typename?: 'CollectionType', id: string, uuid: any, name: string, slug: string, description?: string | null, imagekitUrl: string }> | null, allShipping?: Array<{ __typename?: 'ShippingType', uuid: any, name: string, description?: string | null, price?: number | null, visibleOnCheckout: boolean }> | null };

export type SessionQueryVariables = Exact<{ [key: string]: never; }>;


export type SessionQuery = { __typename?: 'Query', myUserInfo?: { __typename?: 'UserType', uuid: any, email: string, firstName: string, lastName: string, phoneNumber?: string | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any, addressSet: Array<{ __typename?: 'AddressType', uuid: any, streetAddress: string, city: string, state?: string | null, postalCode: string, addressType?: string | null, country?: { __typename?: 'Country', name?: string | null } | null }> } | null, orders: Array<{ __typename?: 'OrderType', id: string, uuid: any, number: string, status: OrderOrderStatusChoices, totalPrice: any, updatedAt: any, trackingId?: string | null }> } | null };

export type LoginMutationVariables = Exact<{
  email: Scalars['String'];
  password: Scalars['String'];
}>;


export type LoginMutation = { __typename?: 'Mutation', tokenAuth?: { __typename?: 'CustomJSONWebToken', user?: { __typename?: 'UserType', uuid: any, email: string, firstName: string, lastName: string, phoneNumber?: string | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any } | null } | null } | null };

export type RegisterMutationVariables = Exact<{
  input: CreateUserInput;
}>;


export type RegisterMutation = { __typename?: 'Mutation', createUser?: { __typename?: 'CreateUserPayload', ok?: boolean | null, uuid?: string | null, email?: string | null, firstName?: string | null, lastName?: string | null, phoneNumber?: string | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'Mutation', logout?: { __typename?: 'Logout', ok: boolean } | null };

export type CreateOrderMutationVariables = Exact<{
  input: OrderInput;
}>;


export type CreateOrderMutation = { __typename?: 'Mutation', createOrder?: { __typename?: 'CreateOrder', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, order?: { __typename?: 'OrderType', id: string, uuid: any, number: string, totalPrice: any, lines: Array<{ __typename?: 'OrderLineType', uuid: any, quantity: number, priceSubtotal: any, product?: { __typename?: 'ProductGraphqlType', id: string, uuid: any, name: string, slug: string, price?: number | null, qtyOnHand?: number | null, media: Array<{ __typename?: 'ProductMediaGraphql', imagekitUrl: string }> } | null }> } | null } | null };

export type CreateOrderLineMutationVariables = Exact<{
  input: OrderLineInput;
}>;


export type CreateOrderLineMutation = { __typename?: 'Mutation', createOrderLine?: { __typename?: 'CreateOrderLine', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, orderLine?: { __typename?: 'OrderLineType', uuid: any, quantity: number, priceSubtotal: any, product?: { __typename?: 'ProductGraphqlType', id: string, uuid: any, qtyOnHand?: number | null } | null, order: { __typename?: 'OrderType', id: string, uuid: any, number: string, totalPrice: any } } | null } | null };

export type UpdateOrderLineMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: OrderLineInput;
}>;


export type UpdateOrderLineMutation = { __typename?: 'Mutation', updateOrderLine?: { __typename?: 'UpdateOrderLine', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, orderLine?: { __typename?: 'OrderLineType', uuid: any, quantity: number, priceSubtotal: any, order: { __typename?: 'OrderType', id: string, uuid: any, number: string, totalPrice: any } } | null } | null };

export type DeleteOrderLineMutationVariables = Exact<{
  uuid: Scalars['UUID'];
}>;


export type DeleteOrderLineMutation = { __typename?: 'Mutation', deleteOrderLine?: { __typename?: 'DeleteOrderLine', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null } | null };

export type UpdateOrderMutationVariables = Exact<{
  uuid: Scalars['UUID'];
  input: OrderInput;
}>;


export type UpdateOrderMutation = { __typename?: 'Mutation', updateOrder?: { __typename?: 'UpdateOrder', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, order?: { __typename?: 'OrderType', id: string, uuid: any, number: string, totalPrice: any, shipping?: { __typename?: 'ShippingType', uuid: any, price?: number | null } | null } | null } | null };

export type CreateCustomerMutationVariables = Exact<{
  input: CustomerInput;
}>;


export type CreateCustomerMutation = { __typename?: 'Mutation', createCustomer?: { __typename?: 'CreateCustomer', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, customer?: { __typename?: 'CustomerType', id: string, uuid: any, email: string } | null } | null };

export type CreateAddressMutationVariables = Exact<{
  input: AddressInput;
}>;


export type CreateAddressMutation = { __typename?: 'Mutation', createAddress?: { __typename?: 'CreateAddress', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, address?: { __typename?: 'AddressType', id: string, uuid: any } | null } | null };

export type CreatePaymentMutationVariables = Exact<{
  input: PaymentInput;
}>;


export type CreatePaymentMutation = { __typename?: 'Mutation', createPayment?: { __typename?: 'CreatePayment', ok?: boolean | null, errors?: Array<{ __typename?: 'CustomErrorType', field: string, messages: string } | null> | null, payment?: { __typename?: 'PaymentType', id: string, status: PaymentPaymentStatusChoices, total: any, currency: string } | null } | null };

export type GuestOrderQueryVariables = Exact<{
  uuid: Scalars['UUID'];
  email?: InputMaybe<Scalars['String']>;
}>;


export type GuestOrderQuery = { __typename?: 'Query', getGuestCustomerOrder?: { __typename?: 'OrderType', uuid: any, number: string, status: OrderOrderStatusChoices, totalPrice: any, lines: Array<{ __typename?: 'OrderLineType', uuid: any, quantity: number, priceSubtotal: any, product?: { __typename?: 'ProductGraphqlType', id: string, uuid: any, name: string, slug: string, price?: number | null, media: Array<{ __typename?: 'ProductMediaGraphql', imagekitUrl: string }> } | null }>, customer?: { __typename?: 'CustomerType', uuid: any, email: string, firstName: string, lastName: string, phoneNumber?: string | null } | null, shippingAddress?: { __typename?: 'AddressType', streetAddress: string, city: string, state?: string | null, postalCode: string, country?: { __typename?: 'Country', name?: string | null } | null } | null } | null };


export const StoreCoreDocument = gql`
    query StoreCore {
  getStoreInfo {
    uuid
    name
    city
    state
    country {
      name
    }
    phoneNumber
    businessEmail
    street
    postalZipCode
    storeCurrency
    imagekitFaviconUrl
    imagekitLogoUrl
    homepageBannerImagekitUrl
    brandColor
    openingHour
    closingHour
    facebookUrl
    instagramUrl
    twitterUrl
    tiktokUrl
    youtubeUrl
    whatsappUrl
  }
  allCategories {
    id
    uuid
    name
    slug
    imagekitUrl
    children {
      id
      uuid
      name
      slug
      imagekitUrl
    }
  }
  allShipping {
    uuid
    name
    description
    price
    visibleOnCheckout
  }
}
    `;

/**
 * __useStoreCoreQuery__
 *
 * To run a query within a React component, call `useStoreCoreQuery` and pass it any options that fit your needs.
 * When your component renders, `useStoreCoreQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStoreCoreQuery({
 *   variables: {
 *   },
 * });
 */
export function useStoreCoreQuery(baseOptions?: Apollo.QueryHookOptions<StoreCoreQuery, StoreCoreQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StoreCoreQuery, StoreCoreQueryVariables>(StoreCoreDocument, options);
      }
export function useStoreCoreLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StoreCoreQuery, StoreCoreQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StoreCoreQuery, StoreCoreQueryVariables>(StoreCoreDocument, options);
        }
export type StoreCoreQueryHookResult = ReturnType<typeof useStoreCoreQuery>;
export type StoreCoreLazyQueryHookResult = ReturnType<typeof useStoreCoreLazyQuery>;
export type StoreCoreQueryResult = Apollo.QueryResult<StoreCoreQuery, StoreCoreQueryVariables>;
export const StoreCatalogDocument = gql`
    query StoreCatalog {
  getStoreInfo {
    uuid
    name
    city
    state
    country {
      name
    }
    phoneNumber
    businessEmail
    street
    postalZipCode
    storeCurrency
    imagekitFaviconUrl
    imagekitLogoUrl
    homepageBannerImagekitUrl
    brandColor
    openingHour
    closingHour
    facebookUrl
    instagramUrl
    twitterUrl
    tiktokUrl
    youtubeUrl
    whatsappUrl
  }
  allProducts {
    id
    uuid
    name
    description
    seoTitle
    seoDescription
    slug
    price
    qtyOnHand
    stock
    rating
    type
    createdAt
    collections {
      id
      uuid
      name
      slug
    }
    unit
    sku
    chargeTaxes
    category {
      id
      uuid
      name
      slug
    }
    media {
      imagekitUrl
    }
    tags {
      id
      tag
    }
  }
  allCategories {
    id
    uuid
    name
    slug
    imagekitUrl
    children {
      id
      uuid
      name
      slug
      imagekitUrl
    }
  }
  allCollection {
    id
    uuid
    name
    slug
    description
    imagekitUrl
  }
  allShipping {
    uuid
    name
    description
    price
    visibleOnCheckout
  }
}
    `;

/**
 * __useStoreCatalogQuery__
 *
 * To run a query within a React component, call `useStoreCatalogQuery` and pass it any options that fit your needs.
 * When your component renders, `useStoreCatalogQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStoreCatalogQuery({
 *   variables: {
 *   },
 * });
 */
export function useStoreCatalogQuery(baseOptions?: Apollo.QueryHookOptions<StoreCatalogQuery, StoreCatalogQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StoreCatalogQuery, StoreCatalogQueryVariables>(StoreCatalogDocument, options);
      }
export function useStoreCatalogLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StoreCatalogQuery, StoreCatalogQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StoreCatalogQuery, StoreCatalogQueryVariables>(StoreCatalogDocument, options);
        }
export type StoreCatalogQueryHookResult = ReturnType<typeof useStoreCatalogQuery>;
export type StoreCatalogLazyQueryHookResult = ReturnType<typeof useStoreCatalogLazyQuery>;
export type StoreCatalogQueryResult = Apollo.QueryResult<StoreCatalogQuery, StoreCatalogQueryVariables>;
export const SessionDocument = gql`
    query Session {
  myUserInfo {
    uuid
    email
    firstName
    lastName
    phoneNumber
    customer {
      id
      uuid
      addressSet {
        uuid
        streetAddress
        city
        state
        postalCode
        addressType
        country {
          name
        }
      }
    }
    orders {
      id
      uuid
      number
      status
      totalPrice
      updatedAt
      trackingId
    }
  }
}
    `;

/**
 * __useSessionQuery__
 *
 * To run a query within a React component, call `useSessionQuery` and pass it any options that fit your needs.
 * When your component renders, `useSessionQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSessionQuery({
 *   variables: {
 *   },
 * });
 */
export function useSessionQuery(baseOptions?: Apollo.QueryHookOptions<SessionQuery, SessionQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<SessionQuery, SessionQueryVariables>(SessionDocument, options);
      }
export function useSessionLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<SessionQuery, SessionQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<SessionQuery, SessionQueryVariables>(SessionDocument, options);
        }
export type SessionQueryHookResult = ReturnType<typeof useSessionQuery>;
export type SessionLazyQueryHookResult = ReturnType<typeof useSessionLazyQuery>;
export type SessionQueryResult = Apollo.QueryResult<SessionQuery, SessionQueryVariables>;
export const LoginDocument = gql`
    mutation Login($email: String!, $password: String!) {
  tokenAuth(email: $email, password: $password) {
    user {
      uuid
      email
      firstName
      lastName
      phoneNumber
      customer {
        id
        uuid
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
export const RegisterDocument = gql`
    mutation Register($input: CreateUserInput!) {
  createUser(input: $input) {
    ok
    errors {
      field
      messages
    }
    uuid
    email
    firstName
    lastName
    phoneNumber
  }
}
    `;
export type RegisterMutationFn = Apollo.MutationFunction<RegisterMutation, RegisterMutationVariables>;

/**
 * __useRegisterMutation__
 *
 * To run a mutation, you first call `useRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerMutation, { data, loading, error }] = useRegisterMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRegisterMutation(baseOptions?: Apollo.MutationHookOptions<RegisterMutation, RegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RegisterMutation, RegisterMutationVariables>(RegisterDocument, options);
      }
export type RegisterMutationHookResult = ReturnType<typeof useRegisterMutation>;
export type RegisterMutationResult = Apollo.MutationResult<RegisterMutation>;
export type RegisterMutationOptions = Apollo.BaseMutationOptions<RegisterMutation, RegisterMutationVariables>;
export const LogoutDocument = gql`
    mutation Logout {
  logout {
    ok
  }
}
    `;
export type LogoutMutationFn = Apollo.MutationFunction<LogoutMutation, LogoutMutationVariables>;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: Apollo.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export type LogoutMutationResult = Apollo.MutationResult<LogoutMutation>;
export type LogoutMutationOptions = Apollo.BaseMutationOptions<LogoutMutation, LogoutMutationVariables>;
export const CreateOrderDocument = gql`
    mutation CreateOrder($input: OrderInput!) {
  createOrder(input: $input) {
    ok
    errors {
      field
      messages
    }
    order {
      id
      uuid
      number
      totalPrice
      lines {
        uuid
        quantity
        priceSubtotal
        product {
          id
          uuid
          name
          slug
          price
          qtyOnHand
          media {
            imagekitUrl
          }
        }
      }
    }
  }
}
    `;
export type CreateOrderMutationFn = Apollo.MutationFunction<CreateOrderMutation, CreateOrderMutationVariables>;

/**
 * __useCreateOrderMutation__
 *
 * To run a mutation, you first call `useCreateOrderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateOrderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createOrderMutation, { data, loading, error }] = useCreateOrderMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateOrderMutation(baseOptions?: Apollo.MutationHookOptions<CreateOrderMutation, CreateOrderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateOrderMutation, CreateOrderMutationVariables>(CreateOrderDocument, options);
      }
export type CreateOrderMutationHookResult = ReturnType<typeof useCreateOrderMutation>;
export type CreateOrderMutationResult = Apollo.MutationResult<CreateOrderMutation>;
export type CreateOrderMutationOptions = Apollo.BaseMutationOptions<CreateOrderMutation, CreateOrderMutationVariables>;
export const CreateOrderLineDocument = gql`
    mutation CreateOrderLine($input: OrderLineInput!) {
  createOrderLine(input: $input) {
    ok
    errors {
      field
      messages
    }
    orderLine {
      uuid
      quantity
      priceSubtotal
      product {
        id
        uuid
        qtyOnHand
      }
      order {
        id
        uuid
        number
        totalPrice
      }
    }
  }
}
    `;
export type CreateOrderLineMutationFn = Apollo.MutationFunction<CreateOrderLineMutation, CreateOrderLineMutationVariables>;

/**
 * __useCreateOrderLineMutation__
 *
 * To run a mutation, you first call `useCreateOrderLineMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateOrderLineMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createOrderLineMutation, { data, loading, error }] = useCreateOrderLineMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateOrderLineMutation(baseOptions?: Apollo.MutationHookOptions<CreateOrderLineMutation, CreateOrderLineMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateOrderLineMutation, CreateOrderLineMutationVariables>(CreateOrderLineDocument, options);
      }
export type CreateOrderLineMutationHookResult = ReturnType<typeof useCreateOrderLineMutation>;
export type CreateOrderLineMutationResult = Apollo.MutationResult<CreateOrderLineMutation>;
export type CreateOrderLineMutationOptions = Apollo.BaseMutationOptions<CreateOrderLineMutation, CreateOrderLineMutationVariables>;
export const UpdateOrderLineDocument = gql`
    mutation UpdateOrderLine($uuid: UUID!, $input: OrderLineInput!) {
  updateOrderLine(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    orderLine {
      uuid
      quantity
      priceSubtotal
      order {
        id
        uuid
        number
        totalPrice
      }
    }
  }
}
    `;
export type UpdateOrderLineMutationFn = Apollo.MutationFunction<UpdateOrderLineMutation, UpdateOrderLineMutationVariables>;

/**
 * __useUpdateOrderLineMutation__
 *
 * To run a mutation, you first call `useUpdateOrderLineMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateOrderLineMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateOrderLineMutation, { data, loading, error }] = useUpdateOrderLineMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateOrderLineMutation(baseOptions?: Apollo.MutationHookOptions<UpdateOrderLineMutation, UpdateOrderLineMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateOrderLineMutation, UpdateOrderLineMutationVariables>(UpdateOrderLineDocument, options);
      }
export type UpdateOrderLineMutationHookResult = ReturnType<typeof useUpdateOrderLineMutation>;
export type UpdateOrderLineMutationResult = Apollo.MutationResult<UpdateOrderLineMutation>;
export type UpdateOrderLineMutationOptions = Apollo.BaseMutationOptions<UpdateOrderLineMutation, UpdateOrderLineMutationVariables>;
export const DeleteOrderLineDocument = gql`
    mutation DeleteOrderLine($uuid: UUID!) {
  deleteOrderLine(uuid: $uuid) {
    ok
    errors {
      field
      messages
    }
  }
}
    `;
export type DeleteOrderLineMutationFn = Apollo.MutationFunction<DeleteOrderLineMutation, DeleteOrderLineMutationVariables>;

/**
 * __useDeleteOrderLineMutation__
 *
 * To run a mutation, you first call `useDeleteOrderLineMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteOrderLineMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteOrderLineMutation, { data, loading, error }] = useDeleteOrderLineMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *   },
 * });
 */
export function useDeleteOrderLineMutation(baseOptions?: Apollo.MutationHookOptions<DeleteOrderLineMutation, DeleteOrderLineMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteOrderLineMutation, DeleteOrderLineMutationVariables>(DeleteOrderLineDocument, options);
      }
export type DeleteOrderLineMutationHookResult = ReturnType<typeof useDeleteOrderLineMutation>;
export type DeleteOrderLineMutationResult = Apollo.MutationResult<DeleteOrderLineMutation>;
export type DeleteOrderLineMutationOptions = Apollo.BaseMutationOptions<DeleteOrderLineMutation, DeleteOrderLineMutationVariables>;
export const UpdateOrderDocument = gql`
    mutation UpdateOrder($uuid: UUID!, $input: OrderInput!) {
  updateOrder(uuid: $uuid, input: $input) {
    ok
    errors {
      field
      messages
    }
    order {
      id
      uuid
      number
      totalPrice
      shipping {
        uuid
        price
      }
    }
  }
}
    `;
export type UpdateOrderMutationFn = Apollo.MutationFunction<UpdateOrderMutation, UpdateOrderMutationVariables>;

/**
 * __useUpdateOrderMutation__
 *
 * To run a mutation, you first call `useUpdateOrderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateOrderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateOrderMutation, { data, loading, error }] = useUpdateOrderMutation({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateOrderMutation(baseOptions?: Apollo.MutationHookOptions<UpdateOrderMutation, UpdateOrderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateOrderMutation, UpdateOrderMutationVariables>(UpdateOrderDocument, options);
      }
export type UpdateOrderMutationHookResult = ReturnType<typeof useUpdateOrderMutation>;
export type UpdateOrderMutationResult = Apollo.MutationResult<UpdateOrderMutation>;
export type UpdateOrderMutationOptions = Apollo.BaseMutationOptions<UpdateOrderMutation, UpdateOrderMutationVariables>;
export const CreateCustomerDocument = gql`
    mutation CreateCustomer($input: CustomerInput!) {
  createCustomer(input: $input) {
    ok
    errors {
      field
      messages
    }
    customer {
      id
      uuid
      email
    }
  }
}
    `;
export type CreateCustomerMutationFn = Apollo.MutationFunction<CreateCustomerMutation, CreateCustomerMutationVariables>;

/**
 * __useCreateCustomerMutation__
 *
 * To run a mutation, you first call `useCreateCustomerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateCustomerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createCustomerMutation, { data, loading, error }] = useCreateCustomerMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateCustomerMutation(baseOptions?: Apollo.MutationHookOptions<CreateCustomerMutation, CreateCustomerMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateCustomerMutation, CreateCustomerMutationVariables>(CreateCustomerDocument, options);
      }
export type CreateCustomerMutationHookResult = ReturnType<typeof useCreateCustomerMutation>;
export type CreateCustomerMutationResult = Apollo.MutationResult<CreateCustomerMutation>;
export type CreateCustomerMutationOptions = Apollo.BaseMutationOptions<CreateCustomerMutation, CreateCustomerMutationVariables>;
export const CreateAddressDocument = gql`
    mutation CreateAddress($input: AddressInput!) {
  createAddress(input: $input) {
    ok
    errors {
      field
      messages
    }
    address {
      id
      uuid
    }
  }
}
    `;
export type CreateAddressMutationFn = Apollo.MutationFunction<CreateAddressMutation, CreateAddressMutationVariables>;

/**
 * __useCreateAddressMutation__
 *
 * To run a mutation, you first call `useCreateAddressMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAddressMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAddressMutation, { data, loading, error }] = useCreateAddressMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateAddressMutation(baseOptions?: Apollo.MutationHookOptions<CreateAddressMutation, CreateAddressMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAddressMutation, CreateAddressMutationVariables>(CreateAddressDocument, options);
      }
export type CreateAddressMutationHookResult = ReturnType<typeof useCreateAddressMutation>;
export type CreateAddressMutationResult = Apollo.MutationResult<CreateAddressMutation>;
export type CreateAddressMutationOptions = Apollo.BaseMutationOptions<CreateAddressMutation, CreateAddressMutationVariables>;
export const CreatePaymentDocument = gql`
    mutation CreatePayment($input: PaymentInput!) {
  createPayment(input: $input) {
    ok
    errors {
      field
      messages
    }
    payment {
      id
      status
      total
      currency
    }
  }
}
    `;
export type CreatePaymentMutationFn = Apollo.MutationFunction<CreatePaymentMutation, CreatePaymentMutationVariables>;

/**
 * __useCreatePaymentMutation__
 *
 * To run a mutation, you first call `useCreatePaymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePaymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPaymentMutation, { data, loading, error }] = useCreatePaymentMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatePaymentMutation(baseOptions?: Apollo.MutationHookOptions<CreatePaymentMutation, CreatePaymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatePaymentMutation, CreatePaymentMutationVariables>(CreatePaymentDocument, options);
      }
export type CreatePaymentMutationHookResult = ReturnType<typeof useCreatePaymentMutation>;
export type CreatePaymentMutationResult = Apollo.MutationResult<CreatePaymentMutation>;
export type CreatePaymentMutationOptions = Apollo.BaseMutationOptions<CreatePaymentMutation, CreatePaymentMutationVariables>;
export const GuestOrderDocument = gql`
    query GuestOrder($uuid: UUID!, $email: String) {
  getGuestCustomerOrder(uuid: $uuid, email: $email) {
    uuid
    number
    status
    totalPrice
    lines {
      uuid
      quantity
      priceSubtotal
      product {
        id
        uuid
        name
        slug
        price
        media {
          imagekitUrl
        }
      }
    }
    customer {
      uuid
      email
      firstName
      lastName
      phoneNumber
    }
    shippingAddress {
      streetAddress
      city
      state
      postalCode
      country {
        name
      }
    }
  }
}
    `;

/**
 * __useGuestOrderQuery__
 *
 * To run a query within a React component, call `useGuestOrderQuery` and pass it any options that fit your needs.
 * When your component renders, `useGuestOrderQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGuestOrderQuery({
 *   variables: {
 *      uuid: // value for 'uuid'
 *      email: // value for 'email'
 *   },
 * });
 */
export function useGuestOrderQuery(baseOptions: Apollo.QueryHookOptions<GuestOrderQuery, GuestOrderQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GuestOrderQuery, GuestOrderQueryVariables>(GuestOrderDocument, options);
      }
export function useGuestOrderLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GuestOrderQuery, GuestOrderQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GuestOrderQuery, GuestOrderQueryVariables>(GuestOrderDocument, options);
        }
export type GuestOrderQueryHookResult = ReturnType<typeof useGuestOrderQuery>;
export type GuestOrderLazyQueryHookResult = ReturnType<typeof useGuestOrderLazyQuery>;
export type GuestOrderQueryResult = Apollo.QueryResult<GuestOrderQuery, GuestOrderQueryVariables>;