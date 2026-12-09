// src/payments/entities/payment.entity.ts
export class PaymentEntity {
  id: string;
  appointmentId: string;
  amount: number;
  type: string;
}