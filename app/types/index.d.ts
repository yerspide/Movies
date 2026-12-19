export type MaybeArray<T> = Array<T> | T

export type MaybePromise<T> = Promise<T> | T

export type VueClassType = false | MaybeArray<string> | MaybeArray<object>

