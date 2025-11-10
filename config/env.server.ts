const REQUIRED_ENV_VARS = [
  'RAZORPAY_KEY_ID',
  'RAZORPAY_KEY_SECRET',
] as const;

type EnvKey = (typeof REQUIRED_ENV_VARS)[number];

const missingVariables = REQUIRED_ENV_VARS.filter(
  (key) => !process.env[key],
);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVariables.join(', ')}`,
  );
}

export const razorpayEnv = {
  keyId: process.env.RAZORPAY_KEY_ID as string,
  keySecret: process.env.RAZORPAY_KEY_SECRET as string,
};

export const getEnvVar = (key: EnvKey) => process.env[key] as string;


