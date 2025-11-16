import Log from '../models/Log';
export const logErrorToDb = async (err: any, req: any) => {
  try {
    await Log.create({ message: err.message || 'Error', stack: err.stack, route: req?.originalUrl, method: req?.method });
  } catch (e) {
    console.error('Could not log to DB', e);
  }
};
