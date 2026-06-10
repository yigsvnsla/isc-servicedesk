export class Result<T, E> {
  private _isSuccess: boolean;
  private _value?: T;
  private _error?: E;

  private constructor(isSuccess: boolean, value?: T, error?: E) {
    this._isSuccess = isSuccess;
    this._value = value;
    this._error = error;
  }

  public static success<U, K>(value: U): Result<U, K> {
    return new Result<U, K>(true, value);
  }

  public static failure<U, E>(error: E): Result<U, E> {
    return new Result<U, E>(false, undefined, error);
  }

  public get value(): T {
    if (!this._isSuccess) {
      throw new Error("Cannot get the value of a failed result.");
    }
    return this._value as T;
  }

  public get error(): E {
    if (this._isSuccess) {
      throw new Error("Cannot get the error of a successful result.");
    }
    return this._error as E;
  }

  public get isSuccess(): boolean {
    return this._isSuccess;
  }

  public get isFailure(): boolean {
    return !this._isSuccess;
  }
}
