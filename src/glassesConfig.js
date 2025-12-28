// Safely access ENV_DATA from window object with fallbacks
const getEnvData = () => {
  if (typeof window !== 'undefined' && window.ENV_DATA) {
    return window.ENV_DATA;
  }
  
  // Fallback values
  return {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
    buttonColor: '#33c3f0'
  };
};

const envData = getEnvData();

const tryonConfig = {
  apiKey: envData.apiKey,
  authDomain: envData.authDomain,
  projectId: envData.projectId,
  storageBucket: envData.storageBucket,
  messagingSenderId: envData.messagingSenderId,
  appId: envData.appId,
  buttonColor: envData.buttonColor || '#33c3f0'
};

export default tryonConfig;

