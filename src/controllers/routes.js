import { Router } from 'express';

const router = Router();

import { homePage } from './index.js';

router.get('/', homePage);

export default router;

