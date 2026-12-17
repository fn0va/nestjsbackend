import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";
import z from "zod";

export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: z.ZodType) {};

    transform(value: any, metadata: ArgumentMetadata) {
        const result = this.schema.safeParse(value);

        if (!result.success) {
            throw new BadRequestException({
                message: 'Ошибки валидации данных',
                error: z.flattenError(result.error).fieldErrors
            })
        }
        return result.data;
    }
}