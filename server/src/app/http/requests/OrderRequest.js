const { z } = require('zod');

const orderSchema = z.object({
    product_name: z.string().min(6, 'Product name must be at least 6 characters'),
    quantity: z.number().int().positive('Quantity must be greater than 0'),
    status: z.enum(['pending', 'processing', 'completed'], {
        errorMap: () => ({ message: 'Status must be one of: pending, processing, completed' }),
    }),
    due_date: z.coerce
      .date({ error: 'Please enter a valid date' })
      .transform((date) => date.toISOString().split('T')[0]), // Formats as 'YYYY-MM-DD' for SQLite
});

const OrderRequest = (req, res, next) => {
  // Accept both camelCase (from Vue) and snake_case
  const payload = {
    product_name: req.body.product_name ?? req.body.productName,
    quantity: req.body.quantity,
    status: req.body.status,
    due_date: req.body.due_date ?? req.body.dueDate,
  };

  const result = orderSchema.safeParse(payload);

  if (!result.success) {
    console.log('VALIDATION FAILED:', payload, result.error.flatten().fieldErrors);
    // Mimics Laravel's 422 Unprocessable Entity validation response
    return res.status(422).json({
      message: 'The given data was invalid.',
      errors: result.error.flatten().fieldErrors,
    });
  }

  // Attach validated data (similar to $request->validated())
  req.validated = result.data;
  next();
};

module.exports = OrderRequest;