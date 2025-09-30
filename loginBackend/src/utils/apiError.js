class ApiError extends Error {
  constructor(
        statusCode = 500,
        message = "Something went wrong", 
        errors = [], 
        stack = ""
    ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = Number.isInteger(statusCode) ? statusCode : 500;
    this.data = null;
    this.success = false;
    this.errors = errors;

    if (stack) this.stack = stack;
    else Error.captureStackTrace?.(this, this.constructor);
  }
}

export { ApiError };
