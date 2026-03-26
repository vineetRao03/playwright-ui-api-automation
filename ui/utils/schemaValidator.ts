import Ajv from 'ajv';

const ajv = new Ajv();

export function validateSchema(data: any, schema: any): boolean {
	const validate = ajv.compile(schema);
	return validate(data) as boolean;
}
// ...existing code from schemaValidator.ts...