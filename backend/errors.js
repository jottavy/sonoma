export class ErrorHttp extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ErrorHttp';
    this.status = status;
    if (details) this.details = details;
  }
}