import { MercadoPagoConfig, PaymentMethods } from 'mercadopago';

const client = new MercadoPagoConfig({ accessToken: 'APP_USR-4012000800629354-112509-ce1738166bedd676b0e553ce6d9d1968-3876513008' });
const paymentMethods = new PaymentMethods(client);