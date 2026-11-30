
import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';
import { firebaseAdminAuth } from '../../config/firebase.js';

const authMiddleware = async (request, response, next) => {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response.status(401).json({
      error: 'Token not provided',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    try {
      const decoded = jwt.verify(token, authConfig.secret);

      request.userId = decoded.id;
      request.userName = decoded.name;
      request.userIsAdmin = decoded.admin;

      return next();
    } catch {
    }

    const decodedToken = await firebaseAdminAuth.verifyIdToken(token);

    request.userId = decodedToken.uid;
    request.userName = decodedToken.name || decodedToken.email;
    request.userIsAdmin = decodedToken.admin === true;

    return next();
  } catch (error) {
    console.error('Erro ao validar autenticação:', error.message);

    return response.status(401).json({
      error: 'Token is invalid',
    });
  }
};

export default authMiddleware;
