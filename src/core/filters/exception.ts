import {
	ExceptionFilter,
	Catch,
	ArgumentsHost,
	HttpException
} from "@nestjs/common";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	
	catch(exception: HttpException, host: ArgumentsHost): void {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse();

		console.log(exception);

		let status = 500, message = 'Server error', logMessage = exception.stack;
		if (exception instanceof HttpException) {
			status = exception.getStatus();
			message = exception.getResponse()['message'];
			logMessage = message;
		}

		ctx.getRequest().log.error(logMessage);
		
		response.status(status).json({
			message
		});
	}
}
